/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_user_model.js —— 用户表数据访问 */

const { deng_pool } = require("../config/deng_db");

const DENG_FIELDS = "deng_id, deng_username, deng_nickname, deng_avatar, deng_role, deng_status, deng_created_at";

async function deng_find_by_username(deng_username) {
  const [deng_rows] = await deng_pool.query(
    "SELECT " + DENG_FIELDS + ", deng_password FROM deng_user WHERE deng_username = ? LIMIT 1",
    [deng_username]
  );
  return deng_rows[0] || null;
}

async function deng_find_by_id(deng_id) {
  const [deng_rows] = await deng_pool.query(
    "SELECT " + DENG_FIELDS + " FROM deng_user WHERE deng_id = ? LIMIT 1",
    [deng_id]
  );
  return deng_rows[0] || null;
}

async function deng_create(deng_data) {
  const [deng_result] = await deng_pool.query(
    "INSERT INTO deng_user (deng_username, deng_password, deng_nickname, deng_avatar, deng_role, deng_status, deng_created_at) VALUES (?, ?, ?, ?, 'user', 1, NOW())",
    [deng_data.username, deng_data.password, deng_data.nickname, deng_data.avatar]
  );
  return deng_find_by_id(deng_result.insertId);
}

async function deng_update_profile(deng_id, deng_data) {
  await deng_pool.query(
    "UPDATE deng_user SET deng_nickname = ?, deng_avatar = ? WHERE deng_id = ?",
    [deng_data.nickname, deng_data.avatar, deng_id]
  );
  return deng_find_by_id(deng_id);
}

/* 用户中心统计：收藏 / 足迹 / 评论 */
async function deng_count_stats(deng_id) {
  const [deng_rows] = await deng_pool.query(
    "SELECT (SELECT COUNT(*) FROM deng_favorite WHERE deng_user_id = ?) AS deng_favorite_count, " +
    "(SELECT COUNT(*) FROM deng_history WHERE deng_user_id = ?) AS deng_history_count, " +
    "(SELECT COUNT(*) FROM deng_comment WHERE deng_user_id = ?) AS deng_comment_count",
    [deng_id, deng_id, deng_id]
  );
  return deng_rows[0];
}

/* 后台用户列表 */
async function deng_admin_list(deng_query) {
  const deng_sql = [];
  const deng_params = [];
  if (deng_query.keyword) {
    deng_sql.push("(deng_username LIKE ? OR deng_nickname LIKE ?)");
    const deng_k = "%" + deng_query.keyword + "%";
    deng_params.push(deng_k, deng_k);
  }
  const deng_where = deng_sql.length ? " WHERE " + deng_sql.join(" AND ") : "";
  const [deng_count_rows] = await deng_pool.query("SELECT COUNT(*) AS deng_total FROM deng_user" + deng_where, deng_params);
  const [deng_rows] = await deng_pool.query(
    "SELECT " + DENG_FIELDS + " FROM deng_user" + deng_where + " ORDER BY deng_id ASC LIMIT ? OFFSET ?",
    deng_params.concat([deng_query.pageSize, deng_query.offset])
  );
  return { deng_total: deng_count_rows[0].deng_total, deng_list: deng_rows };
}

module.exports = {
  deng_find_by_username,
  deng_find_by_id,
  deng_create,
  deng_update_profile,
  deng_count_stats,
  deng_admin_list
};
