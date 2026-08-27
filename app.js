const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector("#menu-chinh");

menuButton?.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
  menu?.classList.toggle("is-open", !expanded);
});

menu?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuButton?.setAttribute("aria-expanded", "false");
    menu.classList.remove("is-open");
  }
});

async function readJson(path) {
  const response = await fetch(path, { cache: "no-store" });
  if (!response.ok) throw new Error(`Không tải được ${path}`);
  return response.json();
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;",
  })[character]);
}

function list(items) {
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function renderTopics(topics, focus = "all") {
  const target = document.querySelector("#topic-grid");
  const published = topics.filter((topic) => topic.status === "PUBLISHED" && (focus === "all" || topic.learningFocus === focus));
  document.querySelector("#topic-count").textContent = `${published.length} chủ đề`;
  target.innerHTML = published.map((topic, index) => `
    <article class="topic-card">
      <div class="topic-meta"><span>${String(index + 1).padStart(2, "0")}</span><small>${topic.id}</small></div>
      <p class="topic-focus">${escapeHtml(topic.learningFocus)}</p>
      <h3>${escapeHtml(topic.title)}</h3>
      <p>${escapeHtml(topic.question || topic.product)}</p>
      <p class="topic-output"><b>Sản phẩm:</b> ${escapeHtml(topic.product)}</p>
      <details><summary>Xem yêu cầu khoa học</summary><div class="topic-detail"><h4>Phạm vi</h4><p>${escapeHtml(topic.scope)}</p><h4>Phương pháp</h4><p>${escapeHtml(topic.method)}</p><h4>Minh chứng bắt buộc</h4>${list(topic.evidence)}<h4>Quy tắc dữ liệu/an toàn</h4>${list(topic.dataRules)}<p><b>Rubric trọng tâm:</b> ${topic.rubricFocus.map(escapeHtml).join(", ")}</p></div></details>
    </article>`).join("");
}

function renderResources(resources) {
  const target = document.querySelector("#resource-list");
  const published = resources.filter((resource) => resource.status === "PUBLISHED");
  target.innerHTML = published.map((resource) => `
    <a class="resource-card" href="./${resource.path}">
      <span><small>${resource.type}</small><strong>${resource.title}</strong></span>
      <span aria-hidden="true">Mở →</span>
    </a>`).join("");
}

Promise.all([
  readJson("./data/project-topics-da1.json"),
  readJson("./data/resources.json"),
]).then(([topics, resources]) => {
  renderTopics(topics);
  renderResources(resources);
  const filter = document.querySelector("#topic-filter");
  [...new Set(topics.filter((topic) => topic.status === "PUBLISHED").map((topic) => topic.learningFocus))].sort().forEach((focus) => {
    const option = document.createElement("option");
    option.value = focus;
    option.textContent = focus;
    filter.append(option);
  });
  filter.addEventListener("change", () => renderTopics(topics, filter.value));
}).catch(() => {
  document.querySelector("#topic-grid").innerHTML = "<p class='error'>Không tải được chủ đề. Hãy thử tải lại trang.</p>";
  document.querySelector("#resource-list").innerHTML = "<p class='error'>Không tải được học liệu. Hãy thử tải lại trang.</p>";
});
