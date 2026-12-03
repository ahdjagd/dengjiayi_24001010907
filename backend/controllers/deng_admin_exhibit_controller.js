/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_admin_exhibit_controller.js —— 后台展品增删改查 */

const deng_exhibit_model = require("../models/deng_exhibit_model");
const deng_exhibition_model = require("../models/deng_exhibition_model");
const { deng_ok, deng_fail, deng_page, deng_page_data, deng_wrap } = require("../utils/deng_helper");

function deng_normalize(deng_body) {
  const deng_data = {
    exhibitionId: parseInt(deng_body.exhibitionId, 10) || 0,
    title: String(deng_body.title || "").trim(),
    author: String(deng_body.author || "").trim(),
    publisher: String(deng_body.publisher || "").trim(),
    publishYear: parseInt(deng_body.publishYear, 10) || 0,
    category: String(deng_body.category || "").trim(),
    isbn: String(deng_body.isbn || "").trim(),
    cover: String(deng_body.cover || "").trim() || "/images/exhibits/deng_exhibit_01.jpg",
    price: Number(deng_body.price) || 0,
    booth: String(deng_body.booth || "").trim(),
    summary: String(deng_body.summary || "").trim(),
    detail: String(deng_body.detail || "").trim(),
    isFeatured: Number(deng_body.isFeatured) === 1 ? 1 : 0
  };

  if (!deng_data.exhibitionId || !deng_data.title || !deng_data.author || !deng_data.publisher ||
      !deng_data.publishYear || !deng_data.category || !deng_data.isbn || !deng_data.booth ||
      !deng_data.summary || !deng_data.detail) {
    return { deng_error: "所属展览、书名、作者、出版社、出版年份、分类、ISBN、展位、简介与详情均为必填" };
  }
  if (deng_data.publishYear < 1000 || deng_data.publishYear > 2100) {
    return { deng_error: "出版年份需在 1000-2100 之间" };
  }
  if (deng_data.price < 0) {
    return { deng_error: "定价不能为负数" };
  }
  return { deng_data: deng_data };
}

/* GET /api/admin/exhibits */
const deng_list = deng_wrap(async function (deng_req, deng_res) {
  const deng_info = deng_page(deng_req.query);
  const deng_result = await deng_exhibit_model.deng_admin_list({
    exhibitionId: deng_req.query.exhibitionId ? parseInt(deng_req.query.exhibitionId, 10) : null,
    category: deng_req.query.category,
    keyword: String(deng_req.query.keyword || "").trim(),
    pageSize: deng_info.pageSize,
    offset: deng_info.offset
  });
  deng_ok(deng_res, "获取展品管理列表成功", deng_page_data(deng_result.deng_total, deng_info, deng_result.deng_list));
});

/* POST /api/admin/exhibits */
const deng_create = deng_wrap(async function (deng_req, deng_res) {
  const deng_norm = deng_normalize(deng_req.body || {});
  if (deng_norm.deng_error) {
    return deng_fail(deng_res, deng_norm.deng_error, 400);
  }
  const deng_exhibition = await deng_exhibition_model.deng_find_by_id(deng_norm.deng_data.exhibitionId);
  if (!deng_exhibition) {
    return deng_fail(deng_res, "所属展览不存在", 400);
  }
  const deng_dup = await deng_exhibit_model.deng_find_by_isbn(deng_norm.deng_data.isbn);
  if (deng_dup) {
    return deng_fail(deng_res, "该 ISBN 已存在", 409);
  }
  const deng_exhibit = await deng_exhibit_model.deng_create(deng_norm.deng_data);
  deng_ok(deng_res, "新增展品成功", { exhibit: deng_exhibit });
});

/* PUT /api/admin/exhibits/:id */
const deng_update = deng_wrap(async function (deng_req, deng_res) {
  const deng_id = parseInt(deng_req.params.id, 10);
  const deng_exists = await deng_exhibit_model.deng_find_by_id(deng_id);
  if (!deng_exists) {
    return deng_fail(deng_res, "展品不存在", 404, 404);
  }
  const deng_norm = deng_normalize(deng_req.body || {});
  if (deng_norm.deng_error) {
    return deng_fail(deng_res, deng_norm.deng_error, 400);
  }
  const deng_exhibition = await deng_exhibition_model.deng_find_by_id(deng_norm.deng_data.exhibitionId);
  if (!deng_exhibition) {
    return deng_fail(deng_res, "所属展览不存在", 400);
  }
  const deng_dup = await deng_exhibit_model.deng_find_by_isbn(deng_norm.deng_data.isbn);
  if (deng_dup && deng_dup.deng_id !== deng_id) {
    return deng_fail(deng_res, "该 ISBN 已被其他展品使用", 409);
  }
  const deng_exhibit = await deng_exhibit_model.deng_update(deng_id, deng_norm.deng_data);
  deng_ok(deng_res, "修改展品成功", { exhibit: deng_exhibit });
});

/* DELETE /api/admin/exhibits/:id */
const deng_remove = deng_wrap(async function (deng_req, deng_res) {
  const deng_id = parseInt(deng_req.params.id, 10);
  const deng_removed = await deng_exhibit_model.deng_remove(deng_id);
  if (!deng_removed) {
    return deng_fail(deng_res, "展品不存在", 404, 404);
  }
  deng_ok(deng_res, "删除展品成功", { id: deng_id });
});

module.exports = { deng_list, deng_create, deng_update, deng_remove };
