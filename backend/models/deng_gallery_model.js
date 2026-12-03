/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_gallery_model.js —— 图文列表数据访问层 */

const { deng_pool } = require("../config/deng_db");

/* 分页 + 分类筛选查询图文列表 */
async function deng_find_gallery_list(deng_query) {
  const deng_page = Math.max(1, Number(deng_query.page) || 1);
  const deng_page_size = Math.min(50, Math.max(1, Number(deng_query.pageSize) || 20));
  const deng_category = (deng_query.category || "").trim();
  const deng_offset = (deng_page - 1) * deng_page_size;

  const [deng_list] = await deng_pool.query(
    "SELECT deng_id, deng_title, deng_desc, deng_image, deng_category, deng_author," +
      " deng_like_count, deng_view_count, deng_publish_time FROM deng_gallery" +
      " WHERE (? = '' OR deng_category = ?)" +
      " ORDER BY deng_publish_time DESC, deng_id DESC LIMIT ? OFFSET ?",
    [deng_category, deng_category, deng_page_size, deng_offset]
  );

  const [deng_count_rows] = await deng_pool.query(
    "SELECT COUNT(*) AS deng_total FROM deng_gallery WHERE (? = '' OR deng_category = ?)",
    [deng_category, deng_category]
  );

  const [deng_category_rows] = await deng_pool.query(
    "SELECT deng_category, COUNT(*) AS deng_count FROM deng_gallery GROUP BY deng_category ORDER BY deng_count DESC"
  );

  return {
    deng_list: deng_list,
    deng_total: deng_count_rows[0].deng_total,
    deng_categories: deng_category_rows,
    deng_page: deng_page,
    deng_page_size: deng_page_size
  };
}

/* 按主键查询单条图文 */
async function deng_find_gallery_by_id(deng_id) {
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_id, deng_title, deng_desc, deng_image, deng_category, deng_author," +
      " deng_like_count, deng_view_count, deng_publish_time FROM deng_gallery WHERE deng_id = ?",
    [deng_id]
  );
  return deng_rows[0] || null;
}

module.exports = { deng_find_gallery_list, deng_find_gallery_by_id };
