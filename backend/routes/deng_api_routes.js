/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_api_routes.js —— 全部 /api 路由 */

const express = require("express");
const deng_news_controller = require("../controllers/deng_news_controller");
const deng_gallery_controller = require("../controllers/deng_gallery_controller");
const deng_book_controller = require("../controllers/deng_book_controller");
const deng_db_controller = require("../controllers/deng_db_controller");

const deng_router = express.Router();

/* 健康检查 */
deng_router.get("/health", function (deng_req, deng_res) {
  deng_res.json({
    code: 0,
    msg: "后台服务运行正常",
    data: { port: 9907, time: new Date().toISOString() }
  });
});

/* 数据库连接测试 */
deng_router.post("/db/test", deng_db_controller.deng_test);

/* 科技新闻 */
deng_router.get("/news", deng_news_controller.deng_list);
deng_router.get("/news/:deng_id", deng_news_controller.deng_detail);

/* 图文列表 */
deng_router.get("/gallery", deng_gallery_controller.deng_list);
deng_router.get("/gallery/:deng_id", deng_gallery_controller.deng_detail);

/* 图书列表 */
deng_router.get("/books", deng_book_controller.deng_list);
deng_router.get("/books/:deng_id", deng_book_controller.deng_detail);

module.exports = deng_router;
