/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_admin.js —— 后台数据看板：概览卡片、ECharts 图表与浏览量排行 */

(function () {
  const deng_main = document.getElementById("deng_admin_main");
  if (!deng_admin_guard(deng_main)) {
    return;
  }

  const DENG_COLORS = ["#b03a2e", "#b28a4c", "#3a7a5c", "#8c7b5f", "#c96a4a", "#6b6459", "#a8763e"];

  function deng_overview_card(deng_num, deng_label, deng_red) {
    return (
      '<div class="deng_overview__card">' +
      '<div class="deng_overview__num' + (deng_red ? " is_red" : "") + '">' + deng_num + "</div>" +
      '<div class="deng_overview__label">' + deng_label + "</div></div>"
    );
  }

  function deng_base_text() {
    return { fontSize: 10, color: "#7b7264" };
  }

  function deng_render_overview(deng_overview) {
    document.getElementById("deng_overview").innerHTML =
      deng_overview_card(deng_overview.userCount, "用户") +
      deng_overview_card(deng_overview.exhibitionCount, "展览") +
      deng_overview_card(deng_overview.ongoingCount, "进行中", true) +
      deng_overview_card(deng_overview.exhibitCount, "展品") +
      deng_overview_card(deng_overview.commentCount, "书评") +
      deng_overview_card(deng_overview.pendingCount, "待审核", true);
  }

  function deng_render_charts(deng_data) {
    if (typeof echarts === "undefined") {
      return;
    }

    const deng_pie = echarts.init(document.getElementById("deng_chart_pie"));
    deng_pie.setOption({
      color: DENG_COLORS,
      tooltip: { trigger: "item", formatter: "{b}：{c} 场（{d}%）" },
      legend: { bottom: 0, itemWidth: 8, itemHeight: 8, textStyle: deng_base_text() },
      series: [{
        type: "pie",
        radius: ["42%", "66%"],
        center: ["50%", "44%"],
        avoidLabelOverlap: true,
        itemStyle: { borderColor: "#fffcf5", borderWidth: 2 },
        label: { show: false },
        data: deng_data.exhibitionCategories.map(function (deng_item) {
          return { name: deng_item.deng_name, value: deng_item.deng_value };
        })
      }]
    });

    const deng_trend = echarts.init(document.getElementById("deng_chart_trend"));
    deng_trend.setOption({
      color: ["#b03a2e"],
      tooltip: { trigger: "axis" },
      grid: { left: 34, right: 14, top: 18, bottom: 26 },
      xAxis: {
        type: "category",
        boundaryGap: false,
        axisLine: { lineStyle: { color: "rgba(36,31,26,.2)" } },
        axisLabel: deng_base_text(),
        data: deng_data.historyTrend.map(function (deng_item) {
          return deng_item.deng_date.slice(5);
        })
      },
      yAxis: {
        type: "value",
        minInterval: 1,
        splitLine: { lineStyle: { color: "rgba(36,31,26,.06)" } },
        axisLabel: deng_base_text()
      },
      series: [{
        type: "line",
        smooth: true,
        symbolSize: 5,
        areaStyle: { color: "rgba(176,58,46,.12)" },
        data: deng_data.historyTrend.map(function (deng_item) {
          return deng_item.deng_count;
        })
      }]
    });

    const deng_bar = echarts.init(document.getElementById("deng_chart_bar"));
    deng_bar.setOption({
      color: ["#b28a4c"],
      tooltip: { trigger: "axis" },
      grid: { left: 34, right: 14, top: 18, bottom: 30 },
      xAxis: {
        type: "category",
        axisLine: { lineStyle: { color: "rgba(36,31,26,.2)" } },
        axisLabel: Object.assign(deng_base_text(), { interval: 0, rotate: deng_data.exhibitCategories.length > 5 ? 30 : 0 }),
        data: deng_data.exhibitCategories.map(function (deng_item) {
          return deng_item.deng_name;
        })
      },
      yAxis: {
        type: "value",
        minInterval: 1,
        splitLine: { lineStyle: { color: "rgba(36,31,26,.06)" } },
        axisLabel: deng_base_text()
      },
      series: [{
        type: "bar",
        barWidth: 18,
        itemStyle: { borderRadius: [5, 5, 0, 0] },
        data: deng_data.exhibitCategories.map(function (deng_item) {
          return deng_item.deng_value;
        })
      }]
    });

    window.addEventListener("resize", function () {
      deng_pie.resize();
      deng_trend.resize();
      deng_bar.resize();
    });
  }

  function deng_render_top(deng_list) {
    document.getElementById("deng_toplist").innerHTML = deng_list
      .map(function (deng_item, deng_i) {
        return (
          '<div class="deng_toplist__item">' +
          '<span class="deng_toplist__rank">' + (deng_i + 1) + "</span>" +
          '<span class="deng_toplist__name deng_clamp1">' + deng_esc(deng_item.deng_name) + "</span>" +
          '<span class="deng_toplist__value">' + deng_item.deng_value + " 次</span></div>"
        );
      })
      .join("");
  }

  async function deng_load() {
    const deng_res = await deng_request("/admin/stats");
    if (deng_res.code !== 0 || !deng_res.data) {
      deng_toast(deng_res.msg || "看板数据加载失败", "error");
      deng_main.innerHTML = deng_empty(deng_res.msg || "看板数据加载失败");
      return;
    }
    deng_render_overview(deng_res.data.overview);
    deng_render_charts(deng_res.data);
    deng_render_top(deng_res.data.topExhibitions || []);
  }

  deng_load();
})();
