# My Electron App

这是一个使用 Electron Forge 构建的跨平台桌面应用程序。

## 功能特性

- 跨平台支持 (Windows, macOS, Linux)
- 使用 Electron Forge 进行构建和打包
- 支持多种打包格式 (DMG, EXE, DEB, RPM, ZIP)

## 开发环境要求

- Node.js 18 或更高版本
- npm 或 yarn

## 安装和运行

1. 克隆仓库：
```bash
git clone <your-repo-url>
cd my-electron-app
```

2. 安装依赖：
```bash
npm install
```

3. 启动开发模式：
```bash
npm start
```

## 构建和打包

### 本地构建

1. 打包应用：
```bash
npm run package
```

2. 创建安装包：
```bash
npm run make
```

### GitHub Actions 自动构建

项目配置了 GitHub Actions 工作流，会在以下情况下自动构建：

- 推送到 `main` 或 `master` 分支
- 创建 Pull Request
- 发布新版本

构建产物会自动上传到 GitHub Actions 的 Artifacts 中，可以在 Actions 页面下载。

## 项目结构

```
my-electron-app/
├── .github/workflows/    # GitHub Actions 工作流
├── assets/              # 静态资源
├── out/                 # 构建输出目录
├── main.js              # 主进程文件
├── preload.js           # 预加载脚本
├── renderer.js          # 渲染进程文件
├── index.html           # 主页面
├── forge.config.js      # Electron Forge 配置
└── package.json         # 项目配置
```

## 支持的平台

- **macOS**: DMG 安装包
- **Windows**: EXE 安装包 (Squirrel)
- **Linux**: DEB 和 RPM 安装包
- **通用**: ZIP 压缩包

## 开发说明

### 修改应用

- `main.js`: 主进程逻辑
- `renderer.js`: 渲染进程逻辑
- `preload.js`: 预加载脚本
- `index.html`: 应用界面

### 配置打包选项

编辑 `forge.config.js` 文件来修改打包配置，包括：

- 应用图标
- DMG 背景图片
- 安装包选项
- 代码签名设置

## 发布新版本

1. 更新 `package.json` 中的版本号
2. 创建 Git tag：
```bash
git tag v1.0.0
git push origin v1.0.0
```

3. 在 GitHub 上创建 Release，GitHub Actions 会自动构建并上传安装包

## 许可证

ISC License
