/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_stats_model.js —— 后台数据看板统计查询 */

const { deng_pool } = require("../config/deng_db");

/* 概览数字 + 图表数据 */
async function deng_dashboard() {
  const [deng_overview_rows] = await deng_pool.query(
    "SELECT " +
    "(SELECT COUNT(*) FROM deng_user) AS deng_user_count, " +
    "(SELECT COUNT(*) FROM deng_exhibition) AS deng_exhibition_count, " +
    "(SELECT COUNT(*) FROM deng_exhibition WHERE deng_status = 'ongoing') AS deng_ongoing_count, " +
    "(SELECT COUNT(*) FROM deng_exhibit) AS deng_exhibit_count, " +
    "(SELECT COUNT(*) FROM deng_comment) AS deng_comment_count, " +
    "(SELECT COUNT(*) FROM deng_comment WHERE deng_status = 0) AS deng_pending_count, " +
    "(SELECT COUNT(*) FROM deng_favorite) AS deng_favorite_count, " +
    "(SELECT COUNT(*) FROM deng_history) AS deng_history_count"
  );

  const [deng_exhibition_categories] = await deng_pool.query(
    "SELECT deng_category AS deng_name, COUNT(*) AS deng_value FROM deng_exhibition GROUP BY deng_category ORDER BY deng_value DESC"
  );

  const [deng_exhibit_categories] = await deng_pool.query(
    "SELECT deng_category AS deng_name, COUNT(*) AS deng_value FROM deng_exhibit GROUP BY deng_category ORDER BY deng_value DESC"
  );

  const [deng_rating_rows] = await deng_pool.query(
    "SELECT deng_rating AS deng_rating, COUNT(*) AS deng_count FROM deng_comment GROUP BY deng_rating ORDER BY deng_rating ASC"
  );

  const [deng_trend_rows] = await deng_pool.query(
    "SELECT DATE_FORMAT(deng_viewed_at, '%Y-%m-%d') AS deng_date, COUNT(*) AS deng_count FROM deng_history " +
    "WHERE deng_viewed_at >= DATE_SUB(CURDATE(), INTERVAL 6 DAY) GROUP BY deng_date ORDER BY deng_date ASC"
  );

  const [deng_top_exhibitions] = await deng_pool.query(
    "SELECT deng_title AS deng_name, deng_view_count AS deng_value FROM deng_exhibition ORDER BY deng_view_count DESC LIMIT 5"
  );

  /* 补齐近 7 天没有数据的日期 */
  const deng_trend_map = {};
  deng_trend_rows.forEach(function (deng_row) {
    deng_trend_map[deng_row.deng_date] = deng_row.deng_count;
  });
  const deng_trend = [];
  for (let deng_i = 6; deng_i >= 0; deng_i -= 1) {
    const deng_day = new Date();
    deng_day.setDate(deng_day.getDate() - deng_i);
    const deng_key = deng_day.getFullYear() + "-" + String(deng_day.getMonth() + 1).padStart(2, "0") + "-" + String(deng_day.getDate()).padStart(2, "0");
    deng_trend.push({ deng_date: deng_key, deng_count: deng_trend_map[deng_key] || 0 });
  }

  const deng_rating_map = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  deng_rating_rows.forEach(function (deng_row) {
    deng_rating_map[deng_row.deng_rating] = deng_row.deng_count;
  });
  const deng_ratings = [1, 2, 3, 4, 5].map(function (deng_r) {
    return { deng_rating: deng_r, deng_count: deng_rating_map[deng_r] };
  });

  return {
    overview: {
      userCount: deng_overview_rows[0].deng_user_count,
      exhibitionCount: deng_overview_rows[0].deng_exhibition_count,
      ongoingCount: deng_overview_rows[0].deng_ongoing_count,
      exhibitCount: deng_overview_rows[0].deng_exhibit_count,
      commentCount: deng_overview_rows[0].deng_comment_count,
      pendingCount: deng_overview_rows[0].deng_pending_count,
      favoriteCount: deng_overview_rows[0].deng_favorite_count,
      historyCount: deng_overview_rows[0].deng_history_count
    },
    exhibitionCategories: deng_exhibition_categories,
    exhibitCategories: deng_exhibit_categories,
    ratings: deng_ratings,
    historyTrend: deng_trend,
    topExhibitions: deng_top_exhibitions
  };
}

module.exports = { deng_dashboard };
