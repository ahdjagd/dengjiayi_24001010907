<!--
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
-->

# deng_interface.md · 接口记录

> 每次创建或修改接口后按 `接口路径 | HTTP 方法 | 请求参数（含示例）| 响应格式（含 JSON 示例）| 修改时间` 追加，禁止覆盖历史内容。

---

## 2026-12-03 17:30 图片资源路径改为相对路径（适配 GitHub Pages 仓库子路径）

站点部署在 GitHub Pages 的仓库子路径 `/dengjiayi_24001010907/` 下，若使用根绝对路径 `/images/...` 会被解析到域名根目录而 404。本次将全部接口返回的图片字段统一改为相对路径 `images/...`，前端页面、图标雪碧图、CSS/JS 引用同步调整。

| 接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例） | 修改时间 |
| --- | --- | --- | --- | --- |
| `/api/home`、`/api/exhibitions`、`/api/exhibitions/:id`、`/api/exhibits`、`/api/exhibits/:id`、`/api/search`、`/api/auth/*`、`/api/admin/*` | 全部 | 参数不变 | 图片字段由 `"/images/exhibitions/deng_exhibition_02.jpg"` 改为 `"images/exhibitions/deng_exhibition_02.jpg"`；头像由 `"/images/avatars/deng_avatar_02.jpg"` 改为 `"images/avatars/deng_avatar_02.jpg"`；书封由 `"/images/exhibits/deng_exhibit_01.jpg"` 改为 `"images/exhibits/deng_exhibit_01.jpg"`。前端页面基址为 `frontend/`，相对路径解析为 `frontend/images/...`；后端默认头像/默认封面的校验也改为匹配 `images/...`。 | 2026-12-03 17:30 |

---

## 2026-12-03 10:50 P2 认证与展览展品读取接口（图书展览平台）

统一响应 `{ "code": 0, "msg": "提示信息", "data": {} }`；需要登录的接口在请求头携带 `Authorization: Bearer <token>`；未登录返回 HTTP 401 + `code=401`，无权限返回 HTTP 403 + `code=403`。

