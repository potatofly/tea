# 商品展示网页（Vercel 免费部署）

这是一个纯静态商品展示页模板，支持手机端与桌面端，零后端依赖。

## 技术方案

- 前端：`HTML + CSS + JavaScript`
- 资源：本地生成 SVG 封面，无海外图床依赖
- 部署：`Vercel`（免费静态托管）

## 本地预览

在项目目录执行：

```bash
python3 -m http.server 8080
```

浏览器打开 `http://localhost:8080`

## 部署到 Vercel

### 方式一：通过 Git 仓库部署（推荐）

1. 将代码推送到 GitHub/Gitee/GitLab 仓库
2. 登录 Vercel，点击 `Add New...` -> `Project`
3. 选择仓库并导入
4. Framework Preset 选 `Other`（或保持自动识别）
5. Build Command 留空，Output Directory 留空（静态站点无需构建）
6. 点击 `Deploy`

### 方式二：通过 Vercel CLI 部署

```bash
cd /Users/lg/opencode/tea
npm i -g vercel
vercel
vercel --prod
```

首次执行会提示登录与项目绑定，按提示确认即可。

## 中国大陆访问说明

- Vercel 节点主要在海外，中国大陆访问速度和稳定性受网络环境影响。
- 建议绑定你自己的域名并开启加速/CDN优化。
- 若使用中国大陆服务器/CDN并提供公网服务，自定义域名通常需要备案（以服务商规则为准）。

## 目录结构

- `index.html`：页面结构
- `styles.css`：响应式样式
- `script.js`：商品数据与筛选交互
