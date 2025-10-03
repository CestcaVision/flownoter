# 如何发布 FlowNoter 到 npm

## 🎯 快速发布

已经准备好发布了！按照以下步骤操作：

### 1️⃣ 运行发布前检查

```bash
./prepublish-check.sh
```

这会检查：
- ✅ npm 登录状态
- ✅ 构建输出是否存在
- ✅ 必需文件是否齐全
- ✅ 显示包信息和将要发布的文件

### 2️⃣ 发布到 npm

```bash
npm publish
```

就这么简单！🚀

### 3️⃣ 验证发布

发布成功后，运行：

```bash
# 查看包信息
npm view @tricrepe/flownoter

# 测试安装
npx @tricrepe/flownoter
```

或访问: https://www.npmjs.com/package/@tricrepe/flownoter

## 📦 包信息

- **包名**: `@tricrepe/flownoter`
- **当前版本**: 1.0.0
- **访问权限**: public
- **大小**: ~9.6 KB (压缩后)

## 📝 包含的文件

发布的包将包含：

```
@tricrepe/flownoter@1.0.0
├── dist/
│   ├── index.js          # 主程序（可执行）
│   └── index.d.ts        # TypeScript 类型定义
├── EXAMPLE.md            # 使用示例
├── LICENSE               # ISC 许可证
├── QUICKSTART.md         # 快速开始指南
├── README_CN.md          # 中文文档
├── README.md             # 英文文档
├── USAGE.md              # 详细使用指南
└── package.json          # 包配置
```

## 🔧 用户安装方式

发布后，用户可以通过以下方式使用：

### 方式 1: npx（推荐，无需安装）

```bash
npx @tricrepe/flownoter
```

配置 Claude Desktop:
```json
{
  "mcpServers": {
    "flownoter": {
      "command": "npx",
      "args": ["-y", "@tricrepe/flownoter"]
    }
  }
}
```

### 方式 2: 全局安装

```bash
npm install -g @tricrepe/flownoter
```

配置 Claude Desktop:
```json
{
  "mcpServers": {
    "flownoter": {
      "command": "flownoter"
    }
  }
}
```

## 🔄 更新版本

当你需要发布新版本时：

### 补丁更新 (1.0.0 → 1.0.1)

```bash
npm version patch
npm publish
```

### 次要更新 (1.0.0 → 1.1.0)

```bash
npm version minor
npm publish
```

### 主要更新 (1.0.0 → 2.0.0)

```bash
npm version major
npm publish
```

## ⚠️ 重要提示

1. **首次发布**: 由于是 scoped package (@tricrepe/flownoter)，package.json 中已设置 `"publishConfig": { "access": "public" }`

2. **版本不可重复**: 一旦发布某个版本号，不能再次发布相同版本

3. **撤销时限**: 发布后 72 小时内可以撤销（但不建议）

4. **自动构建**: package.json 中配置了 `"prepare": "npm run build"`，发布时会自动构建

## 🐛 故障排除

### 问题: npm publish 失败，提示未登录

**解决方案**:
```bash
npm login
```

### 问题: 提示包名已存在

**解决方案**: 
如果 `@tricrepe/flownoter` 已被占用（不太可能，因为是你的 scope），可以改名：
```bash
# 在 package.json 中修改 name 字段
"name": "@tricrepe/flownoter-mcp"
```

### 问题: 发布后运行出错

**解决方案**:
1. 检查 dist/index.js 是否有 shebang (`#!/usr/bin/env node`)
2. 检查文件是否有执行权限
3. 本地测试: `npm pack && npm install -g ./tricrepe-flownoter-1.0.0.tgz`

## 📊 发布后监控

发布成功后，可以在以下地方看到你的包：

- **npm 网站**: https://www.npmjs.com/package/@tricrepe/flownoter
- **包统计**: https://npm-stat.com/charts.html?package=@tricrepe/flownoter
- **搜索结果**: https://www.npmjs.com/search?q=%40tricrepe%2Fflownoter

## 🎉 发布清单

在运行 `npm publish` 之前，确认：

- [ ] 代码已提交到 git（如果使用 git）
- [ ] 运行了 `./prepublish-check.sh`
- [ ] README 文档已更新
- [ ] 版本号正确
- [ ] 已测试基本功能
- [ ] 已登录 npm

## 🚀 现在就发布吧！

一切准备就绪，运行：

```bash
npm publish
```

发布成功后，你的包就可以被全世界的开发者使用了！🌍

---

**祝发布顺利！** 🎊

如有问题，请查看 [PUBLISHING.md](./PUBLISHING.md) 获取更多详细信息。
