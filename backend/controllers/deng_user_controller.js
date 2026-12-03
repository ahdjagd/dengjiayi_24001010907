/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_user_controller.js —— 我的收藏与浏览足迹（均需登录） */

const deng_favorite_model = require("../models/deng_favorite_model");
const deng_history_model = require("../models/deng_history_model");
const deng_exhibit_model = require("../models/deng_exhibit_model");
const { deng_ok, deng_fail, deng_page, deng_page_data, deng_wrap } = require("../utils/deng_helper");

/* GET /api/favorites */
const deng_favorite_list = deng_wrap(async function (deng_req, deng_res) {
  const deng_info = deng_page(deng_req.query);
  const deng_result = await deng_favorite_model.deng_list(deng_req.deng_user.id, deng_info.pageSize, deng_info.offset);
  deng_ok(deng_res, "获取收藏列表成功", deng_page_data(deng_result.deng_total, deng_info, deng_result.deng_list));
});

/* POST /api/favorites { exhibitId } */
const deng_favorite_add = deng_wrap(async function (deng_req, deng_res) {
  const deng_exhibit_id = parseInt((deng_req.body || {}).exhibitId, 10);
  if (!deng_exhibit_id) {
    return deng_fail(deng_res, "展品编号不合法", 400);
  }
  const deng_exhibit = await deng_exhibit_model.deng_find_by_id(deng_exhibit_id);
  if (!deng_exhibit) {
    return deng_fail(deng_res, "展品不存在", 404, 404);
  }
  const deng_added = await deng_favorite_model.deng_add(deng_req.deng_user.id, deng_exhibit_id);
  deng_ok(deng_res, deng_added ? "收藏成功" : "已收藏过该展品", {
    exhibitId: deng_exhibit_id,
    favorited: true
  });
});

/* DELETE /api/favorites/:exhibitId */
const deng_favorite_remove = deng_wrap(async function (deng_req, deng_res) {
  const deng_exhibit_id = parseInt(deng_req.params.exhibitId, 10);
  if (!deng_exhibit_id) {
    return deng_fail(deng_res, "展品编号不合法", 400);
  }
  const deng_removed = await deng_favorite_model.deng_remove(deng_req.deng_user.id, deng_exhibit_id);
  if (!deng_removed) {
    return deng_fail(deng_res, "尚未收藏该展品", 404, 404);
  }
  deng_ok(deng_res, "已取消收藏", { exhibitId: deng_exhibit_id, favorited: false });
});

/* GET /api/history */
const deng_history_list = deng_wrap(async function (deng_req, deng_res) {
  const deng_info = deng_page(deng_req.query);
  const deng_result = await deng_history_model.deng_list(deng_req.deng_user.id, deng_info.pageSize, deng_info.offset);
  deng_ok(deng_res, "获取浏览足迹成功", deng_page_data(deng_result.deng_total, deng_info, deng_result.deng_list));
});

/* POST /api/history { exhibitId } */
const deng_history_add = deng_wrap(async function (deng_req, deng_res) {
  const deng_exhibit_id = parseInt((deng_req.body || {}).exhibitId, 10);
  if (!deng_exhibit_id) {
    return deng_fail(deng_res, "展品编号不合法", 400);
  }
  const deng_exhibit = await deng_exhibit_model.deng_find_by_id(deng_exhibit_id);
  if (!deng_exhibit) {
    return deng_fail(deng_res, "展品不存在", 404, 404);
  }
  await deng_history_model.deng_upsert(deng_req.deng_user.id, deng_exhibit_id);
  deng_ok(deng_res, "已记录浏览足迹", { exhibitId: deng_exhibit_id });
});

/* DELETE /api/history/:exhibitId */
const deng_history_remove = deng_wrap(async function (deng_req, deng_res) {
  const deng_exhibit_id = parseInt(deng_req.params.exhibitId, 10);
  if (!deng_exhibit_id) {
    return deng_fail(deng_res, "展品编号不合法", 400);
  }
  const deng_removed = await deng_history_model.deng_remove(deng_req.deng_user.id, deng_exhibit_id);
  if (!deng_removed) {
    return deng_fail(deng_res, "足迹中不存在该展品", 404, 404);
  }
  deng_ok(deng_res, "已删除该条足迹", { exhibitId: deng_exhibit_id });
});

/* DELETE /api/history —— 清空全部足迹 */
const deng_history_clear = deng_wrap(async function (deng_req, deng_res) {
  const deng_removed = await deng_history_model.deng_clear(deng_req.deng_user.id);
  deng_ok(deng_res, "已清空浏览足迹", { removed: deng_removed });
});

module.exports = {
  deng_favorite_list,
  deng_favorite_add,
  deng_favorite_remove,
  deng_history_list,
  deng_history_add,
  deng_history_remove,
  deng_history_clear
};
