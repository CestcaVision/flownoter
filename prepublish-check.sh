#!/bin/bash

echo "========================================="
echo "  FlowNoter 发布前检查"
echo "========================================="
echo ""

# 检查是否登录 npm
echo "1️⃣  检查 npm 登录状态..."
if npm whoami > /dev/null 2>&1; then
    echo "✅ 已登录 npm，用户: $(npm whoami)"
else
    echo "❌ 未登录 npm，请先运行: npm login"
    exit 1
fi

echo ""

# 检查 dist 目录
echo "2️⃣  检查构建输出..."
if [ -f "dist/index.js" ]; then
    echo "✅ dist/index.js 存在"
else
    echo "❌ dist/index.js 不存在，请先运行: npm run build"
    exit 1
fi

echo ""

# 检查必需文件
echo "3️⃣  检查必需文件..."
required_files=("README.md" "LICENSE" "package.json")
for file in "${required_files[@]}"; do
    if [ -f "$file" ]; then
        echo "✅ $file 存在"
    else
        echo "❌ $file 不存在"
        exit 1
    fi
done

echo ""

# 显示包信息
echo "4️⃣  包信息:"
echo "   名称: $(node -p "require('./package.json').name")"
echo "   版本: $(node -p "require('./package.json').version")"
echo "   描述: $(node -p "require('./package.json').description")"

echo ""

# 显示将要发布的文件
echo "5️⃣  将要发布的文件:"
npm pack --dry-run 2>&1 | grep -A 20 "Tarball Contents"

echo ""
echo "========================================="
echo "  ✅ 所有检查通过！"
echo "========================================="
echo ""
echo "现在可以运行以下命令发布:"
echo "  npm publish"
echo ""
echo "或者测试打包:"
echo "  npm pack"
echo ""