| 接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例） | 修改时间 |
| --- | --- | --- | --- | --- |
| `/api/health` | GET | 无 | `{ "code": 0, "msg": "书境·图书展览平台服务运行正常", "data": { "port": 9907, "time": "2026-12-03T02:50:00.000Z" } }` | 2026-12-03 10:50 |
| `/api/home` | GET | 无 | `{ "code": 0, "msg": "获取首页数据成功", "data": { "banners": [ { "deng_id": 2, "deng_title": "北京冬季书展", "deng_cover": "/images/exhibitions/deng_exhibition_02.jpg", "deng_city": "北京", "deng_status": "ongoing" } ], "categories": [ { "deng_category": "综合", "deng_count": 6 } ], "ongoing": [ /* 4 条 */ ], "featured": [ /* 6 条精选展品 */ ], "stats": { "exhibitionTotal": 20, "ongoingCount": 6, "exhibitTotal": 20, "commentTotal": 18 } } }` | 2026-12-03 10:50 |
| `/api/exhibitions` | GET | Query：`?status=ongoing&category=文学&city=上海&keyword=书展&page=1&pageSize=10`（均可省略；status 取 ongoing/upcoming/ended） | `{ "code": 0, "msg": "获取展览列表成功", "data": { "total": 6, "page": 1, "pageSize": 3, "hasMore": true, "list": [ { "deng_id": 2, "deng_title": "北京冬季书展", "deng_subtitle": "围炉读好书", "deng_status": "ongoing", "deng_start_date": "2026-11-25", "deng_end_date": "2026-12-10", "deng_ticket_price": "0.00" } ], "statusCounts": { "all": 20, "ongoing": 6, "upcoming": 6, "ended": 8 }, "categories": [ { "deng_category": "综合", "deng_count": 6 } ] } }` | 2026-12-03 10:50 |
| `/api/exhibitions/:id` | GET | 路径参数：`/api/exhibitions/1` | `{ "code": 0, "msg": "获取展览详情成功", "data": { "exhibition": { "deng_id": 1, "deng_title": "上海国际童书展", "deng_content": "……" }, "exhibits": [ { "deng_id": 16, "deng_title": "小王子", "deng_author": "圣埃克苏佩里", "deng_cover": "/images/exhibits/deng_exhibit_16.jpg" } ], "exhibitCount": 2 } }`；不存在返回 `{ "code": 1, "msg": "未找到编号为 99 的展览", "data": null }` | 2026-12-03 10:50 |
| `/api/exhibits` | GET | Query：`?category=文学&keyword=活着&exhibitionId=5&featured=1&page=1&pageSize=10` | `{ "code": 0, "msg": "获取展品列表成功", "data": { "total": 1, "page": 1, "pageSize": 10, "hasMore": false, "list": [ { "deng_id": 1, "deng_exhibition_id": 5, "deng_title": "活着", "deng_author": "余华", "deng_category": "文学", "deng_isbn": "9787506365437", "deng_cover": "/images/exhibits/deng_exhibit_01.jpg", "deng_price": "28.00", "deng_booth": "A01", "deng_is_featured": 1, "deng_exhibition_title": "成都天府书展", "deng_city": "成都" } ], "categories": [ { "deng_category": "文学", "deng_count": 4 } ] } }` | 2026-12-03 10:50 |
| `/api/exhibits/:id` | GET | 路径参数：`/api/exhibits/1` | `{ "code": 0, "msg": "获取展品详情成功", "data": { "exhibit": { "deng_id": 1, "deng_title": "活着", "deng_detail": "……", "deng_exhibition_title": "成都天府书展" }, "commentSummary": { "total": 2, "avgRating": 5 }, "comments": [ { "deng_id": 1, "deng_content": "……", "deng_rating": 5, "deng_nickname": "书虫小林", "deng_avatar": "/images/avatars/deng_avatar_02.jpg" } ], "related": [ { "deng_id": 15, "deng_title": "月亮与六便士" } ] } }` | 2026-12-03 10:50 |
| `/api/exhibits/:id/comments` | GET | Query：`?page=1&pageSize=10` | `{ "code": 0, "msg": "获取评论列表成功", "data": { "total": 2, "page": 1, "pageSize": 10, "hasMore": false, "list": [ { "deng_id": 17, "deng_content": "现场有读者在分享读后感，氛围很好。", "deng_rating": 5, "deng_nickname": "沉浸阅读者" } ], "avgRating": 5 } }` | 2026-12-03 10:50 |
| `/api/search` | GET | Query：`?keyword=书展` | `{ "code": 0, "msg": "搜索成功", "data": { "keyword": "书展", "exhibitionTotal": 13, "exhibitTotal": 0, "exhibitions": [ /* 最多 5 条 */ ], "exhibits": [ /* 最多 10 条 */ ] } }`；keyword 为空返回 `{ "code": 1, "msg": "请输入搜索关键词", "data": null }` | 2026-12-03 10:50 |
| `/api/auth/register` | POST | JSON：`{ "username": "deng_test_02", "password": "123456", "nickname": "中文昵称测试" }`（用户名 3-20 位字母数字下划线，密码 6-32 位，昵称 2-20 字） | 成功：`{ "code": 0, "msg": "注册成功", "data": { "token": "eyJhbGciOi...", "user": { "id": 21, "username": "deng_test_02", "nickname": "中文昵称测试", "avatar": "/images/avatars/deng_avatar_02.jpg", "role": "user" } } }`；重名：`{ "code": 409, "msg": "该用户名已被注册", "data": null }` | 2026-12-03 10:50 |
| `/api/auth/login` | POST | JSON：`{ "username": "reader01", "password": "123456" }` | 成功：`{ "code": 0, "msg": "登录成功", "data": { "token": "eyJhbGciOi...", "user": { "id": 2, "username": "reader01", "nickname": "书虫小林", "role": "user" } } }`；失败：`{ "code": 401, "msg": "用户名或密码错误", "data": null }` | 2026-12-03 10:50 |
| `/api/auth/me` | GET | Header：`Authorization: Bearer <token>` | `{ "code": 0, "msg": "获取当前用户成功", "data": { "user": { "id": 2, "username": "reader01", "nickname": "书虫小林", "role": "user" }, "stats": { "favoriteCount": 3, "historyCount": 3, "commentCount": 2 } } }`；无 token 返回 HTTP 401 `{ "code": 401, "msg": "请先登录后再操作", "data": null }` | 2026-12-03 10:50 |
| `/api/auth/profile` | PUT | Header：`Authorization: Bearer <token>`；JSON：`{ "nickname": "昵称已更新", "avatar": "/images/avatars/deng_avatar_05.jpg" }` | `{ "code": 0, "msg": "资料修改成功", "data": { "user": { "id": 2, "nickname": "昵称已更新", "avatar": "/images/avatars/deng_avatar_05.jpg" } } }`；头像非法返回 `{ "code": 400, "msg": "头像地址不合法", "data": null }` | 2026-12-03 10:50 |

