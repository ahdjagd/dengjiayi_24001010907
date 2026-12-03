/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_news_controller.js —— 科技新闻控制器 */

const { deng_find_news_list, deng_find_news_by_id } = require("../models/deng_news_model");

/* GET /api/news 新闻列表 */
async function deng_list(deng_req, deng_res, deng_next) {
  try {
    const deng_result = await deng_find_news_list(deng_req.query);
    console.log("[news] 查询列表成功，总数：" + deng_result.deng_total);
    deng_res.json({
      code: 0,
      msg: "获取科技新闻列表成功",
      data: {
        api: "/api/news",
        total: deng_result.deng_total,
        page: deng_result.deng_page,
        pageSize: deng_result.deng_page_size,
        list: deng_result.deng_list
      }
    });
  } catch (deng_err) {
    deng_next(deng_err);
  }
}

/* GET /api/news/:deng_id 新闻详情 */
async function deng_detail(deng_req, deng_res, deng_next) {
  try {
    const deng_news = await deng_find_news_by_id(deng_req.params.deng_id);
    if (!deng_news) {
      return deng_res.status(404).json({ code: 1, msg: "未找到编号为 " + deng_req.params.deng_id + " 的新闻", data: null });
    }
    deng_res.json({ code: 0, msg: "获取新闻详情成功", data: { api: "/api/news/" + deng_news.deng_id, news: deng_news } });
  } catch (deng_err) {
    deng_next(deng_err);
  }
}

module.exports = { deng_list, deng_detail };
