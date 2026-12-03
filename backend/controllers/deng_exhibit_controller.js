/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_exhibit_controller.js —— 展品列表、详情、评论读取与全局搜索 */

const deng_exhibit_model = require("../models/deng_exhibit_model");
const deng_exhibition_model = require("../models/deng_exhibition_model");
const deng_comment_model = require("../models/deng_comment_model");
const deng_favorite_model = require("../models/deng_favorite_model");
const { deng_ok, deng_fail, deng_page, deng_page_data, deng_wrap } = require("../utils/deng_helper");

/* GET /api/exhibits?category=&keyword=&exhibitionId=&featured=&page=&pageSize= */
const deng_list = deng_wrap(async function (deng_req, deng_res) {
  const deng_info = deng_page(deng_req.query);
  const deng_result = await deng_exhibit_model.deng_list({
    category: deng_req.query.category,
    keyword: String(deng_req.query.keyword || "").trim(),
    exhibitionId: deng_req.query.exhibitionId ? parseInt(deng_req.query.exhibitionId, 10) : null,
    featured: deng_req.query.featured,
    pageSize: deng_info.pageSize,
    offset: deng_info.offset
  });
  const deng_categories = await deng_exhibit_model.deng_categories();

  deng_ok(deng_res, "获取展品列表成功", deng_page_data(deng_result.deng_total, deng_info, deng_result.deng_list, {
    categories: deng_categories
  }));
});

/* GET /api/exhibits/:id —— 详情 + 评论摘要 + 相关推荐 */
const deng_detail = deng_wrap(async function (deng_req, deng_res) {
  const deng_id = parseInt(deng_req.params.id, 10);
  if (!deng_id) {
    return deng_fail(deng_res, "展品编号不合法", 400);
  }
  const deng_exhibit = await deng_exhibit_model.deng_find_by_id(deng_id);
  if (!deng_exhibit) {
    return deng_fail(deng_res, "未找到编号为 " + deng_id + " 的展品", 404, 404);
  }
  const deng_comments = await deng_comment_model.deng_list_by_exhibit(deng_id, 10, 0);
  const deng_related = await deng_exhibit_model.deng_related(deng_id, deng_exhibit.deng_category, 4);
  let deng_favorited = false;
  if (deng_req.deng_user) {
    deng_favorited = await deng_favorite_model.deng_exists(deng_req.deng_user.id, deng_id);
  }
  await deng_exhibit_model.deng_increase_view(deng_id);

  deng_ok(deng_res, "获取展品详情成功", {
    exhibit: deng_exhibit,
    favorited: deng_favorited,
    commentSummary: {
      total: deng_comments.deng_total,
      avgRating: deng_comments.deng_avg_rating
    },
    comments: deng_comments.deng_list,
    related: deng_related
  });
});

/* GET /api/exhibits/:id/comments?page=&pageSize= */
const deng_comments = deng_wrap(async function (deng_req, deng_res) {
  const deng_id = parseInt(deng_req.params.id, 10);
  if (!deng_id) {
    return deng_fail(deng_res, "展品编号不合法", 400);
  }
  const deng_exhibit = await deng_exhibit_model.deng_find_by_id(deng_id);
  if (!deng_exhibit) {
    return deng_fail(deng_res, "未找到编号为 " + deng_id + " 的展品", 404, 404);
  }
  const deng_info = deng_page(deng_req.query);
  const deng_result = await deng_comment_model.deng_list_by_exhibit(deng_id, deng_info.pageSize, deng_info.offset);

  deng_ok(deng_res, "获取评论列表成功", deng_page_data(deng_result.deng_total, deng_info, deng_result.deng_list, {
    avgRating: deng_result.deng_avg_rating
  }));
});

/* GET /api/search?keyword= —— 同时搜索展览与展品 */
const deng_search = deng_wrap(async function (deng_req, deng_res) {
  const deng_keyword = String(deng_req.query.keyword || "").trim();
  if (!deng_keyword) {
    return deng_fail(deng_res, "请输入搜索关键词", 400);
  }
  const deng_exhibitions = await deng_exhibition_model.deng_list({
    keyword: deng_keyword,
    pageSize: 5,
    offset: 0
  });
  const deng_exhibits = await deng_exhibit_model.deng_list({
    keyword: deng_keyword,
    pageSize: 10,
    offset: 0
  });

  deng_ok(deng_res, "搜索成功", {
    keyword: deng_keyword,
    exhibitionTotal: deng_exhibitions.deng_total,
    exhibitTotal: deng_exhibits.deng_total,
    exhibitions: deng_exhibitions.deng_list,
    exhibits: deng_exhibits.deng_list
  });
});

module.exports = { deng_list, deng_detail, deng_comments, deng_search };
