# ArcGIS Webpack Bug 复现

此仓库用于汇报 @arcgis/core 与特定版本 Webpack 之间存在的兼容性问题。

## 问题描述

在使用 `@arcgis/core` (v5.0.10) 与固定版本的 Webpack (5.88.2) 构建项目时，存在已知的兼容性问题。

关联的issue： https://community.esri.com/t5/arcgis-javascript-maps-sdk-questions/syntax-error-in-sceneview-js/td-p/1687261

## 项目结构

```
arcgis-webpack/
├── src/
│   ├── index.html
│   ├── index.js
│   └── styles.css
├── package.json
├── webpack.config.js
└── README.md
```

## 安装

```bash
npm install
```

## 运行

```bash
# 开发模式
npm run dev

# 或
npm start

# 生产构建
npm run build
```

## 依赖版本

- `@arcgis/core`: ^5.0.10
- `webpack`: 5.88.2
- `webpack-cli`: ^5.1.4
- `webpack-dev-server`: ^4.15.1

## 许可证

MIT
