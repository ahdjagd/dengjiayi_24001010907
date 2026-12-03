/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_news_model.js —— 科技新闻数据访问层 */

const { deng_pool } = require("../config/deng_db");

/* 分页 + 关键字查询新闻列表 */
async function deng_find_news_list(deng_query) {
  const deng_page = Math.max(1, Number(deng_query.page) || 1);
  const deng_page_size = Math.min(50, Math.max(1, Number(deng_query.pageSize) || 20));
  const deng_keyword = (deng_query.keyword || "").trim();
  const deng_offset = (deng_page - 1) * deng_page_size;
  const deng_like = "%" + deng_keyword + "%";
  const deng_where =
    "WHERE (? = '' OR deng_title LIKE ? OR deng_summary LIKE ? OR deng_category LIKE ?)";

  const [deng_list] = await deng_pool.query(
    "SELECT deng_id, deng_title, deng_summary, deng_source, deng_author, deng_category," +
      " deng_view_count, deng_publish_time FROM deng_news " +
      deng_where +
      " ORDER BY deng_publish_time DESC, deng_id DESC LIMIT ? OFFSET ?",
    [deng_keyword, deng_like, deng_like, deng_like, deng_page_size, deng_offset]
  );

  const [deng_count_rows] = await deng_pool.query(
    "SELECT COUNT(*) AS deng_total FROM deng_news " + deng_where,
    [deng_keyword, deng_like, deng_like, deng_like]
  );

  return {
    deng_list: deng_list,
    deng_total: deng_count_rows[0].deng_total,
    deng_page: deng_page,
    deng_page_size: deng_page_size
  };
}

/* 按主键查询单条新闻 */
async function deng_find_news_by_id(deng_id) {
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_id, deng_title, deng_summary, deng_content, deng_source, deng_author," +
      " deng_category, deng_view_count, deng_publish_time FROM deng_news WHERE deng_id = ?",
    [deng_id]
  );
  return deng_rows[0] || null;
}

module.exports = { deng_find_news_list, deng_find_news_by_id };
