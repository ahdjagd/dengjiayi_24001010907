/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-11-30 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_news.js —— 科技新闻列表页脚本 */

(function () {
  "use strict";

  const deng_list_box = document.getElementById("deng_news_list");
  const deng_count_box = document.getElementById("deng_news_count");
  const deng_keyword_input = document.getElementById("deng_news_keyword");
  const deng_search_btn = document.getElementById("deng_news_search");
  const deng_api_link = document.getElementById("deng_news_api");
  const deng_api_endpoint = "http://localhost:9907/api/news";

  deng_api_link.textContent = deng_api_endpoint;
  deng_api_link.setAttribute("href", deng_api_endpoint);

  function deng_escape(deng_text) {
    return String(deng_text == null ? "" : deng_text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function deng_show_state(deng_text, deng_is_error) {
    deng_list_box.innerHTML = '<div class="deng_state' + (deng_is_error ? " deng_state--err" : "") + '">' + deng_escape(deng_text) + "</div>";
  }

  function deng_render_list(deng_list) {
    if (!deng_list.length) {
      deng_show_state("没有匹配的新闻，换个关键字试试", false);
      return;
    }

    deng_list_box.innerHTML = deng_list.map(function (deng_item) {
      return (
        '<article class="deng_news_item">' +
          '<div class="deng_news_item__head">' +
            '<span class="deng_chip deng_chip--active">' + deng_escape(deng_item.deng_category) + "</span>" +
            '<h2 class="deng_news_item__title">' + deng_escape(deng_item.deng_title) + "</h2>" +
          "</div>" +
          '<p class="deng_news_item__summary">' + deng_escape(deng_item.deng_summary) + "</p>" +
          '<div class="deng_news_item__meta">' +
            "<span>来源：" + deng_escape(deng_item.deng_source) + "</span>" +
            "<span>作者：" + deng_escape(deng_item.deng_author) + "</span>" +
            "<span>发布时间：" + deng_escape(deng_item.deng_publish_time) + "</span>" +
            "<span>浏览量：" + deng_escape(deng_item.deng_view_count) + "</span>" +
            "<span>编号：" + deng_escape(deng_item.deng_id) + "</span>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  async function deng_load_news() {
    const deng_keyword = deng_keyword_input.value.trim();
    const deng_url = "/news?page=1&pageSize=20" + (deng_keyword ? "&keyword=" + encodeURIComponent(deng_keyword) : "");

    deng_count_box.textContent = "加载中…";
    deng_show_state("正在从接口 " + deng_api_endpoint + " 获取数据…", false);
    deng_search_btn.disabled = true;

    try {
      const deng_json = await deng_request(deng_url);
      if (deng_json.code !== 0) {
        console.error("[news] 接口返回失败：" + deng_json.msg, deng_json.data);
        deng_count_box.textContent = "加载失败";
        deng_show_state("接口返回失败：" + deng_json.msg, true);
        return;
      }

      const deng_data = deng_json.data;
      console.log("[news] 接口地址：" + deng_api_endpoint);
      console.log("[news] 数据总数：" + deng_data.total, deng_data.list);

      deng_count_box.textContent = "共 " + deng_data.total + " 条，当前显示 " + deng_data.list.length + " 条";
      deng_render_list(deng_data.list);
    } catch (deng_err) {
      console.error("[news] 请求异常：" + deng_err.message);
      deng_count_box.textContent = "加载失败";
      deng_show_state("请求后台接口失败，请先运行 启动后台.bat：" + deng_err.message, true);
    } finally {
      deng_search_btn.disabled = false;
    }
  }

  deng_search_btn.addEventListener("click", deng_load_news);
  deng_keyword_input.addEventListener("keydown", function (deng_event) {
    if (deng_event.key === "Enter") {
      deng_load_news();
    }
  });

  deng_load_news();
  console.log("[news] 科技新闻页面已加载，接口：" + deng_api_endpoint);
})();
