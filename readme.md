# 图书借阅管理系统

- 姓名：邓嘉毅
- 学号：24001010907
- 项目类别：模仿
- 技术栈：原生 HTML / CSS / JavaScript + Node.js / Express + MySQL

## 项目简介

以图书馆日常业务为原型的 Web 项目，包含首页导航、数据库连接测试、科技新闻列表与图文列表等模块。
前端为原生实现，后端采用 Express（端口 9907）提供 RESTful 接口并托管前端页面，数据存储于 MySQL 的 `deng_library` 库。

## 目录结构

```
24001010907_邓嘉毅/
├─ AGENTS.md                 项目开发规则
├─ readme.md                 项目说明
├─ 启动后台.bat              一键启动后台（检查 MySQL、安装依赖、运行服务并打开首页）
├─ dengjiayi_prompt.md       开发指令记录
├─ backend/
│  ├─ app.js                 Express 入口（/api 接口 + 托管 frontend）
│  ├─ deng_init_db.js        执行 sql/deng_init.sql 初始化数据库
│  ├─ .env                   MySQL 凭据（不入库）
│  ├─ config/deng_db.js      数据库连接池
│  ├─ controllers/           控制器（db / news / gallery）
│  ├─ models/                数据访问层
│  ├─ routes/deng_api_routes.js
│  ├─ sql/deng_init.sql      建库建表与测试数据
│  ├─ deng_interface.md      接口记录
│  └─ deng_database.md       数据库 SQL 记录
└─ frontend/
   ├─ index.html             首页（项目信息 + 页面导航）
   ├─ database.html          数据库连接测试
   ├─ deng_news.html         科技新闻列表
   ├─ deng_gallery.html      图文列表
   ├─ deng_books.html        图书列表
   ├─ css/                   样式（deng_base / deng_index / deng_content）
   ├─ js/                    脚本（canvas 动画、接口封装、各页面逻辑）
   ├─ fonts/                 iconfont 图标文件
   └─ images/                图片资源
```

## 运行方式

1. 确认本机已安装 MySQL 8（服务名 `MySQL80`），数据库凭据写在 `backend/.env`。
2. 双击根目录 `启动后台.bat`（或在 `backend/` 下执行 `node app.js`）。
3. 浏览器访问 `http://localhost:9907/index.html`。

首次使用新机器时可执行 `node backend/deng_init_db.js` 重建数据库表与测试数据。

## 接口一览

| 接口 | 方法 | 说明 |
| --- | --- | --- |
| `/api/health` | GET | 服务健康检查 |
| `/api/db/test` | POST | 用页面输入的用户名密码测试 MySQL 连接 |
| `/api/news` | GET | 科技新闻列表（支持 page / pageSize / keyword） |
| `/api/gallery` | GET | 图文列表（支持 page / pageSize / category） |
| `/api/books` | GET | 图书列表（支持 page / pageSize / keyword / category） |

统一响应格式：`{ "code": 0, "msg": "提示信息", "data": {} }`，`code=0` 表示成功。

## 开发约定

详见 [AGENTS.md](./AGENTS.md)：命名统一 `deng_` 前缀、文件头保留作者信息注释、新建页面需在首页追加超链接入口。
