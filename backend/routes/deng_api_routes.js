/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_api_routes.js —— 全部 /api 路由（图书展览平台） */

const express = require("express");
const deng_auth_controller = require("../controllers/deng_auth_controller");
const deng_home_controller = require("../controllers/deng_home_controller");
const deng_exhibition_controller = require("../controllers/deng_exhibition_controller");
const deng_exhibit_controller = require("../controllers/deng_exhibit_controller");
const deng_db_controller = require("../controllers/deng_db_controller");
const { deng_required } = require("../middleware/deng_auth");

const deng_router = express.Router();

/* 健康检查 */
deng_router.get("/health", function (deng_req, deng_res) {
  deng_res.json({
    code: 0,
    msg: "书境·图书展览平台服务运行正常",
    data: { port: 9907, time: new Date().toISOString() }
  });
});

/* 数据库连接测试 */
deng_router.post("/db/test", deng_db_controller.deng_test);

/* 认证 */
deng_router.post("/auth/register", deng_auth_controller.deng_register);
deng_router.post("/auth/login", deng_auth_controller.deng_login);
deng_router.get("/auth/me", deng_required, deng_auth_controller.deng_me);
deng_router.put("/auth/profile", deng_required, deng_auth_controller.deng_update_profile);

/* 首页聚合 */
deng_router.get("/home", deng_home_controller.deng_home);

/* 展览 */
deng_router.get("/exhibitions", deng_exhibition_controller.deng_list);
deng_router.get("/exhibitions/:id", deng_exhibition_controller.deng_detail);

/* 展品 */
deng_router.get("/exhibits", deng_exhibit_controller.deng_list);
deng_router.get("/exhibits/:id", deng_exhibit_controller.deng_detail);
deng_router.get("/exhibits/:id/comments", deng_exhibit_controller.deng_comments);

/* 全局搜索 */
deng_router.get("/search", deng_exhibit_controller.deng_search);

module.exports = deng_router;
