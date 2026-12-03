/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_history_model.js —— 浏览足迹表数据访问 */

const { deng_pool } = require("../config/deng_db");

async function deng_list(deng_user_id, deng_limit, deng_offset) {
  const [deng_rows] = await deng_pool.query(
    "SELECT h.deng_id, h.deng_viewed_at, e.deng_id AS deng_exhibit_id, e.deng_title, e.deng_author, " +
    "e.deng_cover, e.deng_category, e.deng_price, x.deng_title AS deng_exhibition_title " +
    "FROM deng_history h " +
    "JOIN deng_exhibit e ON e.deng_id = h.deng_exhibit_id " +
    "LEFT JOIN deng_exhibition x ON x.deng_id = e.deng_exhibition_id " +
    "WHERE h.deng_user_id = ? ORDER BY h.deng_viewed_at DESC LIMIT ? OFFSET ?",
    [deng_user_id, deng_limit, deng_offset]
  );
  const [deng_count_rows] = await deng_pool.query(
    "SELECT COUNT(*) AS deng_total FROM deng_history WHERE deng_user_id = ?",
    [deng_user_id]
  );
  return { deng_total: deng_count_rows[0].deng_total, deng_list: deng_rows };
}

/* 同一展品重复浏览只更新时间 */
async function deng_upsert(deng_user_id, deng_exhibit_id) {
  await deng_pool.query(
    "INSERT INTO deng_history (deng_user_id, deng_exhibit_id, deng_viewed_at) VALUES (?, ?, NOW()) " +
    "ON DUPLICATE KEY UPDATE deng_viewed_at = NOW()",
    [deng_user_id, deng_exhibit_id]
  );
}

async function deng_remove(deng_user_id, deng_exhibit_id) {
  const [deng_result] = await deng_pool.query(
    "DELETE FROM deng_history WHERE deng_user_id = ? AND deng_exhibit_id = ?",
    [deng_user_id, deng_exhibit_id]
  );
  return deng_result.affectedRows;
}

async function deng_clear(deng_user_id) {
  const [deng_result] = await deng_pool.query(
    "DELETE FROM deng_history WHERE deng_user_id = ?",
    [deng_user_id]
  );
  return deng_result.affectedRows;
}

module.exports = { deng_list, deng_upsert, deng_remove, deng_clear };
