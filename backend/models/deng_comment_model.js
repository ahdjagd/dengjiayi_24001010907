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

module.exports = { deng_list_by_exhibit, deng_count_all };
