/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_ai_controller.js —— 硅基流动 LLM 荐书代理（限流 + 60 秒缓存 + 超时降级） */

const deng_exhibit_model = require("../models/deng_exhibit_model");
const deng_exhibition_model = require("../models/deng_exhibition_model");
const { deng_ok, deng_fail, deng_wrap } = require("../utils/deng_helper");

const DENG_RATE_LIMIT = 10;
const DENG_RATE_WINDOW = 10 * 60 * 1000;
const DENG_CACHE_TTL = 60 * 1000;

const deng_rate_map = new Map();
const deng_cache_map = new Map();

/* 每个用户 10 分钟内最多 10 次 */
function deng_rate_exceeded(deng_key) {
  const deng_now = Date.now();
  const deng_times = (deng_rate_map.get(deng_key) || []).filter(function (deng_t) {
    return deng_now - deng_t < DENG_RATE_WINDOW;
  });
  if (deng_times.length >= DENG_RATE_LIMIT) {
    deng_rate_map.set(deng_key, deng_times);
    return true;
  }
  deng_times.push(deng_now);
  deng_rate_map.set(deng_key, deng_times);
  return false;
}

/* 组织馆藏上下文，让模型基于真实数据推荐 */
async function deng_build_context() {
  const deng_featured = await deng_exhibit_model.deng_featured(8);
  const deng_ongoing = await deng_exhibition_model.deng_ongoing(5);
  const deng_books = deng_featured.map(function (deng_item) {
    return "《" + deng_item.deng_title + "》" + deng_item.deng_author + "（" + deng_item.deng_category + "）";
  });
  const deng_shows = deng_ongoing.map(function (deng_item) {
    return deng_item.deng_title + "（" + deng_item.deng_city + "，" + deng_item.deng_start_date + " 至 " + deng_item.deng_end_date + "）";
  });
  return "当前精选展品：" + deng_books.join("；") + "。正在展出的展览：" + deng_shows.join("；") + "。";
}

/* POST /api/ai/recommend { message } —— 需要登录 */
const deng_recommend = deng_wrap(async function (deng_req, deng_res) {
  const deng_message = String((deng_req.body || {}).message || "").trim();
  if (!deng_message) {
    return deng_fail(deng_res, "请输入你想咨询的内容", 400);
  }
  if (deng_message.length > 200) {
    return deng_fail(deng_res, "提问内容请控制在 200 字以内", 400);
  }

  const deng_rate_key = String(deng_req.deng_user.id);
  if (deng_rate_exceeded(deng_rate_key)) {
    return deng_fail(deng_res, "提问过于频繁，请 10 分钟后再试", 429, 429);
  }

  const deng_cache_key = deng_message;
  const deng_cached = deng_cache_map.get(deng_cache_key);
  if (deng_cached && Date.now() - deng_cached.time < DENG_CACHE_TTL) {
    return deng_ok(deng_res, "获取荐书建议成功（缓存）", {
      answer: deng_cached.answer,
      model: deng_cached.model,
      cached: true
    });
  }

  const deng_api_key = process.env.SILICONFLOW_API_KEY;
  if (!deng_api_key) {
    return deng_fail(deng_res, "AI 服务未配置，请联系管理员", 5001, 503);
  }

  const deng_context = await deng_build_context();
  const deng_model = process.env.SILICONFLOW_MODEL || "deepseek-ai/DeepSeek-V4-Flash";
  const deng_base = process.env.SILICONFLOW_BASE_URL || "https://api.siliconflow.cn/v1";

  const deng_abort = new AbortController();
  const deng_timer = setTimeout(function () {
    deng_abort.abort();
  }, 20000);

  try {
    const deng_ai_res = await fetch(deng_base + "/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + deng_api_key
      },
      body: JSON.stringify({
        model: deng_model,
        temperature: 0.7,
        max_tokens: 500,
        messages: [
          {
            role: "system",
            content:
              "你是「书境 BOOKSCAPE」图书展览平台的荐书助手。请用简洁友好的中文回答，" +
              "推荐 2-3 本书并说明理由，可结合展览信息，总字数不超过 220 字。" + deng_context
          },
          { role: "user", content: deng_message }
        ]
      }),
      signal: deng_abort.signal
    });

    if (!deng_ai_res.ok) {
      const deng_text = await deng_ai_res.text();
      console.error("[ai] 上游返回 " + deng_ai_res.status + "：" + deng_text.slice(0, 200));
      return deng_fail(deng_res, "AI 服务暂时不可用，请稍后再试", 5002, 502);
    }

    const deng_json = await deng_ai_res.json();
    const deng_answer =
      deng_json.choices && deng_json.choices[0] && deng_json.choices[0].message
        ?String(deng_json.choices[0].message.content || "").trim()
        : "";

    if (!deng_answer) {
      return deng_fail(deng_res, "AI 未返回有效内容，请稍后再试", 5002, 502);
    }

    deng_cache_map.set(deng_cache_key, { time: Date.now(), answer: deng_answer, model: deng_model });
    deng_ok(deng_res, "获取荐书建议成功", { answer: deng_answer, model: deng_model, cached: false });
  } catch (deng_err) {
    console.error("[ai] 请求失败：", deng_err.name === "AbortError" ? "超时 20s" : deng_err.message);
    deng_fail(deng_res, "AI 服务响应超时，请稍后再试", 5002, 502);
  } finally {
    clearTimeout(deng_timer);
  }
});

module.exports = { deng_recommend };
