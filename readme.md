# 书境 BOOKSCAPE · 移动端图书展览平台

- 姓名：邓嘉毅
- 学号：24001010907
- 题目：图书展览平台（移动端）
- 技术栈：原生 HTML / CSS / JavaScript + Node.js / Express + MySQL

## 项目简介

「书境 BOOKSCAPE」是一个移动端图书展览平台：读者可以浏览城市书展与展品书单、收藏展品、记录浏览足迹、发表书评，并通过接入硅基流动 LLM 的 AI 荐书助手获得个性化书单；管理员可在后台完成展览/展品增删改查、评论审核与数据看板分析。

- 视觉：纸张米白 + 朱砂红 + 墨色，375px 设计宽、`max-width: 480px` 居中
- 前端：原生实现，无第三方框架与 CDN，ECharts 已本地化，图标为本地 SVG 雪碧图
- 后端：Express（端口 9907）提供 RESTful 接口并托管 `frontend/`
- 数据：MySQL 8.0，库名 `deng_library`，6 张表各 20 条测试数据
- 扩展：收藏与足迹、评论互动、AI 荐书

## 页面清单

前台 11 页：

| 页面 | 说明 |
| --- | --- |
| `index.html` | 原创首页：轮播、即时搜索、分类、正在展出、热门展品、AI 横幅、站点地图 |
| `deng_exhibition_list.html` | 展览列表：状态 Tab、分类、防抖搜索、滚动加载 |
| `deng_exhibition_detail.html?id=` | 展览详情与展品清单 |
| `deng_exhibit_list.html` | 展品列表：搜索、分类、精选/指定展览筛选、分页 |
| `deng_exhibit_detail.html?id=` | 展品详情、收藏、足迹、书评、相关推荐 |
| `deng_login.html` | 登录校验与 redirect 回跳 |
| `deng_register.html` | 注册校验、密码强度 |
| `deng_profile.html` | 个人中心：资料编辑、统计、入口菜单 |
| `deng_favorites.html` | 我的收藏（扩展） |
| `deng_history.html` | 浏览足迹（扩展） |
| `deng_ai.html` | AI 荐书对话与失败降级 |

后台 4 页：`deng_admin.html`（数据看板）、`deng_admin_exhibition.html`、`deng_admin_exhibit.html`、`deng_admin_comment.html`。

## 目录结构

```
24001010907_邓嘉毅/
├─ AGENTS.md                 项目开发规则
├─ README.md                 项目说明
├─ index.html                GitHub Pages 入口（跳转 frontend/index.html）
├─ .nojekyll                 关闭 Jekyll，加快 Pages 发布
├─ 启动后台.bat              一键启动后台
├─ dengjiayi_prompt.md       开发指令记录（追加写入）
├─ backend/
│  ├─ app.js                 Express 入口（/api + 托管 frontend）
│  ├─ deng_init_db.js        执行 sql/deng_exhibition.sql 重建数据库
│  ├─ .env                   数据库与 LLM 凭据（不入库）
│  ├─ config/deng_db.js      MySQL 连接池
│  ├─ controllers/           认证、首页、展览、展品、收藏足迹、评论、AI、后台
│  ├─ middleware/deng_auth.js JWT 与 optional / required / admin 鉴权
│  ├─ models/                各表数据访问
│  ├─ routes/deng_api_routes.js
│  ├─ sql/deng_exhibition.sql 6 张表建表与测试数据
│  ├─ deng_interface.md      接口记录（追加写入）
│  └─ deng_database.md       数据库 SQL 记录（追加写入）
└─ frontend/
   ├─ index.html 等 11 个前台页面 + 4 个后台页面
   ├─ css/                   deng_base / components / page / animate / admin
   ├─ js/                    接口封装、UI 工具、canvas 与各页面脚本
   ├─ js/lib/echarts.min.js  本地 ECharts
   ├─ images/                展览海报、书封、头像、本地 SVG 图标
   └─ fonts/                 图标字体目录（预留）
```

## 运行方式

1. 确认已安装 MySQL 8（服务名 `MySQL80`），凭据写在 `backend/.env`：
   `DB_USER`、`DB_PASSWORD`、`DB_HOST`、`DB_PORT`、`DB_NAME`，以及 `JWT_SECRET`、`SILICONFLOW_API_KEY`、`SILICONFLOW_MODEL`、`SILICONFLOW_BASE_URL`。
2. 首次使用新机器时执行 `node backend/deng_init_db.js` 重建数据库表与测试数据。
3. 双击根目录 `启动后台.bat`，或在 `backend/` 下执行 `node app.js`。
4. 浏览器访问 `http://localhost:9907/index.html`（建议使用移动端模拟器，375px 宽）。

GitHub Pages 在线预览：`https://ahdjagd.github.io/dengjiayi_24001010907/`（根入口自动跳转到实际站点）。由于数据来自 Express + MySQL，在线预览需要本机同时运行 9907 后端（前端会自动请求 `http://localhost:9907/api`）。

## 演示账号

| 角色 | 用户名 | 密码 |
| --- | --- | --- |
| 管理员 / 策展人 | `admin` | `123456` |
| 普通读者 | `reader01` … `reader19` | `123456` |

密码在数据库中保存为 bcrypt 哈希。

## 接口一览

统一响应 `{ "code": 0, "msg": "提示信息", "data": {} }`，`code = 0` 表示成功；登录接口使用 `Authorization: Bearer <token>`；后台接口未登录返回 401、非管理员返回 403。

| 分组 | 接口 |
| --- | --- |
| 公开 | `GET /api/health`、`GET /api/home`、`GET /api/exhibitions`、`GET /api/exhibitions/:id`、`GET /api/exhibits`、`GET /api/exhibits/:id`、`GET /api/exhibits/:id/comments`、`GET /api/search` |
| 认证 | `POST /api/auth/register`、`POST /api/auth/login`、`GET /api/auth/me`、`PUT /api/auth/profile` |
| 登录用户 | `GET/POST/DELETE /api/favorites`、`GET/POST/DELETE /api/history`、`POST /api/exhibits/:id/comments`、`DELETE /api/comments/:id`、`POST /api/ai/recommend` |
| 管理员 | `GET /api/admin/stats`、`GET /api/admin/users`、`/api/admin/exhibitions` CRUD、`/api/admin/exhibits` CRUD、`/api/admin/comments` 查询/审核/删除 |

完整参数与示例见 [backend/deng_interface.md](./backend/deng_interface.md)。

## AI 荐书

`POST /api/ai/recommend` 由后端代理硅基流动 `/v1/chat/completions`（模型 `deepseek-ai/DeepSeek-V4-Flash`），带 20 秒超时、每用户 10 次/10 分钟限流与 60 秒缓存；密钥只保存在 `backend/.env`。服务不可用时前端自动降级为本地精选展品推荐。

## 开发约定

详见 [AGENTS.md](./AGENTS.md)：命名统一 `deng_` 前缀、文件头保留作者信息注释、新建页面需在首页追加超链接入口、记录文件只追加不覆盖。
