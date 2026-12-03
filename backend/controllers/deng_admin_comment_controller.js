/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_admin_comment_controller.js —— 后台评论审核、查询与删除 */

const deng_comment_model = require("../models/deng_comment_model");
const deng_user_model = require("../models/deng_user_model");
const deng_exhibit_model = require("../models/deng_exhibit_model");
const { deng_ok, deng_fail, deng_page, deng_page_data, deng_wrap } = require("../utils/deng_helper");

/* GET /api/admin/comments?status=&keyword=&page=&pageSize= */
const deng_list = deng_wrap(async function (deng_req, deng_res) {
  const deng_info = deng_page(deng_req.query);
  const deng_result = await deng_comment_model.deng_admin_list({
    status: deng_req.query.status,
    keyword: String(deng_req.query.keyword || "").trim(),
    pageSize: deng_info.pageSize,
    offset: deng_info.offset
  });
  deng_ok(deng_res, "获取评论管理列表成功", deng_page_data(deng_result.deng_total, deng_info, deng_result.deng_list));
});

/* POST /api/admin/comments —— 管理员新增评论 */
const deng_create = deng_wrap(async function (deng_req, deng_res) {
  const deng_body = deng_req.body || {};
  const deng_user_id = parseInt(deng_body.userId, 10);
  const deng_exhibit_id = parseInt(deng_body.exhibitId, 10);
  const deng_content = String(deng_body.content || "").trim();
  const deng_rating = parseInt(deng_body.rating, 10) || 5;
  const deng_status = Number(deng_body.status) === 1 ? 1 : 0;

  if (!deng_user_id || !deng_exhibit_id) {
    return deng_fail(deng_res, "请选择评论用户与展品", 400);
  }
  if (deng_content.length < 5 || deng_content.length > 300) {
    return deng_fail(deng_res, "评论内容需为 5-300 个字符", 400);
  }
  if (deng_rating < 1 || deng_rating > 5) {
    return deng_fail(deng_res, "评分需为 1-5 的整数", 400);
  }

  const deng_user = await deng_user_model.deng_find_by_id(deng_user_id);
  if (!deng_user) {
    return deng_fail(deng_res, "评论用户不存在", 400);
  }
  const deng_exhibit = await deng_exhibit_model.deng_find_by_id(deng_exhibit_id);
  if (!deng_exhibit) {
    return deng_fail(deng_res, "评论展品不存在", 400);
  }

  const deng_comment = await deng_comment_model.deng_admin_create({
    userId: deng_user_id,
    exhibitId: deng_exhibit_id,
    content: deng_content,
    rating: deng_rating,
    status: deng_status
  });
  deng_ok(deng_res, "新增评论成功", { comment: deng_comment });
});

/* PUT /api/admin/comments/:id { status: 0|1 } */
const deng_update = deng_wrap(async function (deng_req, deng_res) {
  const deng_id = parseInt(deng_req.params.id, 10);
  const deng_status = Number((deng_req.body || {}).status);
  if (deng_status !== 0 && deng_status !== 1) {
    return deng_fail(deng_res, "审核状态只能为 0（待审）或 1（通过）", 400);
  }
  const deng_exists = await deng_comment_model.deng_find_by_id(deng_id);
  if (!deng_exists) {
    return deng_fail(deng_res, "评论不存在", 404, 404);
  }
  const deng_comment = await deng_comment_model.deng_update_status(deng_id, deng_status);
  deng_ok(deng_res, deng_status === 1 ? "评论已通过审核" : "评论已设为待审", { comment: deng_comment });
});

/* DELETE /api/admin/comments/:id */
const deng_remove = deng_wrap(async function (deng_req, deng_res) {
  const deng_id = parseInt(deng_req.params.id, 10);
  const deng_removed = await deng_comment_model.deng_remove(deng_id);
  if (!deng_removed) {
    return deng_fail(deng_res, "评论不存在", 404, 404);
  }
  deng_ok(deng_res, "评论已删除", { id: deng_id });
});

module.exports = { deng_list, deng_create, deng_update, deng_remove };
