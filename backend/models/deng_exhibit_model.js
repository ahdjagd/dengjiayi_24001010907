/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_exhibit_model.js —— 展品表数据访问 */

const { deng_pool } = require("../config/deng_db");

const DENG_LIST_FIELDS =
  "e.deng_id, e.deng_exhibition_id, e.deng_title, e.deng_author, e.deng_publisher, e.deng_publish_year, " +
  "e.deng_category, e.deng_isbn, e.deng_cover, e.deng_price, e.deng_booth, e.deng_summary, " +
  "e.deng_is_featured, e.deng_view_count, x.deng_title AS deng_exhibition_title, x.deng_city AS deng_city";

function deng_build_where(deng_query) {
  const deng_sql = [];
  const deng_params = [];
  if (deng_query.category) {
    deng_sql.push("e.deng_category = ?");
    deng_params.push(deng_query.category);
  }
  if (deng_query.exhibitionId) {
    deng_sql.push("e.deng_exhibition_id = ?");
    deng_params.push(deng_query.exhibitionId);
  }
  if (deng_query.featured === "1" || deng_query.featured === 1) {
    deng_sql.push("e.deng_is_featured = 1");
  }
  if (deng_query.keyword) {
    deng_sql.push("(e.deng_title LIKE ? OR e.deng_author LIKE ? OR e.deng_publisher LIKE ? OR e.deng_isbn LIKE ?)");
    const deng_k = "%" + deng_query.keyword + "%";
    deng_params.push(deng_k, deng_k, deng_k, deng_k);
  }
  return {
    deng_where: deng_sql.length ? " WHERE " + deng_sql.join(" AND ") : "",
    deng_params: deng_params
  };
}

async function deng_list(deng_query) {
  const deng_cond = deng_build_where(deng_query);
  const [deng_count_rows] = await deng_pool.query(
    "SELECT COUNT(*) AS deng_total FROM deng_exhibit e" + deng_cond.deng_where,
    deng_cond.deng_params
  );
  const [deng_rows] = await deng_pool.query(
    "SELECT " + DENG_LIST_FIELDS + " FROM deng_exhibit e " +
    "LEFT JOIN deng_exhibition x ON x.deng_id = e.deng_exhibition_id" + deng_cond.deng_where +
    " ORDER BY e.deng_is_featured DESC, e.deng_view_count DESC LIMIT ? OFFSET ?",
    deng_cond.deng_params.concat([deng_query.pageSize, deng_query.offset])
  );
  return { deng_total: deng_count_rows[0].deng_total, deng_list: deng_rows };
}

async function deng_categories() {
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_category, COUNT(*) AS deng_count FROM deng_exhibit GROUP BY deng_category ORDER BY deng_count DESC"
  );
  return deng_rows;
}

/* 详情：附带所属展览信息 */
async function deng_find_by_id(deng_id) {
  const [deng_rows] = await deng_pool.query(
    "SELECT e.*, x.deng_title AS deng_exhibition_title, x.deng_city AS deng_city, x.deng_venue AS deng_venue, " +
    "x.deng_start_date AS deng_exhibition_start, x.deng_end_date AS deng_exhibition_end, x.deng_status AS deng_exhibition_status " +
    "FROM deng_exhibit e LEFT JOIN deng_exhibition x ON x.deng_id = e.deng_exhibition_id WHERE e.deng_id = ? LIMIT 1",
    [deng_id]
  );
  return deng_rows[0] || null;
}

/* 同一展览下的其他展品 */
async function deng_list_by_exhibition(deng_exhibition_id) {
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_id, deng_title, deng_author, deng_cover, deng_category, deng_price, deng_booth, deng_is_featured " +
    "FROM deng_exhibit WHERE deng_exhibition_id = ? ORDER BY deng_is_featured DESC, deng_view_count DESC",
    [deng_exhibition_id]
  );
  return deng_rows;
}

/* 相关推荐：同分类，排除自身 */
async function deng_related(deng_id, deng_category, deng_limit) {
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_id, deng_title, deng_author, deng_cover, deng_category, deng_price FROM deng_exhibit " +
    "WHERE deng_category = ? AND deng_id <> ? ORDER BY deng_view_count DESC LIMIT ?",
    [deng_category, deng_id, deng_limit]
  );
  return deng_rows;
}

/* 首页精选 */
async function deng_featured(deng_limit) {
  const [deng_rows] = await deng_pool.query(
    "SELECT e.deng_id, e.deng_title, e.deng_author, e.deng_cover, e.deng_category, e.deng_price, e.deng_booth, " +
    "e.deng_summary, e.deng_view_count, x.deng_title AS deng_exhibition_title " +
    "FROM deng_exhibit e LEFT JOIN deng_exhibition x ON x.deng_id = e.deng_exhibition_id " +
    "WHERE e.deng_is_featured = 1 ORDER BY e.deng_view_count DESC LIMIT ?",
    [deng_limit]
  );
  return deng_rows;
}

async function deng_increase_view(deng_id) {
  await deng_pool.query("UPDATE deng_exhibit SET deng_view_count = deng_view_count + 1 WHERE deng_id = ?", [deng_id]);
}

async function deng_count() {
  const [deng_rows] = await deng_pool.query("SELECT COUNT(*) AS deng_total FROM deng_exhibit");
  return deng_rows[0].deng_total;
}

module.exports = {
  deng_list,
  deng_categories,
  deng_find_by_id,
  deng_list_by_exhibition,
  deng_related,
  deng_featured,
  deng_increase_view,
  deng_count
};
