# FlowNoter Project Summary

## 项目概述

FlowNoter 是一个用 TypeScript 编写的 MCP (Model Context Protocol) 服务器，可以通过 `npx` 命令运行。

## 已实现的功能

✅ **核心功能**
1. 将用户与 AI 的对话保存为 Markdown 笔记
2. 自动创建和管理 `notes` 文件夹
3. 智能过滤掉思考过程、工具调用等内部信息
4. 在笔记开头添加时间戳
5. 支持配置保存最近 n 轮对话（默认为全部）

✅ **技术实现**
- 使用 TypeScript 开发
- 使用 `@modelcontextprotocol/sdk` 构建 MCP 服务器
- 使用 Zod 进行参数验证
- 支持通过 npx 运行

## 项目文件结构

```
flownoter/
├── src/
│   └── index.ts              # 主服务器源代码
├── dist/
│   ├── index.js              # 编译后的可执行文件
│   └── index.d.ts            # TypeScript 类型定义
├── package.json              # 项目配置和依赖
├── tsconfig.json             # TypeScript 编译配置
├── .gitignore                # Git 忽略文件配置
├── README.md                 # 英文项目说明文档
├── USAGE.md                  # 中文详细使用指南
├── example-config.json       # MCP 客户端配置示例
├── test-example.json         # 测试数据示例
└── PROJECT_SUMMARY.md        # 本文件 - 项目总结
```

## 主要组件

### 1. MCP 工具定义

**工具名称**: `save_conversation_note`

**参数**:
- `messages`: 对话消息数组（必需）
  - 每条消息包含 `role` (user/assistant) 和 `content`
- `user_question`: 用户问题，用作标题（必需）
- `num_messages`: 保存最近 n 轮对话（可选，默认保存全部）

### 2. 内容清理功能

自动移除以下内容：
- `<thinking>...</thinking>`
- `<function_calls>...</function_calls>`
- `<function_results>...</function_results>`
- `<system_warning>...</system_warning>`

### 3. 文件命名规则

- 基于用户问题生成文件名
- 只保留字母、数字和中文字符
- 空格转换为下划线
- 长度限制为 50 字符
- 添加时间戳确保唯一性

## 如何使用

### 1. 本地开发模式

```bash
# 安装依赖
npm install

# 构建项目
npm run build

# 运行服务器
npm start
```

### 2. 配置 MCP 客户端

在 Claude Desktop 或其他 MCP 客户端的配置文件中添加：

```json
{
  "mcpServers": {
    "flownoter": {
      "command": "node",
      "args": ["/path/to/flownoter/dist/index.js"]
    }
  }
}
```

### 3. 使用 npx（需要先发布到 npm）

```json
{
  "mcpServers": {
    "flownoter": {
      "command": "npx",
      "args": ["-y", "flownoter"]
    }
  }
}
```

## 输出示例

保存的笔记格式：

```markdown
# 创建一个MCP服务器

**Created:** 2024-10-03T08:58:00.000Z

---

## Question

如何创建一个 MCP 服务器？

## Answer

要创建 MCP 服务器，你需要...
（已清理的回答内容）
```

## 依赖项

### 运行时依赖
- `@modelcontextprotocol/sdk`: ^1.19.1
- `zod`: ^3.25.76

### 开发依赖
- `typescript`: ^5.9.3
- `@types/node`: ^24.6.2
- `tsx`: ^4.20.6

## 注意事项

1. **工作目录**: 笔记会保存在执行 MCP 客户端时的当前工作目录下的 `notes` 文件夹
2. **文件编码**: 所有笔记文件使用 UTF-8 编码
3. **文件覆盖**: 由于文件名包含时间戳，不会出现覆盖问题
4. **权限**: 确保有在当前目录创建文件夹和文件的权限

## 下一步

如果要发布到 npm：

1. 更新 `package.json` 中的作者信息
2. 添加仓库 URL
3. 运行 `npm publish`

## 许可证

ISC
