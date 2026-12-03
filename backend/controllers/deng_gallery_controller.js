/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_gallery_controller.js —— 图文列表控制器 */

const { deng_find_gallery_list, deng_find_gallery_by_id } = require("../models/deng_gallery_model");

/* GET /api/gallery 图文列表 */
async function deng_list(deng_req, deng_res, deng_next) {
  try {
    const deng_result = await deng_find_gallery_list(deng_req.query);
    console.log("[gallery] 查询列表成功，总数：" + deng_result.deng_total);
    deng_res.json({
      code: 0,
      msg: "获取图文列表成功",
      data: {
        api: "/api/gallery",
        total: deng_result.deng_total,
        page: deng_result.deng_page,
        pageSize: deng_result.deng_page_size,
        categories: deng_result.deng_categories,
        list: deng_result.deng_list
      }
    });
  } catch (deng_err) {
    deng_next(deng_err);
  }
}

/* GET /api/gallery/:deng_id 图文详情 */
async function deng_detail(deng_req, deng_res, deng_next) {
  try {
    const deng_item = await deng_find_gallery_by_id(deng_req.params.deng_id);
    if (!deng_item) {
      return deng_res.status(404).json({ code: 1, msg: "未找到编号为 " + deng_req.params.deng_id + " 的图文", data: null });
    }
    deng_res.json({ code: 0, msg: "获取图文详情成功", data: { api: "/api/gallery/" + deng_item.deng_id, item: deng_item } });
  } catch (deng_err) {
    deng_next(deng_err);
  }
}

module.exports = { deng_list, deng_detail };
