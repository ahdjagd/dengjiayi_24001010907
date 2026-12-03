/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_favorite_model.js —— 收藏表数据访问 */

const { deng_pool } = require("../config/deng_db");

/* 我的收藏：按收藏时间倒序，附带展品与展览信息 */
async function deng_list(deng_user_id, deng_limit, deng_offset) {
  const [deng_rows] = await deng_pool.query(
    "SELECT f.deng_id, f.deng_created_at, e.deng_id AS deng_exhibit_id, e.deng_title, e.deng_author, " +
    "e.deng_cover, e.deng_category, e.deng_price, e.deng_booth, x.deng_title AS deng_exhibition_title " +
    "FROM deng_favorite f " +
    "JOIN deng_exhibit e ON e.deng_id = f.deng_exhibit_id " +
    "LEFT JOIN deng_exhibition x ON x.deng_id = e.deng_exhibition_id " +
    "WHERE f.deng_user_id = ? ORDER BY f.deng_created_at DESC LIMIT ? OFFSET ?",
    [deng_user_id, deng_limit, deng_offset]
  );
  const [deng_count_rows] = await deng_pool.query(
    "SELECT COUNT(*) AS deng_total FROM deng_favorite WHERE deng_user_id = ?",
    [deng_user_id]
  );
  return { deng_total: deng_count_rows[0].deng_total, deng_list: deng_rows };
}

async function deng_exists(deng_user_id, deng_exhibit_id) {
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_id FROM deng_favorite WHERE deng_user_id = ? AND deng_exhibit_id = ? LIMIT 1",
    [deng_user_id, deng_exhibit_id]
  );
  return deng_rows.length > 0;
}

/* 重复收藏由唯一索引兜底 */
async function deng_add(deng_user_id, deng_exhibit_id) {
  const [deng_result] = await deng_pool.query(
    "INSERT IGNORE INTO deng_favorite (deng_user_id, deng_exhibit_id, deng_created_at) VALUES (?, ?, NOW())",
    [deng_user_id, deng_exhibit_id]
  );
  return deng_result.affectedRows;
}

async function deng_remove(deng_user_id, deng_exhibit_id) {
  const [deng_result] = await deng_pool.query(
    "DELETE FROM deng_favorite WHERE deng_user_id = ? AND deng_exhibit_id = ?",
    [deng_user_id, deng_exhibit_id]
  );
  return deng_result.affectedRows;
}

module.exports = { deng_list, deng_exists, deng_add, deng_remove };
