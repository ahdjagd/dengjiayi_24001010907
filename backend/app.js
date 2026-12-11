/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* app.js —— Express 入口：挂载 /api 接口、托管 frontend 静态资源 */

const path = require("path");
const express = require("express");
const cors = require("cors");

require("dotenv").config({ path: path.join(__dirname, ".env") });

const deng_api_routes = require("./routes/deng_api_routes");

const deng_app = express();
const DENG_PORT = 9907;

/* 跨域与请求体解析（含 Private Network Access，允许线上页面访问本机接口） */
deng_app.use(function (deng_req, deng_res, deng_next) {
  deng_res.setHeader("Access-Control-Allow-Private-Network", "true");
  deng_next();
});
deng_app.use(cors({ origin: true }));
deng_app.use(express.json());
deng_app.use(express.urlencoded({ extended: true }));

/* 简易访问日志 */
deng_app.use(function (deng_req, deng_res, deng_next) {
  const deng_start = Date.now();
  deng_res.on("finish", function () {
    console.log(
      "[api] " + deng_req.method + " " + deng_req.originalUrl +
      " -> " + deng_res.statusCode + " (" + (Date.now() - deng_start) + "ms)"
    );
  });
  deng_next();
});

/* 业务接口 */
deng_app.use("/api", deng_api_routes);

/* 托管前端页面 */
deng_app.use(express.static(path.join(__dirname, "..", "frontend")));

/* 404 */
deng_app.use(function (deng_req, deng_res) {
  deng_res.status(404).json({ code: 404, msg: "接口或页面不存在：" + deng_req.originalUrl, data: null });
});

/* 统一错误处理 */
deng_app.use(function (deng_err, deng_req, deng_res, deng_next) {
  console.error("[error]", deng_err);
  deng_res.status(500).json({ code: 500, msg: deng_err.message || "服务器内部错误", data: null });
});

deng_app.listen(DENG_PORT, function () {
  console.log("[server] 后台已启动：http://localhost:" + DENG_PORT);
  console.log("[server] 前端首页：http://localhost:" + DENG_PORT + "/index.html");
  console.log("[server] 接口前缀：http://localhost:" + DENG_PORT + "/api");
});