---

## 2026-12-03 11:20 P3 收藏、足迹、评论与 AI 荐书接口

以下接口均需在请求头携带 `Authorization: Bearer <token>`，未登录返回 HTTP 401。

| 接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例） | 修改时间 |
| --- | --- | --- | --- | --- |
| `/api/favorites` | GET | Query：`?page=1&pageSize=10` | `{ "code": 0, "msg": "获取收藏列表成功", "data": { "total": 2, "page": 1, "pageSize": 10, "hasMore": false, "list": [ { "deng_id": 21, "deng_exhibit_id": 20, "deng_title": "美的历程", "deng_author": "李泽厚", "deng_cover": "/images/exhibits/deng_exhibit_20.jpg", "deng_exhibition_title": "苏州古籍特展", "deng_created_at": "2026-12-03 09:05:00" } ] } }` | 2026-12-03 11:20 |
| `/api/favorites` | POST | JSON：`{ "exhibitId": 5 }` | `{ "code": 0, "msg": "收藏成功", "data": { "exhibitId": 5, "favorited": true } }`；重复收藏返回 `{ "code": 0, "msg": "已收藏过该展品", "data": { "exhibitId": 5, "favorited": true } }`；展品不存在返回 `{ "code": 404, "msg": "展品不存在", "data": null }` | 2026-12-03 11:20 |
| `/api/favorites/:exhibitId` | DELETE | 路径参数：`/api/favorites/5` | `{ "code": 0, "msg": "已取消收藏", "data": { "exhibitId": 5, "favorited": false } }`；未收藏返回 `{ "code": 404, "msg": "尚未收藏该展品", "data": null }` | 2026-12-03 11:20 |
| `/api/history` | GET | Query：`?page=1&pageSize=10` | `{ "code": 0, "msg": "获取浏览足迹成功", "data": { "total": 3, "page": 1, "pageSize": 10, "hasMore": false, "list": [ { "deng_exhibit_id": 7, "deng_title": "艺术的故事", "deng_viewed_at": "2026-12-03 10:10:00" } ] } }` | 2026-12-03 11:20 |
| `/api/history` | POST | JSON：`{ "exhibitId": 20 }`（同一展品重复浏览只更新时间） | `{ "code": 0, "msg": "已记录浏览足迹", "data": { "exhibitId": 20 } }` | 2026-12-03 11:20 |
| `/api/history/:exhibitId` | DELETE | 路径参数：`/api/history/20` | `{ "code": 0, "msg": "已删除该条足迹", "data": { "exhibitId": 20 } }` | 2026-12-03 11:20 |
| `/api/history` | DELETE | 无 | `{ "code": 0, "msg": "已清空浏览足迹", "data": { "removed": 3 } }` | 2026-12-03 11:20 |
| `/api/exhibits/:id/comments` | POST | JSON：`{ "content": "P3 接口自动化测试评论内容", "rating": 4 }`（内容 5-300 字，评分 1-5） | `{ "code": 0, "msg": "评论已提交，审核通过后展示", "data": { "comment": { "deng_id": 21, "deng_content": "……", "deng_rating": 4, "deng_status": 0 } } }`；长度不合法返回 `{ "code": 400, "msg": "评论内容需为 5-300 个字符", "data": null }` | 2026-12-03 11:20 |
| `/api/comments/:id` | DELETE | 路径参数：`/api/comments/21`（本人或管理员） | `{ "code": 0, "msg": "评论已删除", "data": { "id": 21 } }`；非本人返回 `{ "code": 403, "msg": "只能删除自己的评论", "data": null }` | 2026-12-03 11:20 |
| `/api/ai/recommend` | POST | JSON：`{ "message": "我想读一些中国当代文学，有什么推荐？" }`（≤200 字；每用户 10 次/10 分钟；60 秒缓存） | `{ "code": 0, "msg": "获取荐书建议成功", "data": { "answer": "推荐您读余华的《活着》……", "model": "deepseek-ai/DeepSeek-V4-Flash", "cached": false } }`；超限：`{ "code": 429, "msg": "提问过于频繁，请 10 分钟后再试", "data": null }`；上游失败：`{ "code": 5002, "msg": "AI 服务暂时不可用，请稍后再试", "data": null }` | 2026-12-03 11:20 |

