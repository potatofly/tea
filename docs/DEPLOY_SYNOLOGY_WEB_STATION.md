# 群晖 NAS Web Station 部署指南

适用场景：将本项目作为静态网站部署在群晖 DSM 的 Web Station 上，通过局域网或公网域名访问。

## 1. NAS 端准备

1. 在 DSM 套件中心安装：`Web Station`
2. 推荐同时安装：`Nginx`（通常随 Web Station 可用）
3. 在 `控制面板 -> 终端机和 SNMP` 开启 `SSH`
4. 在 `File Station` 确认网站目录存在：`/volume1/web`

## 2. 创建网站目录

可以在 NAS 上创建目录：`/volume1/web/tea`

也可用脚本自动创建（见第 4 节）。

## 3. 在 Web Station 配置虚拟主机

1. 打开 `Web Station -> Web Portal`（或“网站入口”）
2. 新建 `基于名称的虚拟主机`
3. 主机名填写你的域名或局域网域名（例如 `tea.example.com`）
4. HTTP 端口填写 `80`（HTTPS 用 `443`）
5. 文档根目录选择：`/web/tea`（对应系统路径 `/volume1/web/tea`）
6. Web 服务器选择 `Nginx`
7. 保存并应用

## 4. 从本机一键部署

在项目目录执行：

```bash
cd /Users/lg/opencode/tea
NAS_HOST=192.168.1.20 NAS_USER=admin ./scripts/deploy_to_synology.sh
```

常用参数：

- 指定 SSH 端口：`NAS_PORT=22`
- 指定目标目录：`NAS_TARGET_DIR=/volume1/web/tea`
- 远端删除多余文件：`DELETE_REMOTE=1`

完整示例：

```bash
NAS_HOST=192.168.1.20 \
NAS_USER=admin \
NAS_PORT=22 \
NAS_TARGET_DIR=/volume1/web/tea \
DELETE_REMOTE=1 \
./scripts/deploy_to_synology.sh
```

## 5. 访问验证

- 局域网访问：`http://<NAS局域网IP>/` 或你配置的虚拟主机域名
- 若使用公网域名，需在路由器/NAS 配置端口转发与证书

## 6. HTTPS（建议）

1. 在 DSM `控制面板 -> 安全性 -> 证书` 申请或导入证书
2. 在 `Web Station` / `反向代理` 绑定证书到站点域名
3. 可设置 HTTP 自动跳转 HTTPS
