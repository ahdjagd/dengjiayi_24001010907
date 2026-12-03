/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_book_model.js —— 图书列表数据访问层 */

const { deng_pool } = require("../config/deng_db");

/* 分页 + 关键字 + 分类查询图书 */
async function deng_find_book_list(deng_query) {
  const deng_page = Math.max(1, Number(deng_query.page) || 1);
  const deng_page_size = Math.min(50, Math.max(1, Number(deng_query.pageSize) || 20));
  const deng_keyword = (deng_query.keyword || "").trim();
  const deng_category = (deng_query.category || "").trim();
  const deng_offset = (deng_page - 1) * deng_page_size;
  const deng_like = "%" + deng_keyword + "%";

  const deng_where =
    " WHERE (? = '' OR deng_title LIKE ? OR deng_author LIKE ? OR deng_publisher LIKE ? OR deng_isbn LIKE ?)" +
    " AND (? = '' OR deng_category = ?)";

  const deng_params = [deng_keyword, deng_like, deng_like, deng_like, deng_like, deng_category, deng_category];

  const [deng_list] = await deng_pool.query(
    "SELECT deng_id, deng_title, deng_author, deng_isbn, deng_publisher, deng_publish_year," +
      " deng_category, deng_price, deng_total, deng_stock, deng_location, deng_summary, deng_borrow_count" +
      " FROM deng_book" + deng_where +
      " ORDER BY deng_borrow_count DESC, deng_id ASC LIMIT ? OFFSET ?",
    deng_params.concat([deng_page_size, deng_offset])
  );

  const [deng_count_rows] = await deng_pool.query(
    "SELECT COUNT(*) AS deng_total FROM deng_book" + deng_where,
    deng_params
  );

  const [deng_category_rows] = await deng_pool.query(
    "SELECT deng_category, COUNT(*) AS deng_count FROM deng_book GROUP BY deng_category ORDER BY COUNT(*) DESC"
  );

  return {
    deng_list: deng_list,
    deng_total: deng_count_rows[0].deng_total,
    deng_categories: deng_category_rows,
    deng_page: deng_page,
    deng_page_size: deng_page_size
  };
}

/* 按主键查询单本图书 */
async function deng_find_book_by_id(deng_id) {
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_id, deng_title, deng_author, deng_isbn, deng_publisher, deng_publish_year," +
      " deng_category, deng_price, deng_total, deng_stock, deng_location, deng_summary," +
      " deng_borrow_count, deng_created_at FROM deng_book WHERE deng_id = ?",
    [deng_id]
  );
  return deng_rows[0] || null;
}

module.exports = { deng_find_book_list, deng_find_book_by_id };
