/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_auth.js —— JWT 签发与 optional / required / admin 三级鉴权中间件 */

const jwt = require("jsonwebtoken");
const { deng_fail } = require("../utils/deng_helper");

const DENG_SECRET = process.env.JWT_SECRET || "deng_bookscape_secret";

/* 从 Authorization: Bearer <token> 中取出 token */
function deng_get_token(deng_req) {
  const deng_header = deng_req.headers.authorization || "";
  if (deng_header.indexOf("Bearer ") === 0) {
    return deng_header.slice(7).trim();
  }
  return null;
}

/* 签发 token，payload 只放基础身份信息 */
function deng_sign_token(deng_user) {
  return jwt.sign(
    { id: deng_user.deng_id, username: deng_user.deng_username, role: deng_user.deng_role },
    DENG_SECRET,
    { expiresIn: process.env.JWT_EXPIRES || "7d" }
  );
}

/* 可选登录：有合法 token 则挂载 req.deng_user，否则放行 */
function deng_optional(deng_req, deng_res, deng_next) {
  const deng_token = deng_get_token(deng_req);
  if (!deng_token) {
    return deng_next();
  }
  try {
    deng_req.deng_user = jwt.verify(deng_token, DENG_SECRET);
  } catch (deng_err) {
    deng_req.deng_user = null;
  }
  deng_next();
}

/* 必须登录：无 token 或失效返回 401 */
function deng_required(deng_req, deng_res, deng_next) {
  const deng_token = deng_get_token(deng_req);
  if (!deng_token) {
    return deng_fail(deng_res, "请先登录后再操作", 401, 401);
  }
  try {
    deng_req.deng_user = jwt.verify(deng_token, DENG_SECRET);
    deng_next();
  } catch (deng_err) {
    deng_fail(deng_res, "登录状态已失效，请重新登录", 401, 401);
  }
}

/* 必须是管理员：未登录 401，非管理员 403 */
function deng_admin(deng_req, deng_res, deng_next) {
  const deng_token = deng_get_token(deng_req);
  if (!deng_token) {
    return deng_fail(deng_res, "请先登录后再操作", 401, 401);
  }
  try {
    deng_req.deng_user = jwt.verify(deng_token, DENG_SECRET);
  } catch (deng_err) {
    return deng_fail(deng_res, "登录状态已失效，请重新登录", 401, 401);
  }
  if (deng_req.deng_user.role !== "admin") {
    return deng_fail(deng_res, "没有管理员权限", 403, 403);
  }
  deng_next();
}

module.exports = { deng_sign_token, deng_optional, deng_required, deng_admin };
