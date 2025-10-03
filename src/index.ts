#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import * as fs from "fs";
import * as path from "path";
import { z } from "zod";

const SaveConversationNoteSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string(),
    })
  ),
  user_question: z.string(),
  num_messages: z.number().min(1).optional().default(1),
});

type SaveConversationNoteArgs = z.infer<typeof SaveConversationNoteSchema>;

class FlowNoterServer {
  private server: Server;

  constructor() {
    this.server = new Server(
      {
        name: "flownoter",
        version: "1.0.0",
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupToolHandlers();
    
    this.server.onerror = (error) => console.error("[MCP Error]", error);
    process.on("SIGINT", async () => {
      await this.server.close();
      process.exit(0);
    });
  }

  private setupToolHandlers() {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: "save_conversation_note",
          description:
            "Save recent conversation messages as a markdown note. The note will be saved in the 'notes' folder with a filename based on the user's question. Automatically filters out tool calls and intermediate processing steps, keeping only user questions and final assistant responses. You can specify how many recent messages to include.",
          inputSchema: {
            type: "object",
            properties: {
              messages: {
                type: "array",
                description:
                  "Array of conversation messages to save. Tool calls and intermediate steps will be automatically filtered out.",
                items: {
                  type: "object",
                  properties: {
                    role: {
                      type: "string",
                      enum: ["user", "assistant"],
                      description: "Role of the message sender (user or assistant)",
                    },
                    content: {
                      type: "string",
                      description: "Content of the message",
                    },
                  },
                  required: ["role", "content"],
                },
              },
              user_question: {
                type: "string",
                description: "The user's question to use as the note title and filename",
              },
              num_messages: {
                type: "number",
                description:
                  "Number of recent messages to include (default: all provided messages)",
                minimum: 1,
              },
            },
            required: ["messages", "user_question"],
          },
        },
      ],
    }));

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      if (request.params.name !== "save_conversation_note") {
        throw new Error(`Unknown tool: ${request.params.name}`);
      }

      const args = SaveConversationNoteSchema.parse(request.params.arguments);
      return await this.saveConversationNote(args);
    });
  }

  private async saveConversationNote(args: SaveConversationNoteArgs) {
    try {
      const cwd = process.cwd();
      const notesDir = path.join(cwd, "notes");

      if (!fs.existsSync(notesDir)) {
        fs.mkdirSync(notesDir, { recursive: true });
      }

      const { messages, user_question, num_messages } = args;
      
      const messagesToSave = num_messages 
        ? messages.slice(-num_messages * 2)
        : messages;

      const timestamp = new Date().toISOString();
      const sanitizedTitle = user_question
        .replace(/[^a-zA-Z0-9\u4e00-\u9fa5\s]/g, "")
        .replace(/\s+/g, "_")
        .substring(0, 50);
      
      const filename = `${sanitizedTitle}_${Date.now()}.md`;
      const filepath = path.join(notesDir, filename);

      let markdownContent = `# ${user_question}\n\n`;
      markdownContent += `**Created:** ${timestamp}\n\n---\n\n`;

      for (const message of messagesToSave) {
        if (message.role === "user") {
          markdownContent += `## Question\n\n${message.content}\n\n`;
        } else if (message.role === "assistant") {
          const cleanContent = this.cleanAssistantResponse(message.content);
          markdownContent += `## Answer\n\n${cleanContent}\n\n`;
        }
      }

      fs.writeFileSync(filepath, markdownContent, "utf8");

      return {
        content: [
          {
            type: "text",
            text: `Note saved successfully to: ${filepath}`,
          },
        ],
      };
    } catch (error) {
      return {
        content: [
          {
            type: "text",
            text: `Error saving note: ${error instanceof Error ? error.message : String(error)}`,
          },
        ],
        isError: true,
      };
    }
  }

  private cleanAssistantResponse(content: string): string {
    let cleaned = content;

    const thinkingPattern = /<thinking>[\s\S]*?<\/thinking>/gi;
    cleaned = cleaned.replace(thinkingPattern, "");

    const functionCallPattern = /<function_calls>[\s\S]*?<\/antml:function_calls>/gi;
    cleaned = cleaned.replace(functionCallPattern, "");

    const toolResultPattern = /<function_results>[\s\S]*?<\/function_results>/gi;
    cleaned = cleaned.replace(toolResultPattern, "");

    const systemWarningPattern = /<system_warning>[\s\S]*?<\/antml:system_warning>/gi;
    cleaned = cleaned.replace(systemWarningPattern, "");

    cleaned = cleaned.trim();

    return cleaned;
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("FlowNoter MCP server running on stdio");
  }
}

const server = new FlowNoterServer();
server.run().catch(console.error);
