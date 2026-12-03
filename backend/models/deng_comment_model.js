/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_comment_model.js —— 评论表数据访问（读取部分） */

const { deng_pool } = require("../config/deng_db");

/* 某展品已通过审核的评论，含用户昵称头像与评分汇总 */
async function deng_list_by_exhibit(deng_exhibit_id, deng_limit, deng_offset) {
  const [deng_rows] = await deng_pool.query(
    "SELECT c.deng_id, c.deng_content, c.deng_rating, c.deng_created_at, " +
    "u.deng_id AS deng_user_id, u.deng_nickname, u.deng_avatar " +
    "FROM deng_comment c JOIN deng_user u ON u.deng_id = c.deng_user_id " +
    "WHERE c.deng_exhibit_id = ? AND c.deng_status = 1 " +
    "ORDER BY c.deng_created_at DESC LIMIT ? OFFSET ?",
    [deng_exhibit_id, deng_limit, deng_offset]
  );
  const [deng_count_rows] = await deng_pool.query(
    "SELECT COUNT(*) AS deng_total, IFNULL(ROUND(AVG(deng_rating), 1), 0) AS deng_avg_rating " +
    "FROM deng_comment WHERE deng_exhibit_id = ? AND deng_status = 1",
    [deng_exhibit_id]
  );
  return {
    deng_total: deng_count_rows[0].deng_total,
    deng_avg_rating: Number(deng_count_rows[0].deng_avg_rating),
    deng_list: deng_rows
  };
}

async function deng_count_all() {
  const [deng_rows] = await deng_pool.query("SELECT COUNT(*) AS deng_total FROM deng_comment WHERE deng_status = 1");
  return deng_rows[0].deng_total;
}

/* 新增评论：默认待审核（status=0） */
async function deng_create(deng_data) {
  const [deng_result] = await deng_pool.query(
    "INSERT INTO deng_comment (deng_user_id, deng_exhibit_id, deng_content, deng_rating, deng_status, deng_created_at) " +
    "VALUES (?, ?, ?, ?, 0, NOW())",
    [deng_data.userId, deng_data.exhibitId, deng_data.content, deng_data.rating]
  );
  return deng_result.insertId;
}

async function deng_find_by_id(deng_id) {
  const [deng_rows] = await deng_pool.query(
    "SELECT c.deng_id, c.deng_user_id, c.deng_exhibit_id, c.deng_content, c.deng_rating, c.deng_status, " +
    "c.deng_created_at, u.deng_nickname, u.deng_avatar " +
    "FROM deng_comment c JOIN deng_user u ON u.deng_id = c.deng_user_id WHERE c.deng_id = ? LIMIT 1",
    [deng_id]
  );
  return deng_rows[0] || null;
}

async function deng_remove(deng_id) {
  const [deng_result] = await deng_pool.query("DELETE FROM deng_comment WHERE deng_id = ?", [deng_id]);
  return deng_result.affectedRows;
}

/* ------------------------- 后台管理 ------------------------- */

async function deng_admin_list(deng_query) {
  const deng_sql = [];
  const deng_params = [];
  if (deng_query.status === "0" || deng_query.status === "1") {
    deng_sql.push("c.deng_status = ?");
    deng_params.push(Number(deng_query.status));
  }
  if (deng_query.keyword) {
    deng_sql.push("(c.deng_content LIKE ? OR u.deng_nickname LIKE ? OR e.deng_title LIKE ?)");
    const deng_k = "%" + deng_query.keyword + "%";
    deng_params.push(deng_k, deng_k, deng_k);
  }
  const deng_where = deng_sql.length ? " WHERE " + deng_sql.join(" AND ") : "";

  const [deng_count_rows] = await deng_pool.query(
    "SELECT COUNT(*) AS deng_total FROM deng_comment c " +
    "JOIN deng_user u ON u.deng_id = c.deng_user_id JOIN deng_exhibit e ON e.deng_id = c.deng_exhibit_id" + deng_where,
    deng_params
  );
  const [deng_rows] = await deng_pool.query(
    "SELECT c.*, u.deng_nickname, u.deng_avatar, e.deng_title AS deng_exhibit_title " +
    "FROM deng_comment c JOIN deng_user u ON u.deng_id = c.deng_user_id " +
    "JOIN deng_exhibit e ON e.deng_id = c.deng_exhibit_id" + deng_where +
    " ORDER BY c.deng_id DESC LIMIT ? OFFSET ?",
    deng_params.concat([deng_query.pageSize, deng_query.offset])
  );
  return { deng_total: deng_count_rows[0].deng_total, deng_list: deng_rows };
}

async function deng_update_status(deng_id, deng_status) {
  await deng_pool.query("UPDATE deng_comment SET deng_status = ? WHERE deng_id = ?", [deng_status, deng_id]);
  return deng_find_by_id(deng_id);
}

/* 后台新增评论：可指定审核状态 */
async function deng_admin_create(deng_data) {
  const [deng_result] = await deng_pool.query(
    "INSERT INTO deng_comment (deng_user_id, deng_exhibit_id, deng_content, deng_rating, deng_status, deng_created_at) " +
    "VALUES (?, ?, ?, ?, ?, NOW())",
    [deng_data.userId, deng_data.exhibitId, deng_data.content, deng_data.rating, deng_data.status]
  );
  return deng_find_by_id(deng_result.insertId);
}

module.exports = {
  deng_list_by_exhibit,
  deng_count_all,
  deng_create,
  deng_find_by_id,
  deng_remove,
  deng_admin_list,
  deng_update_status,
  deng_admin_create
};
