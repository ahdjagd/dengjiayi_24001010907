/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_book_controller.js —— 图书列表控制器 */

const { deng_find_book_list, deng_find_book_by_id } = require("../models/deng_book_model");

/* GET /api/books 图书列表 */
async function deng_list(deng_req, deng_res, deng_next) {
  try {
    const deng_result = await deng_find_book_list(deng_req.query);
    console.log("[book] 查询图书列表成功，总数：" + deng_result.deng_total);
    deng_res.json({
      code: 0,
      msg: "获取图书列表成功",
      data: {
        api: "/api/books",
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

/* GET /api/books/:deng_id 图书详情 */
async function deng_detail(deng_req, deng_res, deng_next) {
  try {
    const deng_book = await deng_find_book_by_id(deng_req.params.deng_id);
    if (!deng_book) {
      return deng_res.status(404).json({ code: 1, msg: "未找到编号为 " + deng_req.params.deng_id + " 的图书", data: null });
    }
    deng_res.json({ code: 0, msg: "获取图书详情成功", data: { api: "/api/books/" + deng_book.deng_id, book: deng_book } });
  } catch (deng_err) {
    deng_next(deng_err);
  }
}

module.exports = { deng_list, deng_detail };
