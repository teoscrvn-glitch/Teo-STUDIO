const API_BASE = (window.TEOSTUDIO_API_BASE || "").replace(/\/$/, "");
const tabs = [...document.querySelectorAll(".tab")];
tabs.forEach((tab) => tab.addEventListener("click", () => {
  tabs.forEach((item) => item.classList.toggle("active", item === tab));
  ["chat", "image", "code"].forEach((mode) => {
    document.getElementById("panel-" + mode).classList.toggle("hidden", mode !== tab.dataset.mode);
  });
}));

async function postJSON(path, payload) {
  if (!API_BASE) throw new Error("Chưa cấu hình API_BASE. Hãy triển khai Cloudflare Worker.");
  const response = await fetch(API_BASE + path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "API request failed: " + response.status);
  return body;
}

document.getElementById("chat-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  const input = document.getElementById("chat-input");
  const prompt = input.value.trim();
  if (!prompt) return;
  const log = document.getElementById("chat-log");
  const user = document.createElement("p");
  user.textContent = "Bạn: " + prompt;
  log.append(user);
  input.value = "";
  const reply = document.createElement("p");
  reply.textContent = "TeoStudio AI: Đang gửi yêu cầu...";
  log.append(reply);
  try {
    const result = await postJSON("/api/chat", { prompt });
    reply.textContent = "TeoStudio AI: " + (result.reply || "Đã nhận phản hồi.");
  } catch (error) {
    reply.textContent = "TeoStudio AI: " + error.message;
  }
  log.scrollTop = log.scrollHeight;
});

document.getElementById("generate").addEventListener("click", async () => {
  const prompt = document.getElementById("image-prompt").value.trim();
  const resultBox = document.getElementById("image-result");
  if (!prompt) { resultBox.textContent = "Hãy nhập mô tả hình ảnh."; return; }
  resultBox.textContent = "Đang gửi tác vụ tạo ảnh...";
  try {
    const result = await postJSON("/api/images", { prompt, aspect_ratio: document.getElementById("aspect").value });
    if (result.image_url) {
      const image = document.createElement("img");
      image.src = result.image_url;
      image.alt = "Generated image";
      resultBox.replaceChildren(image);
    } else {
      resultBox.textContent = result.message || ("Đã tạo job: " + (result.job_id || "unknown"));
    }
  } catch (error) {
    resultBox.textContent = error.message;
  }
});
