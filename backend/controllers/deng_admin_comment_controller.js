/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_admin_comment_controller.js —— 后台评论审核、查询与删除 */

const deng_comment_model = require("../models/deng_comment_model");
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

module.exports = { deng_list, deng_update, deng_remove };
