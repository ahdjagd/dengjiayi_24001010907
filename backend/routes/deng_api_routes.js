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
const deng_user_controller = require("../controllers/deng_user_controller");
const deng_comment_controller = require("../controllers/deng_comment_controller");
const deng_ai_controller = require("../controllers/deng_ai_controller");
const deng_admin_controller = require("../controllers/deng_admin_controller");
const deng_admin_exhibition_controller = require("../controllers/deng_admin_exhibition_controller");
const deng_admin_exhibit_controller = require("../controllers/deng_admin_exhibit_controller");
const deng_admin_comment_controller = require("../controllers/deng_admin_comment_controller");
const deng_db_controller = require("../controllers/deng_db_controller");
const { deng_optional, deng_required, deng_admin } = require("../middleware/deng_auth");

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
deng_router.get("/exhibits/:id", deng_optional, deng_exhibit_controller.deng_detail);
deng_router.get("/exhibits/:id/comments", deng_exhibit_controller.deng_comments);
deng_router.post("/exhibits/:id/comments", deng_required, deng_comment_controller.deng_create);

/* 评论删除（本人或管理员） */
deng_router.delete("/comments/:id", deng_required, deng_comment_controller.deng_remove);

/* 收藏（扩展） */
deng_router.get("/favorites", deng_required, deng_user_controller.deng_favorite_list);
deng_router.post("/favorites", deng_required, deng_user_controller.deng_favorite_add);
deng_router.delete("/favorites/:exhibitId", deng_required, deng_user_controller.deng_favorite_remove);

/* 浏览足迹（扩展） */
deng_router.get("/history", deng_required, deng_user_controller.deng_history_list);
deng_router.post("/history", deng_required, deng_user_controller.deng_history_add);
deng_router.delete("/history/:exhibitId", deng_required, deng_user_controller.deng_history_remove);
deng_router.delete("/history", deng_required, deng_user_controller.deng_history_clear);

/* AI 荐书（硅基流动代理） */
deng_router.post("/ai/recommend", deng_required, deng_ai_controller.deng_recommend);

/* 全局搜索 */
deng_router.get("/search", deng_exhibit_controller.deng_search);

/* 后台管理（必须是管理员） */
deng_router.get("/admin/stats", deng_admin, deng_admin_controller.deng_stats);
deng_router.get("/admin/users", deng_admin, deng_admin_controller.deng_users);

deng_router.get("/admin/exhibitions", deng_admin, deng_admin_exhibition_controller.deng_list);
deng_router.post("/admin/exhibitions", deng_admin, deng_admin_exhibition_controller.deng_create);
deng_router.put("/admin/exhibitions/:id", deng_admin, deng_admin_exhibition_controller.deng_update);
deng_router.delete("/admin/exhibitions/:id", deng_admin, deng_admin_exhibition_controller.deng_remove);

deng_router.get("/admin/exhibits", deng_admin, deng_admin_exhibit_controller.deng_list);
deng_router.post("/admin/exhibits", deng_admin, deng_admin_exhibit_controller.deng_create);
deng_router.put("/admin/exhibits/:id", deng_admin, deng_admin_exhibit_controller.deng_update);
deng_router.delete("/admin/exhibits/:id", deng_admin, deng_admin_exhibit_controller.deng_remove);

deng_router.get("/admin/comments", deng_admin, deng_admin_comment_controller.deng_list);
deng_router.post("/admin/comments", deng_admin, deng_admin_comment_controller.deng_create);
deng_router.put("/admin/comments/:id", deng_admin, deng_admin_comment_controller.deng_update);
deng_router.delete("/admin/comments/:id", deng_admin, deng_admin_comment_controller.deng_remove);

module.exports = deng_router;