---

## 2026-12-03 11:20 展品详情接口补充收藏状态（P3 修改）

| 接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例） | 修改时间 |
| --- | --- | --- | --- | --- |
| `/api/exhibits/:id` | GET | 可选 Header：`Authorization: Bearer <token>`（登录后返回收藏状态） | 在 P2 响应基础上新增 `data.favorited`：`{ "code": 0, "msg": "获取展品详情成功", "data": { "exhibit": { "deng_id": 1 }, "favorited": true, "commentSummary": { "total": 2, "avgRating": 5 }, "comments": [], "related": [] } }` | 2026-12-03 11:20 |

---

## 2026-12-03 11:45 P4 后台管理与统计接口

以下接口均需管理员 token：`Authorization: Bearer <token>`；未登录 HTTP 401，非管理员 HTTP 403。

| 接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例） | 修改时间 |
| --- | --- | --- | --- | --- |
| `/api/admin/stats` | GET | 无 | `{ "code": 0, "msg": "获取看板数据成功", "data": { "overview": { "userCount": 20, "exhibitionCount": 20, "ongoingCount": 6, "exhibitCount": 20, "commentCount": 20, "pendingCount": 2, "favoriteCount": 20, "historyCount": 20 }, "exhibitionCategories": [ { "deng_name": "综合", "deng_value": 6 } ], "exhibitCategories": [ { "deng_name": "文学", "deng_value": 4 } ], "ratings": [ { "deng_rating": 1, "deng_count": 0 } ], "historyTrend": [ { "deng_date": "2026-12-03", "deng_count": 2 } ], "topExhibitions": [ { "deng_name": "北京冬季书展", "deng_value": 3121 } ] } }` | 2026-12-03 11:45 |
| `/api/admin/users` | GET | Query：`?keyword=reader&page=1&pageSize=10` | `{ "code": 0, "msg": "获取用户列表成功", "data": { "total": 20, "page": 1, "pageSize": 10, "hasMore": true, "list": [ { "deng_id": 1, "deng_username": "admin", "deng_nickname": "策展人邓嘉毅", "deng_role": "admin" } ] } }` | 2026-12-03 11:45 |
| `/api/admin/exhibitions` | GET | Query：`?keyword=书展&status=ongoing&category=综合&page=1&pageSize=10` | `{ "code": 0, "msg": "获取展览管理列表成功", "data": { "total": 13, "page": 1, "pageSize": 5, "hasMore": true, "list": [ { "deng_id": 20, "deng_title": "三亚海岛书展", "deng_status": "ended" } ] } }` | 2026-12-03 11:45 |
| `/api/admin/exhibitions` | POST | JSON：`{ "title": "P4接口测试展览", "subtitle": "自动化测试", "category": "综合", "city": "广州", "venue": "测试场馆", "startDate": "2026-12-01", "endDate": "2027-02-01", "organizer": "测试主办方", "ticketPrice": 20, "summary": "……", "content": "……" }`（status 可省略，按日期自动推断） | `{ "code": 0, "msg": "新增展览成功", "data": { "exhibition": { "deng_id": 21, "deng_title": "P4接口测试展览", "deng_status": "ongoing" } } }`；缺字段返回 `{ "code": 400, "msg": "展览名称、副标题、分类、城市、场馆、起止日期、主办方、简介与详情均为必填", "data": null }` | 2026-12-03 11:45 |
| `/api/admin/exhibitions/:id` | PUT | 路径参数 + 同新增 JSON | `{ "code": 0, "msg": "修改展览成功", "data": { "exhibition": { "deng_id": 21, "deng_title": "P4接口测试展览（改）" } } }`；不存在返回 `{ "code": 404, "msg": "展览不存在", "data": null }` | 2026-12-03 11:45 |
| `/api/admin/exhibitions/:id` | DELETE | 路径参数：`/api/admin/exhibitions/21` | `{ "code": 0, "msg": "删除展览成功（关联展品已级联删除）", "data": { "id": 21 } }` | 2026-12-03 11:45 |
| `/api/admin/exhibits` | GET | Query：`?keyword=活着&category=文学&exhibitionId=5&page=1&pageSize=10` | `{ "code": 0, "msg": "获取展品管理列表成功", "data": { "total": 1, "page": 1, "pageSize": 10, "hasMore": false, "list": [ { "deng_id": 1, "deng_title": "活着", "deng_exhibition_title": "成都天府书展" } ] } }` | 2026-12-03 11:45 |
| `/api/admin/exhibits` | POST | JSON：`{ "exhibitionId": 21, "title": "测试展品书", "author": "测试作者", "publisher": "测试出版社", "publishYear": 2024, "category": "文学", "isbn": "9780000000001", "price": 30, "booth": "T01", "summary": "……", "detail": "……", "isFeatured": 1 }` | `{ "code": 0, "msg": "新增展品成功", "data": { "exhibit": { "deng_id": 21, "deng_title": "测试展品书" } } }`；ISBN 重复返回 `{ "code": 409, "msg": "该 ISBN 已存在", "data": null }` | 2026-12-03 11:45 |
| `/api/admin/exhibits/:id` | PUT | 路径参数 + 同新增 JSON | `{ "code": 0, "msg": "修改展品成功", "data": { "exhibit": { "deng_id": 21, "deng_price": "35.00" } } }` | 2026-12-03 11:45 |
| `/api/admin/exhibits/:id` | DELETE | 路径参数：`/api/admin/exhibits/21` | `{ "code": 0, "msg": "删除展品成功", "data": { "id": 21 } }` | 2026-12-03 11:45 |
| `/api/admin/comments` | GET | Query：`?status=0&keyword=算法&page=1&pageSize=10`（status 0 待审 / 1 通过） | `{ "code": 0, "msg": "获取评论管理列表成功", "data": { "total": 2, "page": 1, "pageSize": 10, "hasMore": false, "list": [ { "deng_id": 19, "deng_content": "……", "deng_rating": 5, "deng_status": 0, "deng_nickname": "书展志愿者", "deng_exhibit_title": "平凡的世界" } ] } }` | 2026-12-03 11:45 |
| `/api/admin/comments/:id` | PUT | JSON：`{ "status": 1 }` | `{ "code": 0, "msg": "评论已通过审核", "data": { "comment": { "deng_id": 19, "deng_status": 1 } } }`；非法值返回 `{ "code": 400, "msg": "审核状态只能为 0（待审）或 1（通过）", "data": null }` | 2026-12-03 11:45 |
| `/api/admin/comments/:id` | DELETE | 路径参数：`/api/admin/comments/19` | `{ "code": 0, "msg": "评论已删除", "data": { "id": 19 } }` | 2026-12-03 11:45 |

---

## 2026-12-03 17:10 后台评论新增接口（P9 补充 CRUD）

| 接口路径 | HTTP 方法 | 请求参数（含示例） | 响应格式（含 JSON 示例） | 修改时间 |
| --- | --- | --- | --- | --- |
| `/api/admin/comments` | POST | JSON：`{ "userId": 2, "exhibitId": 1, "content": "后台新增评论接口自动化测试", "rating": 4, "status": 1 }`（status 0 待审 / 1 直接通过） | `{ "code": 0, "msg": "新增评论成功", "data": { "comment": { "deng_id": 22, "deng_user_id": 2, "deng_exhibit_id": 1, "deng_content": "……", "deng_rating": 4, "deng_status": 1, "deng_nickname": "书虫小林" } } }`；用户或展品不存在返回 `{ "code": 400, "msg": "评论用户不存在", "data": null }` | 2026-12-03 17:10 |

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
