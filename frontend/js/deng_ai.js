/*
姓名：邓嘉毅 | 学号：24001010907 |
时间：2026-12-03 | 大模型：DeepSeek-V4.1-Flash
*/
/* deng_ai.js —— AI 荐书对话：发送提问、打字提示、失败降级与本地书单兜底 */

(function () {
  const deng_list = document.getElementById("deng_chat_list");
  const deng_input = document.getElementById("deng_chat_input");
  const deng_send = document.getElementById("deng_chat_send");
  const deng_quick = document.getElementById("deng_quick");
  const deng_inputbar = document.getElementById("deng_inputbar");
  let deng_busy = false;

  function deng_scroll_bottom() {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }

  function deng_append(deng_role, deng_text) {
    const deng_bubble = document.createElement("div");
    deng_bubble.className = "deng_bubble " + (deng_role === "me" ? "deng_bubble--me" : "deng_bubble--ai") +
      (deng_role === "error" ? " deng_bubble--error" : "");
    deng_bubble.textContent = deng_text;
    deng_list.appendChild(deng_bubble);
    deng_scroll_bottom();
    return deng_bubble;
  }

  function deng_append_typing() {
    const deng_bubble = document.createElement("div");
    deng_bubble.className = "deng_bubble deng_bubble--ai";
    deng_bubble.id = "deng_typing";
    deng_bubble.innerHTML = '<span class="deng_typing"><i></i><i></i><i></i></span>';
    deng_list.appendChild(deng_bubble);
    deng_scroll_bottom();
    return deng_bubble;
  }

  /* AI 不可用时的本地降级：推荐精选展品 */
  async function deng_fallback() {
    const deng_res = await deng_request("/exhibits?featured=1&pageSize=3");
    if (deng_res.code === 0 && deng_res.data && deng_res.data.list.length) {
      const deng_names = deng_res.data.list.map(function (deng_item) {
        return "《" + deng_item.deng_title + "》" + deng_item.deng_author;
      });
      deng_append("ai", "AI 服务暂时繁忙，先为你推荐本期的精选展品：\n" + deng_names.join("\n") +
        "\n你可以在「展品」页找到它们的展位信息。");
    }
  }

  async function deng_ask(deng_question) {
    const deng_message = String(deng_question || "").trim();
    if (!deng_message) {
      deng_toast("先说一句你想读什么吧", "error");
      return;
    }
    if (deng_message.length > 200) {
      deng_toast("提问请控制在 200 字以内", "error");
      return;
    }
    if (!deng_get_token()) {
      deng_toast("登录后才能使用 AI 荐书", "error");
      setTimeout(deng_go_login, 700);
      return;
    }
    if (deng_busy) {
      return;
    }

    deng_busy = true;
    deng_send.disabled = true;
    deng_input.value = "";
    deng_append("me", deng_message);
    const deng_typing = deng_append_typing();

    const deng_res = await deng_request("/ai/recommend", {
      method: "POST",
      body: JSON.stringify({ message: deng_message }),
      noAuthRedirect: true
    });

    deng_typing.remove();
    if (deng_res.code === 0 && deng_res.data && deng_res.data.answer) {
      deng_append("ai", deng_res.data.answer);
    } else {
      deng_append("error", "AI 荐书暂时不可用：" + (deng_res.msg || "请稍后再试"));
      await deng_fallback();
    }

    deng_busy = false;
    deng_send.disabled = false;
    deng_input.focus();
  }

  function deng_bind() {
    deng_send.addEventListener("click", function () {
      deng_ask(deng_input.value);
    });

    deng_input.addEventListener("keydown", function (deng_event) {
      if (deng_event.key === "Enter") {
        deng_event.preventDefault();
        deng_ask(deng_input.value);
      }
    });

    deng_quick.addEventListener("click", function (deng_event) {
      const deng_btn = deng_event.target.closest("button[data-q]");
      if (deng_btn) {
        deng_ask(deng_btn.getAttribute("data-q"));
      }
    });
  }

  if (!deng_get_token()) {
    deng_inputbar.classList.add("deng_hidden");
    deng_list.innerHTML =
      '<div class="deng_empty"><div class="deng_empty__mark">荐</div>' +
      '<div class="deng_empty__text">登录后即可与 AI 荐书助手对话</div>' +
      '<div style="margin-top:14px;"><a class="deng_btn deng_btn--red" href="deng_login.html?redirect=' +
      encodeURIComponent("deng_ai.html") + '">去登录</a></div></div>';
    return;
  }

  deng_bind();
})();
