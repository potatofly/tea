# 商品展示网页（群晖 NAS Web Station 部署）

这是一个纯静态商品展示页模板，支持手机端与桌面端，零后端依赖。

## 技术方案

- 前端：`HTML + CSS + JavaScript`
- 资源：本地生成 SVG 封面，无海外图床依赖
- 部署：`Synology NAS Web Station`（自托管）

## 本地预览

在项目目录执行：

```bash
python3 -m http.server 8080
```

浏览器打开 `http://localhost:8080`

## 部署到群晖 Web Station

1. 在 DSM 安装并启用 `Web Station`
2. 开启 NAS 的 SSH（用于自动部署脚本）
3. 配置 Web Station 虚拟主机，根目录指向 `/web/tea`
4. 在本机执行：

```bash
cd /Users/lg/opencode/tea
NAS_HOST=<你的NAS地址> NAS_USER=<你的用户名> ./scripts/deploy_to_synology.sh
```

详细步骤见：

- `docs/DEPLOY_SYNOLOGY_WEB_STATION.md`

## 中国大陆访问说明

- 局域网场景下可直接通过 NAS 内网地址访问，稳定性高。
- 公网访问时建议绑定自己的域名与 HTTPS 证书。
- 若域名用于中国大陆公网服务，通常需要按法规备案（以实际接入线路和服务商要求为准）。

## 目录结构

- `index.html`：页面结构
- `styles.css`：响应式样式
- `script.js`：商品数据与筛选交互
- `scripts/deploy_to_synology.sh`：一键同步部署脚本
- `docs/DEPLOY_SYNOLOGY_WEB_STATION.md`：群晖部署说明
