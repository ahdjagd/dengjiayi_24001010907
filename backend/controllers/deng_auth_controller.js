/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_auth_controller.js —— 注册、登录、当前用户与资料修改 */

const bcrypt = require("bcryptjs");
const deng_user_model = require("../models/deng_user_model");
const { deng_sign_token } = require("../middleware/deng_auth");
const { deng_ok, deng_fail, deng_wrap } = require("../utils/deng_helper");

/* 去掉密码字段，只返回安全信息 */
function deng_public_user(deng_user) {
  return {
    id: deng_user.deng_id,
    username: deng_user.deng_username,
    nickname: deng_user.deng_nickname,
    avatar: deng_user.deng_avatar,
    role: deng_user.deng_role,
    createdAt: deng_user.deng_created_at
  };
}

/* POST /api/auth/register */
const deng_register = deng_wrap(async function (deng_req, deng_res) {
  const deng_body = deng_req.body || {};
  const deng_username = String(deng_body.username || "").trim();
  const deng_password = String(deng_body.password || "");
  const deng_nickname = String(deng_body.nickname || "").trim() || deng_username;

  if (!/^[A-Za-z0-9_]{3,20}$/.test(deng_username)) {
    return deng_fail(deng_res, "用户名需为 3-20 位字母、数字或下划线", 400);
  }
  if (deng_password.length < 6 || deng_password.length > 32) {
    return deng_fail(deng_res, "密码长度需为 6-32 位", 400);
  }
  if (deng_nickname.length < 2 || deng_nickname.length > 20) {
    return deng_fail(deng_res, "昵称长度需为 2-20 个字符", 400);
  }

  const deng_exists = await deng_user_model.deng_find_by_username(deng_username);
  if (deng_exists) {
    return deng_fail(deng_res, "该用户名已被注册", 409);
  }

  const deng_hash = await bcrypt.hash(deng_password, 10);
  const deng_avatar = "/images/avatars/deng_avatar_" + String((Date.now() % 20) + 1).padStart(2, "0") + ".jpg";
  const deng_user = await deng_user_model.deng_create({
    username: deng_username,
    password: deng_hash,
    nickname: deng_nickname,
    avatar: deng_avatar
  });

  deng_ok(deng_res, "注册成功", {
    token: deng_sign_token(deng_user),
    user: deng_public_user(deng_user)
  });
});

/* POST /api/auth/login */
const deng_login = deng_wrap(async function (deng_req, deng_res) {
  const deng_body = deng_req.body || {};
  const deng_username = String(deng_body.username || "").trim();
  const deng_password = String(deng_body.password || "");

  if (!deng_username || !deng_password) {
    return deng_fail(deng_res, "请输入用户名和密码", 400);
  }

  const deng_user = await deng_user_model.deng_find_by_username(deng_username);
  if (!deng_user) {
    return deng_fail(deng_res, "用户名或密码错误", 401);
  }
  if (deng_user.deng_status !== 1) {
    return deng_fail(deng_res, "该账号已被禁用，请联系管理员", 403);
  }

  const deng_match = await bcrypt.compare(deng_password, deng_user.deng_password);
  if (!deng_match) {
    return deng_fail(deng_res, "用户名或密码错误", 401);
  }

  deng_ok(deng_res, "登录成功", {
    token: deng_sign_token(deng_user),
    user: deng_public_user(deng_user)
  });
});

/* GET /api/auth/me —— 需要登录 */
const deng_me = deng_wrap(async function (deng_req, deng_res) {
  const deng_user = await deng_user_model.deng_find_by_id(deng_req.deng_user.id);
  if (!deng_user) {
    return deng_fail(deng_res, "用户不存在", 404, 404);
  }
  const deng_stats = await deng_user_model.deng_count_stats(deng_user.deng_id);
  deng_ok(deng_res, "获取当前用户成功", {
    user: deng_public_user(deng_user),
    stats: {
      favoriteCount: deng_stats.deng_favorite_count,
      historyCount: deng_stats.deng_history_count,
      commentCount: deng_stats.deng_comment_count
    }
  });
});

/* PUT /api/auth/profile —— 修改昵称与头像，需要登录 */
const deng_update_profile = deng_wrap(async function (deng_req, deng_res) {
  const deng_body = deng_req.body || {};
  const deng_user = await deng_user_model.deng_find_by_id(deng_req.deng_user.id);
  if (!deng_user) {
    return deng_fail(deng_res, "用户不存在", 404, 404);
  }

  const deng_nickname = String(deng_body.nickname || "").trim() || deng_user.deng_nickname;
  const deng_avatar = String(deng_body.avatar || "").trim() || deng_user.deng_avatar;

  if (deng_nickname.length < 2 || deng_nickname.length > 20) {
    return deng_fail(deng_res, "昵称长度需为 2-20 个字符", 400);
  }
  if (deng_avatar.indexOf("/images/avatars/") !== 0) {
    return deng_fail(deng_res, "头像地址不合法", 400);
  }

  const deng_updated = await deng_user_model.deng_update_profile(deng_user.deng_id, {
    nickname: deng_nickname,
    avatar: deng_avatar
  });
  deng_ok(deng_res, "资料修改成功", { user: deng_public_user(deng_updated) });
});

module.exports = { deng_register, deng_login, deng_me, deng_update_profile };
