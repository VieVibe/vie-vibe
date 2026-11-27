---
title: GitHub Actions 自动发布到 VPS
date: 2026-08-15
tags: [github-actions, deploy, docker]
series: 个人网站开发实录
description: 前后端并行校验，全部通过后再发布。静态站先上传新目录，Caddy 启动失败时回退。
---

## 为什么并行校验

`.github/workflows/deploy.yml` 在提交到 `main` 或向 `main` 发起 PR 时，并行校验前后端。

- `server` 运行 `mvn -B verify`，生成 `server.jar`。
- `site` 用 `npm ci` 安装锁定的依赖，检查内容并运行数据与工具测试，构建后核对规范链接和站点地图。

只有推送到 `main` 且两项校验都通过才会发布。发布任务用 `SERVER_HOST`、`SERVER_USER`、`SERVER_SSH_KEY` 连接 VPS，先更新统计服务，再切换静态站。两次生产发布依次执行，避免同时修改服务器目录。

## 静态站怎么做到可回退

每次发布上传到带运行编号的临时目录。SSH 脚本先核对首页、404 页、站点地图和 RSS，再把现有 `site-dist` 改名为 `site-dist-old`，把新目录移到 `site-dist`。Caddy 的 bind mount 仍引用旧目录的 inode，所以要重建容器。Caddy 启动失败时，脚本将旧目录移回并重新启动 Caddy，发布任务仍以失败结束。

## 边界

静态站保留上一次成功发布的目录。统计服务用新 JAR 重建容器，旧版本需要从对应的构建产物恢复。目录切换后重建 Caddy 时可能短暂中断请求。
