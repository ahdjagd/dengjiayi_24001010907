<!--
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
-->

# deng_interface.md · 接口记录

> 每次创建或修改接口后按 `接口路径 | HTTP 方法 | 请求参数（含示例）| 响应格式（含 JSON 示例）| 修改时间` 追加，禁止覆盖历史内容。

---

## 2026-11-30 16:30 新增图书列表接口

| 接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例） | 修改时间 |
| --- | --- | --- | --- | --- |
| `/api/books` | GET | Query：`?page=1&pageSize=20&keyword=算法&category=计算机`（均可省略，keyword 匹配书名/作者/出版社/ISBN，category 精确匹配） | `{ "code": 0, "msg": "获取图书列表成功", "data": { "api": "/api/books", "total": 20, "page": 1, "pageSize": 20, "categories": [ { "deng_category": "计算机", "deng_count": 4 } ], "list": [ { "deng_id": 7, "deng_title": "平凡的世界", "deng_author": "路遥", "deng_isbn": "9787530216781", "deng_publisher": "北京十月文艺出版社", "deng_publish_year": 2017, "deng_category": "文学", "deng_price": "108.00", "deng_total": 9, "deng_stock": 4, "deng_location": "B区-01架-03层", "deng_summary": "……", "deng_borrow_count": 412 } ] } }` | 2026-11-30 16:30 |
| `/api/books/:deng_id` | GET | 路径参数：`/api/books/5` | 成功：`{ "code": 0, "msg": "获取图书详情成功", "data": { "api": "/api/books/5", "book": { "deng_id": 5, "deng_title": "活着", "deng_isbn": "9787506365437", "deng_created_at": "2026-09-02 10:00:00" } } }`<br>失败：`{ "code": 1, "msg": "未找到编号为 99 的图书", "data": null }` | 2026-11-30 16:30 |

## 2026-11-30 16:25 新增接口（首次创建）

服务地址：`http://localhost:9907`，所有接口以 `/api` 为前缀，支持跨域（cors），统一响应 `{ "code": 0, "msg": "...", "data": {...} }`。

| 接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例） | 修改时间 |
| --- | --- | --- | --- | --- |
| `/api/health` | GET | 无参数 | `{ "code": 0, "msg": "后台服务运行正常", "data": { "port": 9907, "time": "2026-11-30T08:23:39.074Z" } }` | 2026-11-30 16:25 |
| `/api/db/test` | POST | JSON：`{ "user": "root", "password": "******", "host": "127.0.0.1", "port": 3306, "database": "deng_library" }` | 成功：`{ "code": 0, "msg": "数据库连接成功", "data": { "host": "127.0.0.1", "port": 3306, "user": "root", "database": "deng_library", "databaseExists": true, "version": "8.0.30", "charset": "utf8mb4", "databases": ["deng_library", "..."], "tables": [ { "name": "deng_news", "rows": 20 } ], "api": "/api/db/test" } }`<br>失败：`{ "code": 1, "msg": "数据库连接失败：用户名或密码错误（ER_ACCESS_DENIED_ERROR）", "data": { "errorCode": "ER_ACCESS_DENIED_ERROR", "detail": "Access denied for user 'root'@'localhost' (using password: YES)", "api": "/api/db/test" } }` | 2026-11-30 16:25 |
| `/api/news` | GET | Query：`?page=1&pageSize=20&keyword=芯片`（三个参数均可省略，keyword 匹配标题/摘要/分类） | `{ "code": 0, "msg": "获取科技新闻列表成功", "data": { "api": "/api/news", "total": 20, "page": 1, "pageSize": 20, "list": [ { "deng_id": 1, "deng_title": "国产开源大模型发布新版，推理成本下降四成", "deng_summary": "……", "deng_source": "科技日报", "deng_author": "李明", "deng_category": "人工智能", "deng_view_count": 12860, "deng_publish_time": "2026-11-28 09:20:00" } ] } }` | 2026-11-30 16:25 |
| `/api/news/:deng_id` | GET | 路径参数：`/api/news/1` | 成功：`{ "code": 0, "msg": "获取新闻详情成功", "data": { "api": "/api/news/1", "news": { "deng_id": 1, "deng_title": "……", "deng_content": "……" } } }`<br>失败：`{ "code": 1, "msg": "未找到编号为 99 的新闻", "data": null }` | 2026-11-30 16:25 |
| `/api/gallery` | GET | Query：`?page=1&pageSize=20&category=古籍特藏`（均可省略，category 精确匹配） | `{ "code": 0, "msg": "获取图文列表成功", "data": { "api": "/api/gallery", "total": 20, "page": 1, "pageSize": 20, "categories": [ { "deng_category": "馆内空间", "deng_count": 6 } ], "list": [ { "deng_id": 1, "deng_title": "城市图书馆的清晨", "deng_desc": "……", "deng_image": "https://……", "deng_category": "馆内空间", "deng_author": "邓嘉毅", "deng_like_count": 128, "deng_view_count": 932, "deng_publish_time": "2026-11-28 08:30:00" } ] } }` | 2026-11-30 16:25 |
| `/api/gallery/:deng_id` | GET | 路径参数：`/api/gallery/1` | 成功：`{ "code": 0, "msg": "获取图文详情成功", "data": { "api": "/api/gallery/1", "item": { "deng_id": 1, "deng_title": "城市图书馆的清晨" } } }`<br>失败：`{ "code": 1, "msg": "未找到编号为 99 的图文", "data": null }` | 2026-11-30 16:25 |
