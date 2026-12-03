/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_home_controller.js —— 首页聚合数据（轮播、分类、正在展出、精选展品、统计） */

const deng_exhibition_model = require("../models/deng_exhibition_model");
const deng_exhibit_model = require("../models/deng_exhibit_model");
const deng_comment_model = require("../models/deng_comment_model");
const { deng_ok, deng_wrap } = require("../utils/deng_helper");

const deng_home = deng_wrap(async function (deng_req, deng_res) {
  const deng_banners = await deng_exhibition_model.deng_ongoing(5);
  const deng_categories = await deng_exhibition_model.deng_categories();
  const deng_ongoing = await deng_exhibition_model.deng_ongoing(4);
  const deng_featured = await deng_exhibit_model.deng_featured(6);
  const deng_exhibit_total = await deng_exhibit_model.deng_count();
  const deng_comment_total = await deng_comment_model.deng_count_all();
  const deng_status_counts = await deng_exhibition_model.deng_status_counts();

  deng_ok(deng_res, "获取首页数据成功", {
    banners: deng_banners,
    categories: deng_categories,
    ongoing: deng_ongoing,
    featured: deng_featured,
    stats: {
      exhibitionTotal: deng_status_counts.all,
      ongoingCount: deng_status_counts.ongoing,
      exhibitTotal: deng_exhibit_total,
      commentTotal: deng_comment_total
    }
  });
});

module.exports = { deng_home };
