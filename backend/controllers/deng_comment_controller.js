/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_comment_controller.js —— 评论提交与删除 */

const deng_comment_model = require("../models/deng_comment_model");
const deng_exhibit_model = require("../models/deng_exhibit_model");
const { deng_ok, deng_fail, deng_wrap } = require("../utils/deng_helper");

/* POST /api/exhibits/:id/comments { content, rating } */
const deng_create = deng_wrap(async function (deng_req, deng_res) {
  const deng_exhibit_id = parseInt(deng_req.params.id, 10);
  if (!deng_exhibit_id) {
    return deng_fail(deng_res, "展品编号不合法", 400);
  }
  const deng_body = deng_req.body || {};
  const deng_content = String(deng_body.content || "").trim();
  const deng_rating = parseInt(deng_body.rating, 10) || 5;

  if (deng_content.length < 5 || deng_content.length > 300) {
    return deng_fail(deng_res, "评论内容需为 5-300 个字符", 400);
  }
  if (deng_rating < 1 || deng_rating > 5) {
    return deng_fail(deng_res, "评分需为 1-5 的整数", 400);
  }

  const deng_exhibit = await deng_exhibit_model.deng_find_by_id(deng_exhibit_id);
  if (!deng_exhibit) {
    return deng_fail(deng_res, "展品不存在", 404, 404);
  }

  const deng_id = await deng_comment_model.deng_create({
    userId: deng_req.deng_user.id,
    exhibitId: deng_exhibit_id,
    content: deng_content,
    rating: deng_rating
  });
  const deng_comment = await deng_comment_model.deng_find_by_id(deng_id);

  deng_ok(deng_res, "评论已提交，审核通过后展示", { comment: deng_comment });
});

/* DELETE /api/comments/:id —— 本人或管理员可删除 */
const deng_remove = deng_wrap(async function (deng_req, deng_res) {
  const deng_id = parseInt(deng_req.params.id, 10);
  if (!deng_id) {
    return deng_fail(deng_res, "评论编号不合法", 400);
  }
  const deng_comment = await deng_comment_model.deng_find_by_id(deng_id);
  if (!deng_comment) {
    return deng_fail(deng_res, "评论不存在", 404, 404);
  }
  if (deng_comment.deng_user_id !== deng_req.deng_user.id && deng_req.deng_user.role !== "admin") {
    return deng_fail(deng_res, "只能删除自己的评论", 403, 403);
  }
  await deng_comment_model.deng_remove(deng_id);
  deng_ok(deng_res, "评论已删除", { id: deng_id });
});

module.exports = { deng_create, deng_remove };
