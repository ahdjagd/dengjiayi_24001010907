/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_exhibition_model.js —— 展览表数据访问 */

const { deng_pool } = require("../config/deng_db");

/* 根据筛选条件拼接 WHERE 子句 */
function deng_build_where(deng_query) {
  const deng_sql = [];
  const deng_params = [];
  if (deng_query.status && ["ongoing", "upcoming", "ended"].indexOf(deng_query.status) > -1) {
    deng_sql.push("deng_status = ?");
    deng_params.push(deng_query.status);
  }
  if (deng_query.category) {
    deng_sql.push("deng_category = ?");
    deng_params.push(deng_query.category);
  }
  if (deng_query.city) {
    deng_sql.push("deng_city = ?");
    deng_params.push(deng_query.city);
  }
  if (deng_query.keyword) {
    deng_sql.push("(deng_title LIKE ? OR deng_subtitle LIKE ? OR deng_city LIKE ? OR deng_venue LIKE ? OR deng_summary LIKE ?)");
    const deng_k = "%" + deng_query.keyword + "%";
    deng_params.push(deng_k, deng_k, deng_k, deng_k, deng_k);
  }
  return {
    deng_where: deng_sql.length ? " WHERE " + deng_sql.join(" AND ") : "",
    deng_params: deng_params
  };
}

/* 列表：支持状态、分类、城市、关键词与分页 */
async function deng_list(deng_query) {
  const deng_cond = deng_build_where(deng_query);
  const [deng_count_rows] = await deng_pool.query(
    "SELECT COUNT(*) AS deng_total FROM deng_exhibition" + deng_cond.deng_where,
    deng_cond.deng_params
  );
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_id, deng_title, deng_subtitle, deng_cover, deng_category, deng_city, deng_venue, " +
    "deng_start_date, deng_end_date, deng_status, deng_organizer, deng_ticket_price, deng_summary, deng_view_count " +
    "FROM deng_exhibition" + deng_cond.deng_where +
    " ORDER BY FIELD(deng_status, 'ongoing', 'upcoming', 'ended'), deng_start_date ASC LIMIT ? OFFSET ?",
    deng_cond.deng_params.concat([deng_query.pageSize, deng_query.offset])
  );
  return { deng_total: deng_count_rows[0].deng_total, deng_list: deng_rows };
}

/* 各状态数量，供列表页 Tab 显示 */
async function deng_status_counts() {
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_status, COUNT(*) AS deng_count FROM deng_exhibition GROUP BY deng_status"
  );
  const deng_result = { all: 0, ongoing: 0, upcoming: 0, ended: 0 };
  deng_rows.forEach(function (deng_row) {
    deng_result[deng_row.deng_status] = deng_row.deng_count;
    deng_result.all += deng_row.deng_count;
  });
  return deng_result;
}

/* 分类聚合 */
async function deng_categories() {
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_category, COUNT(*) AS deng_count FROM deng_exhibition GROUP BY deng_category ORDER BY deng_count DESC"
  );
  return deng_rows;
}

/* 详情 */
async function deng_find_by_id(deng_id) {
  const [deng_rows] = await deng_pool.query(
    "SELECT * FROM deng_exhibition WHERE deng_id = ? LIMIT 1",
    [deng_id]
  );
  return deng_rows[0] || null;
}

/* 首页：正在展出的展览 */
async function deng_ongoing(deng_limit) {
  const [deng_rows] = await deng_pool.query(
    "SELECT deng_id, deng_title, deng_subtitle, deng_cover, deng_category, deng_city, deng_venue, " +
    "deng_start_date, deng_end_date, deng_status, deng_ticket_price, deng_summary, deng_view_count " +
    "FROM deng_exhibition WHERE deng_status = 'ongoing' ORDER BY deng_view_count DESC LIMIT ?",
    [deng_limit]
  );
  return deng_rows;
}

/* 浏览数 +1 */
async function deng_increase_view(deng_id) {
  await deng_pool.query("UPDATE deng_exhibition SET deng_view_count = deng_view_count + 1 WHERE deng_id = ?", [deng_id]);
}

/* ------------------------- 后台管理 ------------------------- */

async function deng_admin_list(deng_query) {
  const deng_cond = deng_build_where(deng_query);
  const [deng_count_rows] = await deng_pool.query(
    "SELECT COUNT(*) AS deng_total FROM deng_exhibition" + deng_cond.deng_where,
    deng_cond.deng_params
  );
  const [deng_rows] = await deng_pool.query(
    "SELECT * FROM deng_exhibition" + deng_cond.deng_where +
    " ORDER BY deng_id DESC LIMIT ? OFFSET ?",
    deng_cond.deng_params.concat([deng_query.pageSize, deng_query.offset])
  );
  return { deng_total: deng_count_rows[0].deng_total, deng_list: deng_rows };
}

async function deng_create(deng_data) {
  const [deng_result] = await deng_pool.query(
    "INSERT INTO deng_exhibition (deng_title, deng_subtitle, deng_cover, deng_category, deng_city, deng_venue, " +
    "deng_start_date, deng_end_date, deng_status, deng_organizer, deng_ticket_price, deng_summary, deng_content, " +
    "deng_view_count, deng_created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, NOW())",
    [deng_data.title, deng_data.subtitle, deng_data.cover, deng_data.category, deng_data.city, deng_data.venue,
      deng_data.startDate, deng_data.endDate, deng_data.status, deng_data.organizer, deng_data.ticketPrice,
      deng_data.summary, deng_data.content]
  );
  return deng_find_by_id(deng_result.insertId);
}

async function deng_update(deng_id, deng_data) {
  await deng_pool.query(
    "UPDATE deng_exhibition SET deng_title = ?, deng_subtitle = ?, deng_cover = ?, deng_category = ?, deng_city = ?, " +
    "deng_venue = ?, deng_start_date = ?, deng_end_date = ?, deng_status = ?, deng_organizer = ?, " +
    "deng_ticket_price = ?, deng_summary = ?, deng_content = ? WHERE deng_id = ?",
    [deng_data.title, deng_data.subtitle, deng_data.cover, deng_data.category, deng_data.city, deng_data.venue,
      deng_data.startDate, deng_data.endDate, deng_data.status, deng_data.organizer, deng_data.ticketPrice,
      deng_data.summary, deng_data.content, deng_id]
  );
  return deng_find_by_id(deng_id);
}

async function deng_remove(deng_id) {
  const [deng_result] = await deng_pool.query("DELETE FROM deng_exhibition WHERE deng_id = ?", [deng_id]);
  return deng_result.affectedRows;
}

module.exports = {
  deng_list,
  deng_status_counts,
  deng_categories,
  deng_find_by_id,
  deng_ongoing,
  deng_increase_view,
  deng_admin_list,
  deng_create,
  deng_update,
  deng_remove
};
