# 商品展示网页（Zeabur 部署）

这是一个纯静态商品展示页模板，支持手机端与桌面端，零后端依赖。

## 技术方案

- 前端：`HTML + CSS + JavaScript`
- 资源：本地生成 SVG 封面，无海外图床依赖
- 部署：`Zeabur`（静态站点托管）

## 本地预览

在项目目录执行：

```bash
python3 -m http.server 8080
```

浏览器打开 `http://localhost:8080`

## 部署到 Zeabur

1. 将代码推送到 GitHub 仓库（当前仓库：`potatofly/tea`）
2. 登录 Zeabur，进入 `Create Project`
3. 选择从 GitHub 导入仓库并授权
4. 选择仓库后，Zeabur 会自动识别静态网站并创建服务
5. 点击部署，等待状态变为 `Running` / `Healthy`
6. 在服务 `Domains` 中获取默认域名访问链接

本项目是纯静态页面，默认无需额外构建命令。

## 中国大陆访问说明

- Zeabur 默认域名在中国大陆的访问质量受网络环境影响。
- 建议绑定你自己的域名并开启 CDN 加速。
- 若使用中国大陆服务器/CDN并提供公网服务，自定义域名通常需要备案（以服务商规则为准）。

## 目录结构

- `index.html`：页面结构
- `styles.css`：响应式样式
- `script.js`：商品数据与筛选交互

## 商品图片替换规则

- 每个商品对应一个目录，路径：`assets/products/<商品目录>/`
- 默认读取文件名：`1.*`、`2.*`、`3.*`、`4.*`
- 支持格式优先级：`jpg` -> `jpeg` -> `png` -> `webp` -> `svg`
- 你只需替换对应目录下同编号图片即可，无需改代码

当前商品目录映射：

- `明前龙井` -> `assets/products/longjing/`
- `祁门红茶` -> `assets/products/qimen/`
- `凤凰单丛` -> `assets/products/dancong/`
- `碧螺春` -> `assets/products/biluochun/`
- `正山小种` -> `assets/products/lapsang/`
- `铁观音` -> `assets/products/tieguanyin/`
