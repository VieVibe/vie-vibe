---
title: Caddy 怎样同时提供静态文章和 Spring Boot API
date: 2026-08-05
tags: [caddy, docker, devops, vitepress]
series: 个人网站开发实录
seriesOrder: 7
description: 从直接刷新文章、打开目录和上报访问这三种请求，理解无后缀网址、静态文件查找和容器内反向代理。
---

从首页点进一篇文章能读，复制网址到新标签页也能读，这两次访问检验的东西不同。站内跳转可以由前端路由处理。直接打开网址时，服务器必须自己找到对应的文件。

## 把网址对应到构建产物

本站开启了 VitePress 的 `cleanUrls`。读者看到 `/projects/glint`，磁盘上保存的文件却是 `projects/glint.html`。还有些页面按目录组织，例如 `/articles/` 对应 `articles/index.html`。

`deploy/Caddyfile` 的核心配置如下，省略了响应头和错误页。

```caddy
{$DOMAIN} {
    root * /srv/site
    encode zstd gzip

    handle /api/* {
        reverse_proxy app:8080
    }

    try_files {path} {path}.html {path}/index.html
    file_server
}
```

| 浏览器请求 | 对应的文件或服务 |
| --- | --- |
| `/favicon.svg` | `/srv/site/favicon.svg` |
| `/projects/glint` | `/srv/site/projects/glint.html` |
| `/articles/` | `/srv/site/articles/index.html` |
| `POST /api/track` | `app:8080/api/track` |

文件查找保留了原路径、补上 `.html` 和查找目录首页三种可能。静态资源可以直接命中。缺失的页面由错误处理配置展示 `404.html`，因此部署时也要带上这个文件。

## 为什么反代地址写 app

浏览器只需要知道站点域名。`/api/*` 交给 Compose 网络里的 `app` 服务，路径保留 `/api` 前缀，与 Spring 控制器的映射一致。Caddy 和应用运行在不同容器里，写成 `localhost:8080` 会指回 Caddy 容器自己。

这里还有两个容易混淆的位置。主机上的构建目录叫 `site-dist`，挂进 Caddy 后才叫 `/srv/site`。检查文件是否存在时，需要明确自己看的是哪一侧。

## 发布后怎么检查

我会分别直接打开文章网址、目录页和一个不存在的地址，再在浏览器网络面板查看 `/api/track` 的响应。如果文章正常而上报失败，就沿着代理和应用去查。如果部署目录已经是新版，浏览器仍读到旧文章，就需要检查[目录切换后 Caddy 挂载了哪一版](/articles/devops/github-actions-deploy)。
