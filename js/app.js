/**
 * AI辅助老年人运动教育科研管理系统
 * 数据保存在浏览器 localStorage 中，刷新页面后仍然存在。
 * 用浏览器直接打开 index.html 即可使用，不需要服务器。
 */

const STORAGE_KEY = "elder-exercise-research-v1";
const LIST_KEYS = ["participants", "plans", "reviews", "observations", "reflections", "materials"];
const LINKED_KEYS = ["plans", "reviews", "observations"];

const NAV = [
  { id: "overview", label: "研究总览", desc: "课题信息与进度" },
  { id: "participants", label: "研究参与者管理", desc: "入组与基本信息" },
  { id: "plans", label: "21天个体化教学计划", desc: "每日目标与内容" },
  { id: "reviews", label: "AI建议审查与决策记录", desc: "审查、采纳与理由" },
  { id: "observations", label: "每日教学观察记录", desc: "表现、互动与安全" },
  { id: "reflections", label: "研究者反思日志", desc: "教学反思与下一步" },
  { id: "materials", label: "研究资料管理", desc: "文献、量表与档案" }
];

const BADGE = {
  "在组": "badge-green",
  "已完成": "badge-blue",
  "已退出": "badge-gray",
  "已签署": "badge-green",
  "未签署": "badge-amber",
  "已撤回": "badge-red",
  "未开始": "badge-gray",
  "进行中": "badge-blue",
  "已调整": "badge-amber",
  "待审查": "badge-amber",
  "采纳": "badge-green",
  "部分采纳": "badge-amber",
  "不采纳": "badge-red",
  "筹备中": "badge-gray",
  "分析中": "badge-amber",
  "已结题": "badge-green",
  "安全": "badge-green",
  "需关注": "badge-amber",
  "已处理": "badge-blue"
};

const MODULES = {
  participants: {
    title: "研究参与者管理",
    add: "新增参与者",
    noun: "参与者",
    search: "搜索编号、姓名或健康状况",
    columns: [
      { key: "code", label: "编号" },
      { key: "name", label: "姓名或化名" },
      { key: "age", label: "年龄" },
      { key: "gender", label: "性别" },
      { key: "ability", label: "运动能力与健康状况", clip: true },
      { key: "consent", label: "知情同意", badge: true },
      { key: "status", label: "状态", badge: true }
    ],
    fields: [
      { key: "code", label: "参与者编号", type: "text", required: true, placeholder: "例如 P01" },
      { key: "name", label: "姓名或化名", type: "text", required: true, placeholder: "研究记录中使用的称呼" },
      { key: "age", label: "年龄", type: "number", required: true, min: 50, max: 120 },
      { key: "gender", label: "性别", type: "select", options: ["女", "男", "其他"] },
      { key: "ability", label: "运动能力与健康状况", type: "textarea", required: true, full: true, placeholder: "例如：可独立行走，膝关节偶有不适，适合低强度坐站训练" },
      { key: "phone", label: "联系方式", type: "text" },
      { key: "consent", label: "知情同意", type: "select", options: ["已签署", "未签署", "已撤回"] },
      { key: "joinDate", label: "入组日期", type: "date", required: true },
      { key: "status", label: "参与状态", type: "select", options: ["在组", "已完成", "已退出"] },
      { key: "note", label: "备注", type: "textarea", full: true }
    ]
  },
  plans: {
    title: "21天个体化教学计划",
    add: "新增教学日",
    noun: "教学计划",
    search: "搜索参与者、目标或运动内容",
    columns: [
      { key: "participantName", label: "参与者" },
      { key: "day", label: "第几天" },
      { key: "date", label: "日期" },
      { key: "goal", label: "教学目标", clip: true },
      { key: "content", label: "运动内容", clip: true },
      { key: "intensity", label: "强度" },
      { key: "minutes", label: "时长(分钟)" },
      { key: "status", label: "完成情况", badge: true }
    ],
    fields: [
      { key: "participantId", label: "参与者", type: "participant", required: true },
      { key: "day", label: "第几天", type: "number", required: true, min: 1, max: 21 },
      { key: "date", label: "计划日期", type: "date", required: true },
      { key: "goal", label: "教学目标", type: "textarea", required: true, full: true },
      { key: "content", label: "运动内容", type: "textarea", required: true, full: true },
      { key: "intensity", label: "运动强度", type: "select", options: ["低", "中低", "中", "个体化调整"] },
      { key: "minutes", label: "预计时长（分钟）", type: "number", min: 5, max: 120 },
      { key: "caution", label: "注意事项", type: "textarea", full: true },
      { key: "status", label: "完成情况", type: "select", options: ["未开始", "进行中", "已完成", "已调整"] }
    ]
  },
  reviews: {
    title: "AI建议审查与决策记录",
    add: "新增审查记录",
    noun: "审查记录",
    search: "搜索建议内容或决策理由",
    columns: [
      { key: "date", label: "日期" },
      { key: "participantName", label: "关联参与者" },
      { key: "source", label: "建议来源" },
      { key: "suggestion", label: "AI建议", clip: true },
      { key: "decision", label: "审查结论", badge: true },
      { key: "reason", label: "决策理由", clip: true }
    ],
    fields: [
      { key: "date", label: "审查日期", type: "date", required: true },
      { key: "participantId", label: "关联参与者", type: "participant", required: true },
      { key: "source", label: "建议来源", type: "text", placeholder: "例如：教学助手 / 对话记录" },
      { key: "suggestion", label: "AI建议内容", type: "textarea", required: true, full: true },
      { key: "decision", label: "审查结论", type: "select", options: ["待审查", "采纳", "部分采纳", "不采纳"] },
      { key: "action", label: "研究者最终决策", type: "textarea", required: true, full: true, placeholder: "实际采用或调整后的教学安排" },
      { key: "reason", label: "决策理由", type: "textarea", required: true, full: true },
      { key: "risk", label: "风险与伦理说明", type: "textarea", full: true, placeholder: "例如：是否超出参与者能力、是否需要人工确认安全性" }
    ]
  },
  observations: {
    title: "每日教学观察记录",
    add: "新增观察记录",
    noun: "观察记录",
    search: "搜索观察内容或表现",
    columns: [
      { key: "date", label: "日期" },
      { key: "participantName", label: "参与者" },
      { key: "day", label: "第几天" },
      { key: "performance", label: "参与表现", clip: true },
      { key: "interaction", label: "情绪与互动", clip: true },
      { key: "safety", label: "安全情况", badge: true }
    ],
    fields: [
      { key: "date", label: "观察日期", type: "date", required: true },
      { key: "participantId", label: "参与者", type: "participant", required: true },
      { key: "day", label: "对应教学日", type: "number", min: 1, max: 21 },
      { key: "performance", label: "参与表现", type: "textarea", required: true, full: true },
      { key: "interaction", label: "情绪与互动", type: "textarea", full: true },
      { key: "safety", label: "安全情况", type: "select", options: ["安全", "需关注", "已处理"] },
      { key: "note", label: "现场观察与调整", type: "textarea", required: true, full: true }
    ]
  },
  reflections: {
    title: "研究者反思日志",
    add: "新增反思",
    noun: "反思日志",
    search: "搜索标题或反思内容",
    columns: [
      { key: "date", label: "日期" },
      { key: "title", label: "标题" },
      { key: "content", label: "反思内容", clip: true },
      { key: "gain", label: "收获", clip: true },
      { key: "next", label: "下一步", clip: true }
    ],
    fields: [
      { key: "date", label: "日期", type: "date", required: true },
      { key: "title", label: "标题", type: "text", required: true, full: true },
      { key: "content", label: "反思内容", type: "textarea", required: true, full: true },
      { key: "gain", label: "今日收获", type: "textarea", full: true },
      { key: "next", label: "下一步行动", type: "textarea", full: true }
    ]
  },
  materials: {
    title: "研究资料管理",
    add: "新增资料",
    noun: "研究资料",
    search: "搜索资料名称或摘要",
    columns: [
      { key: "name", label: "资料名称" },
      { key: "type", label: "类型", badge: true },
      { key: "date", label: "日期" },
      { key: "location", label: "存放位置或链接", clip: true },
      { key: "summary", label: "摘要", clip: true }
    ],
    fields: [
      { key: "name", label: "资料名称", type: "text", required: true, full: true },
      { key: "type", label: "资料类型", type: "select", options: ["文献资料", "知情同意", "评估量表", "教学方案", "观察记录", "其他"] },
      { key: "date", label: "日期", type: "date" },
      { key: "location", label: "存放位置或链接", type: "text", full: true, placeholder: "例如：电脑文件夹、网盘链接或纸质档案编号" },
      { key: "summary", label: "内容摘要", type: "textarea", required: true, full: true },
      { key: "note", label: "备注", type: "textarea", full: true }
    ]
  }
};

let hasSavedData = false;
let state = loadState();
let page = location.hash.replace("#", "") || "overview";
if (!NAV.some((item) => item.id === page)) page = "overview";
let keyword = "";
let editing = null;

const navEl = document.getElementById("nav");
const contentEl = document.getElementById("content");
const modalEl = document.getElementById("modal");
const overlayEl = document.getElementById("overlay");
const formEl = document.getElementById("recordForm");
const toastEl = document.getElementById("toast");

document.getElementById("todayLabel").textContent = new Date().toLocaleDateString("zh-CN", {
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "long"
});

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.add("open");
  overlayEl.hidden = false;
});
overlayEl.addEventListener("click", closeSidebar);
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalCancel").addEventListener("click", closeModal);
formEl.addEventListener("submit", onSubmit);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
window.addEventListener("hashchange", () => {
  const next = location.hash.replace("#", "");
  if (NAV.some((item) => item.id === next)) {
    page = next;
    keyword = "";
    render();
  }
});

document.getElementById("savePill").textContent = hasSavedData ? "已读取本机保存的记录" : "当前为示例数据";

renderNav();
render();

function emptyState() {
  return {
    project: {
      title: "AI辅助老年人运动教育的教学实践研究",
      question: "研究者如何审查并决策 AI 给出的个体化运动教学建议？",
      researcher: "",
      site: "社区活动中心",
      start: "2026-12-01",
      end: "2026-12-21",
      status: "进行中",
      summary: "本课题关注 AI 辅助下的老年人运动教育。系统用于记录参与者信息、21 天教学计划、AI 建议的人工审查、每日观察与研究者反思。"
    },
    participants: [],
    plans: [],
    reviews: [],
    observations: [],
    reflections: [],
    materials: []
  };
}

function sampleState() {
  const data = emptyState();
  data.project.researcher = "研究者本人";
  const p1 = "p01";
  const p2 = "p02";
  data.participants = [
    {
      id: p1, code: "P01", name: "王阿姨", age: 72, gender: "女",
      ability: "可独立行走，右膝偶有酸痛，适合椅上力量与慢速步行。",
      phone: "", consent: "已签署", joinDate: "2026-12-01", status: "在组", note: "示例数据，可删除。",
      createdAt: "2026-12-01", updatedAt: "2026-12-01"
    },
    {
      id: p2, code: "P02", name: "李叔叔", age: 76, gender: "男",
      ability: "平衡能力一般，医生建议避免突然转体。可完成坐站练习。",
      phone: "", consent: "已签署", joinDate: "2026-12-01", status: "在组", note: "示例数据，可删除。",
      createdAt: "2026-12-01", updatedAt: "2026-12-01"
    }
  ];
  data.plans = [
    plan(p1, "王阿姨", 1, "2026-12-01", "熟悉节奏，建立安全活动范围", "坐姿踏步 8 分钟，椅上伸展 6 分钟", "低", 20, "已完成"),
    plan(p1, "王阿姨", 2, "2026-12-02", "提高下肢稳定", "坐站练习 3 组，靠墙静站 2 次", "中低", 25, "进行中"),
    plan(p2, "李叔叔", 1, "2026-12-01", "学习支撑与呼吸配合", "扶椅慢起身，配合缓慢呼吸", "低", 15, "已完成")
  ];
  data.reviews = [
    {
      id: uid(), date: "2026-12-02", participantId: p1, participantName: "王阿姨",
      source: "教学助手对话",
      suggestion: "建议将第 2 天坐站次数提高到 5 组，并加入转身步。",
      decision: "部分采纳",
      action: "坐站保持 3 组，取消转身步，改为靠墙静站。",
      reason: "参与者右膝不适，转身步超出当前平衡能力。增加组数缺少观察依据。",
      risk: "未采纳可能增加膝关节负担的动作。",
      createdAt: "2026-12-02", updatedAt: "2026-12-02"
    }
  ];
  data.observations = [
    {
      id: uid(), date: "2026-12-01", participantId: p1, participantName: "王阿姨", day: 1,
      performance: "能跟随口令完成坐姿踏步，中途休息一次。",
      interaction: "愿意交流，对音乐节奏反应积极。",
      safety: "安全",
      note: "右膝无新增疼痛。明天继续低强度。",
      createdAt: "2026-12-01", updatedAt: "2026-12-01"
    }
  ];
  data.reflections = [
    {
      id: uid(), date: "2026-12-02", title: "AI 建议需要对照身体状况",
      content: "AI 提高了训练量，但没有充分使用昨天的观察记录。审查时应以参与者当天状态为准。",
      gain: "决策记录要写清不采纳的理由，便于之后分析。",
      next: "把观察记录中的安全备注整理进下一次提问。",
      createdAt: "2026-12-02", updatedAt: "2026-12-02"
    }
  ];
  data.materials = [
    {
      id: uid(), name: "知情同意书（空白模板）", type: "知情同意", date: "2026-11-28",
      location: "纸质档案 A-01", summary: "说明研究目的、自愿参加、可以退出，以及运动中的安全提醒。",
      note: "示例资料，不包含真实个人信息。",
      createdAt: "2026-11-28", updatedAt: "2026-11-28"
    }
  ];
  return data;
}

function plan(participantId, participantName, day, date, goal, content, intensity, minutes, status) {
  return {
    id: uid(), participantId, participantName, day, date, goal, content, intensity, minutes,
    caution: "出现疼痛、头晕或不适时立即停止。", status,
    createdAt: date, updatedAt: date
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return sampleState();
    const data = normalizeState(JSON.parse(raw));
    if (!data) return sampleState();
    hasSavedData = true;
    return data;
  } catch (error) {
    return sampleState();
  }
}

/** 把读取或导入的数据整理成系统需要的结构；结构不对时返回 null。 */
function normalizeState(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const base = emptyState();
  const result = { project: { ...base.project, ...(isPlainObject(data.project) ? data.project : {}) } };
  for (const key of LIST_KEYS) {
    const list = data[key] == null ? [] : data[key];
    if (!Array.isArray(list)) return null;
    result[key] = list.filter(isPlainObject).map((item) => ({ ...item, id: item.id ? String(item.id) : uid() }));
  }
  return result;
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function persist(message) {
  const pill = document.getElementById("savePill");
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    pill.textContent = "保存失败";
    alert("保存失败：浏览器存储不可用或空间已满。请先在“研究总览”中导出备份。");
    return false;
  }
  hasSavedData = true;
  const time = new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" });
  pill.textContent = "已于 " + time + " 保存";
  if (message) showToast(message);
  return true;
}

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function badge(value) {
  if (!value) return "";
  const kind = BADGE[value] || "badge-blue";
  return `<span class="badge ${kind}">${esc(value)}</span>`;
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  overlayEl.hidden = modalEl.hidden;
}

function renderNav() {
  navEl.innerHTML = NAV.map((item) => `
    <button class="nav-btn ${item.id === page ? "active" : ""}" type="button" data-page="${item.id}">
      <span>${item.label}</span>
      <small>${item.desc}</small>
    </button>
  `).join("");
  navEl.querySelectorAll(".nav-btn").forEach((button) => {
    button.addEventListener("click", () => {
      page = button.dataset.page;
      keyword = "";
      location.hash = page;
      closeSidebar();
      render();
    });
  });
}

function render() {
  const current = NAV.find((item) => item.id === page);
  document.getElementById("pageTitle").textContent = current.label;
  document.getElementById("pageEyebrow").textContent = current.desc;
  renderNav();
  contentEl.innerHTML = page === "overview" ? renderOverview() : renderModule(page);
  bindCommon();
}

function renderOverview() {
  const counts = [
    ["参与者", state.participants.length],
    ["教学计划", state.plans.length],
    ["AI审查", state.reviews.length],
    ["观察记录", state.observations.length],
    ["反思日志", state.reflections.length],
    ["研究资料", state.materials.length],
    ["待审查建议", state.reviews.filter((item) => item.decision === "待审查").length],
    ["在组人数", state.participants.filter((item) => item.status === "在组").length]
  ];
  const project = state.project;
  return `
    <div class="stats">
      ${counts.slice(0, 4).map(([label, value]) => `<article class="stat"><span>${label}</span><b>${value}</b><span>当前记录</span></article>`).join("")}
    </div>
    <div class="grid-2">
      <section class="panel">
        <div class="panel-head">
          <h3>课题信息</h3>
          <span class="hint">修改后点击保存</span>
        </div>
        <form id="projectForm" class="form-grid">
          ${projectField("title", "课题名称", project.title, true)}
          ${projectField("question", "研究问题", project.question, true)}
          ${projectField("researcher", "研究者", project.researcher)}
          ${projectField("site", "研究场所", project.site)}
          <div class="field"><label>开始日期</label><input name="start" type="date" value="${esc(project.start)}"></div>
          <div class="field"><label>结束日期</label><input name="end" type="date" value="${esc(project.end)}"></div>
          <div class="field">
            <label>研究状态</label>
            <select name="status">
              ${["筹备中", "进行中", "分析中", "已结题"].map((item) => `<option ${item === project.status ? "selected" : ""}>${item}</option>`).join("")}
            </select>
          </div>
          <div class="field"><label>当前状态</label><div style="padding-top:8px">${badge(project.status)}</div></div>
          <div class="field full"><label>研究简介</label><textarea name="summary">${esc(project.summary)}</textarea></div>
          <div class="field full"><button class="btn btn-primary" type="submit">保存课题信息</button></div>
        </form>
      </section>
      <section class="panel">
        <div class="panel-head"><h3>记录概览</h3></div>
        <div class="stats" style="grid-template-columns:1fr 1fr;margin-bottom:0">
          ${counts.slice(4).map(([label, value]) => `<article class="stat"><span>${label}</span><b>${value}</b></article>`).join("")}
        </div>
        <p class="hint" style="margin-top:14px">下方可备份全部记录。备份文件是普通 JSON 文本，可用“导入备份”恢复。</p>
        <div class="link-row" style="margin-top:12px">
          <button class="btn btn-ghost" type="button" id="exportBtn">导出备份</button>
          <button class="btn btn-ghost" type="button" id="importBtn">导入备份</button>
          <button class="btn btn-ghost" type="button" id="sampleBtn">恢复示例</button>
          <button class="btn btn-danger" type="button" id="clearBtn">清空全部</button>
          <input id="importFile" type="file" accept="application/json,.json" hidden>
        </div>
      </section>
    </div>
    <section class="panel">
      <div class="panel-head">
        <h3>21 天教学进度</h3>
        <span class="hint">灰色未安排，蓝色已计划，绿色已完成</span>
      </div>
      ${renderProgress()}
    </section>
    <section class="panel">
      <div class="panel-head"><h3>最近更新</h3></div>
      ${renderRecent()}
    </section>
  `;
}

function projectField(name, label, value, full) {
  return `<div class="field ${full ? "full" : ""}"><label>${label}</label><input name="${name}" value="${esc(value)}"></div>`;
}

function renderProgress() {
  if (!state.participants.length) {
    return `<div class="empty">还没有参与者。请先在“研究参与者管理”中新增。</div>`;
  }
  const people = state.participants.map((person) => {
    const cells = Array.from({ length: 21 }, (_, index) => {
      const day = index + 1;
      const item = state.plans.find((planItem) => planItem.participantId === person.id && Number(planItem.day) === day);
      const cls = item ? (item.status === "已完成" ? "done" : "planned") : "";
      return `<i class="day ${cls}" title="第${day}天${item ? "：" + item.status : "：未安排"}"></i>`;
    }).join("");
    return `<div class="person"><div class="person-top"><strong>${esc(person.code)} ${esc(person.name)}</strong><span>${esc(person.status)}</span></div><div class="days">${cells}</div></div>`;
  }).join("");
  return people + `<div class="legend"><span><i class="a"></i>未安排</span><span><i class="b"></i>已计划</span><span><i class="c"></i>已完成</span></div>`;
}

function renderRecent() {
  const items = [
    ...state.participants.map((item) => ({ time: item.updatedAt, title: "参与者 · " + item.name, page: "participants" })),
    ...state.plans.map((item) => ({ time: item.updatedAt, title: "教学计划 · " + item.participantName + " 第" + item.day + "天", page: "plans" })),
    ...state.reviews.map((item) => ({ time: item.updatedAt, title: "AI审查 · " + item.decision, page: "reviews" })),
    ...state.observations.map((item) => ({ time: item.updatedAt, title: "观察 · " + item.participantName, page: "observations" })),
    ...state.reflections.map((item) => ({ time: item.updatedAt, title: "反思 · " + item.title, page: "reflections" })),
    ...state.materials.map((item) => ({ time: item.updatedAt, title: "资料 · " + item.name, page: "materials" }))
  ].sort((a, b) => String(b.time).localeCompare(String(a.time))).slice(0, 6);
  if (!items.length) return `<div class="empty">还没有记录。</div>`;
  return `<ul class="recent">${items.map((item) => `<li><div><strong>${esc(item.title)}</strong><span>${esc(item.time || "")}</span></div><button class="btn btn-ghost btn-small" type="button" data-jump="${item.page}">查看</button></li>`).join("")}</ul>`;
}

function renderModule(id) {
  const config = MODULES[id];
  return `
    <section class="panel">
      <div class="toolbar">
        <div>
          <h3>${config.title}</h3>
          <p class="hint" id="countHint"></p>
        </div>
        <div class="actions">
          <input class="search" id="searchInput" value="${esc(keyword)}" placeholder="${config.search}">
          <button class="btn btn-primary" type="button" id="addBtn">${config.add}</button>
        </div>
      </div>
      ${id === "plans" ? renderProgress() : ""}
      <div class="table-wrap">
        <table>
          <thead><tr>${config.columns.map((col) => `<th>${col.label}</th>`).join("")}<th>操作</th></tr></thead>
          <tbody id="tableBody"></tbody>
        </table>
      </div>
    </section>
  `;
}

/** 只刷新表格内容，保留搜索框，避免打断中文输入法。 */
function renderTable() {
  const config = MODULES[page];
  const body = document.getElementById("tableBody");
  if (!config || !body) return;
  const rows = filteredRecords(page);
  const emptyText = state[page].length ? "没有匹配的记录，请换个关键词。" : `还没有记录。点击右上角“${config.add}”。`;
  document.getElementById("countHint").textContent = `共 ${state[page].length} 条，当前显示 ${rows.length} 条。新增、编辑和删除后会自动保存。`;
  body.innerHTML = rows.length ? rows.map((record) => `
    <tr>
      ${config.columns.map((col) => `<td>${formatCell(record, col)}</td>`).join("")}
      <td><div class="actions">
        <button class="btn btn-ghost btn-small" type="button" data-edit="${esc(record.id)}">编辑</button>
        <button class="btn btn-danger btn-small" type="button" data-delete="${esc(record.id)}">删除</button>
      </div></td>
    </tr>`).join("") : `<tr><td colspan="${config.columns.length + 1}"><div class="empty">${emptyText}</div></td></tr>`;
  body.querySelectorAll("[data-edit]").forEach((button) => {
    button.addEventListener("click", () => openModal(page, button.dataset.edit));
  });
  body.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => deleteRecord(page, button.dataset.delete));
  });
}

function formatCell(record, col) {
  let value = record[col.key];
  if (col.key === "day" && value) value = "第" + value + "天";
  if (col.badge) return badge(value);
  const text = esc(value);
  return col.clip ? `<div class="clip">${text}</div>` : text;
}

function filteredRecords(id) {
  const list = [...state[id]];
  if (id === "plans") {
    list.sort((a, b) => String(a.participantName).localeCompare(String(b.participantName), "zh") || Number(a.day) - Number(b.day));
  } else {
    list.sort((a, b) => String(b.updatedAt || "").localeCompare(String(a.updatedAt || "")));
  }
  const q = keyword.trim().toLowerCase();
  if (!q) return list;
  const config = MODULES[id];
  return list.filter((record) => config.columns.concat(config.fields)
    .some((item) => String(record[item.key] ?? "").toLowerCase().includes(q)));
}

function bindCommon() {
  const projectForm = document.getElementById("projectForm");
  if (projectForm) {
    projectForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(projectForm);
      const start = String(form.get("start") || "");
      const end = String(form.get("end") || "");
      if (start && end && end < start) {
        alert("结束日期不能早于开始日期，请修改后再保存。");
        return;
      }
      const previous = { ...state.project };
      ["title", "question", "researcher", "site", "start", "end", "status", "summary"].forEach((key) => {
        state.project[key] = String(form.get(key) || "").trim();
      });
      if (!persist("课题信息已保存")) state.project = previous;
      render();
    });
  }
  document.getElementById("exportBtn")?.addEventListener("click", exportData);
  document.getElementById("importBtn")?.addEventListener("click", () => document.getElementById("importFile").click());
  document.getElementById("importFile")?.addEventListener("change", importData);
  document.getElementById("sampleBtn")?.addEventListener("click", () => {
    if (confirm("恢复示例会替换当前全部记录。确定继续吗？")) {
      state = sampleState();
      persist("已恢复示例数据");
      render();
    }
  });
  document.getElementById("clearBtn")?.addEventListener("click", () => {
    if (confirm("将清空参与者、计划、审查、观察、反思和资料。课题名称会保留。确定继续吗？")) {
      const project = state.project;
      state = emptyState();
      state.project = project;
      persist("记录已清空");
      render();
    }
  });
  document.querySelectorAll("[data-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      page = button.dataset.jump;
      location.hash = page;
      render();
    });
  });

  const search = document.getElementById("searchInput");
  if (search) {
    search.addEventListener("input", (event) => {
      if (event.isComposing) return;
      keyword = search.value;
      renderTable();
    });
    search.addEventListener("compositionend", () => {
      keyword = search.value;
      renderTable();
    });
  }
  document.getElementById("addBtn")?.addEventListener("click", () => openModal(page, null));
  renderTable();
}

function openModal(moduleId, id) {
  const config = MODULES[moduleId];
  const record = id ? state[moduleId].find((item) => item.id === id) : newRecordDefaults(config);
  if (!record) {
    showToast("这条记录已不存在");
    render();
    return;
  }
  editing = { moduleId, id };
  document.getElementById("modalTitle").textContent = (id ? "编辑" : "新增") + config.noun;
  formEl.innerHTML = config.fields.map((field) => fieldHtml(field, record)).join("") + `<p class="form-error" id="formError"></p>`;
  modalEl.hidden = false;
  overlayEl.hidden = false;
  const first = formEl.querySelector("input, select, textarea");
  if (first) first.focus();
}

function newRecordDefaults(config) {
  const record = {};
  config.fields.forEach((field) => {
    if (field.type === "date") record[field.key] = today();
  });
  return record;
}

function fieldHtml(field, record) {
  const value = record?.[field.key] ?? "";
  const required = field.required ? ` required` : "";
  const mark = field.required ? `<span class="req">*</span>` : "";
  let control = "";
  if (field.type === "textarea") {
    control = `<textarea name="${field.key}" placeholder="${esc(field.placeholder || "")}"${required}>${esc(value)}</textarea>`;
  } else if (field.type === "select") {
    control = `<select name="${field.key}"${required}>${field.options.map((option) => `<option ${option === value ? "selected" : ""}>${esc(option)}</option>`).join("")}</select>`;
  } else if (field.type === "participant") {
    let options = state.participants.map((person) => `<option value="${esc(person.id)}" ${person.id === value ? "selected" : ""}>${esc(person.code)} ${esc(person.name)}</option>`).join("");
    if (value && !state.participants.some((person) => person.id === value)) {
      options += `<option value="${esc(value)}" selected>${esc(record.participantName || "未知参与者")}（已删除）</option>`;
    }
    control = `<select name="${field.key}"${required}><option value="">请选择参与者</option>${options}</select>`;
    if (!state.participants.length) {
      control += `<span class="hint">还没有参与者，请先到“研究参与者管理”中新增。</span>`;
    }
  } else {
    control = `<input name="${field.key}" type="${field.type}" value="${esc(value)}" placeholder="${esc(field.placeholder || "")}" ${field.min ? `min="${field.min}"` : ""} ${field.max ? `max="${field.max}"` : ""}${required}>`;
  }
  return `<div class="field ${field.full ? "full" : ""}"><label>${field.label}${mark}</label>${control}</div>`;
}

function closeModal() {
  modalEl.hidden = true;
  if (!document.getElementById("sidebar").classList.contains("open")) overlayEl.hidden = true;
  editing = null;
}

function onSubmit(event) {
  event.preventDefault();
  if (!editing) return;
  const config = MODULES[editing.moduleId];
  const form = new FormData(formEl);
  const original = editing.id ? state[editing.moduleId].find((item) => item.id === editing.id) : null;
  if (editing.id && !original) {
    closeModal();
    showToast("这条记录已不存在");
    render();
    return;
  }
  const record = original ? { ...original } : { id: uid(), createdAt: today() };
  for (const field of config.fields) {
    let value = String(form.get(field.key) || "").trim();
    if (field.required && !value) {
      document.getElementById("formError").textContent = "请填写" + field.label;
      return;
    }
    if ((field.type === "number" || field.key === "day") && value !== "") {
      const number = Number(value);
      if (Number.isNaN(number) || (field.min != null && number < field.min) || (field.max != null && number > field.max)) {
        document.getElementById("formError").textContent = field.label + "超出允许范围";
        return;
      }
      value = number;
    }
    record[field.key] = value;
  }
  if (record.participantId) {
    const person = state.participants.find((item) => item.id === record.participantId);
    if (person) {
      record.participantName = person.name;
    } else if (!original || original.participantId !== record.participantId) {
      document.getElementById("formError").textContent = "请先新增研究参与者";
      return;
    }
  }
  if (editing.moduleId === "participants") {
    const code = String(record.code).toLowerCase();
    const duplicated = state.participants.some((item) => item.id !== record.id && String(item.code || "").toLowerCase() === code);
    if (duplicated) {
      document.getElementById("formError").textContent = "参与者编号“" + record.code + "”已存在，请换一个编号。";
      return;
    }
  }
  if (editing.moduleId === "plans") {
    const duplicated = state.plans.some((item) => item.id !== record.id && item.participantId === record.participantId && Number(item.day) === Number(record.day));
    if (duplicated) {
      document.getElementById("formError").textContent = "该参与者的这一天已经有教学计划，请改为编辑原记录。";
      return;
    }
  }
  record.updatedAt = today();
  const previous = JSON.stringify(state);
  if (editing.id) {
    state[editing.moduleId] = state[editing.moduleId].map((item) => item.id === editing.id ? record : item);
  } else {
    state[editing.moduleId].unshift(record);
  }
  if (editing.moduleId === "participants") {
    LINKED_KEYS.forEach((key) => {
      state[key] = state[key].map((item) => item.participantId === record.id ? { ...item, participantName: record.name } : item);
    });
  }
  if (!persist("记录已保存")) {
    state = JSON.parse(previous);
    return;
  }
  closeModal();
  render();
}

function deleteRecord(moduleId, id) {
  const config = MODULES[moduleId];
  let message = "确定删除这条" + config.noun + "吗？删除后会立即保存。";
  const linked = moduleId === "participants"
    ? LINKED_KEYS.map((key) => [key, state[key].filter((item) => item.participantId === id).length]).filter(([, count]) => count > 0)
    : [];
  if (linked.length) {
    const names = { plans: "教学计划", reviews: "AI审查记录", observations: "观察记录" };
    message += "\n\n该参与者还有关联记录：" + linked.map(([key, count]) => names[key] + " " + count + " 条").join("、")
      + "。\n这些关联记录会一并删除。如需保留，请先在“研究总览”中导出备份。";
  }
  if (!confirm(message)) return;
  const previous = JSON.stringify(state);
  state[moduleId] = state[moduleId].filter((item) => item.id !== id);
  if (moduleId === "participants") {
    LINKED_KEYS.forEach((key) => {
      state[key] = state[key].filter((item) => item.participantId !== id);
    });
  }
  if (!persist("记录已删除")) state = JSON.parse(previous);
  render();
}

function today() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "科研数据备份.json";
  link.click();
  URL.revokeObjectURL(link.href);
  showToast("备份文件已开始下载");
}

function importData(event) {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    let data = null;
    try {
      const parsed = JSON.parse(reader.result);
      data = parsed && parsed.project ? normalizeState(parsed) : null;
    } catch (error) {
      data = null;
    }
    if (!data) {
      alert("这个文件不是本系统导出的备份，未能导入。当前记录没有改变。");
      return;
    }
    if (!confirm("导入备份会替换当前全部记录。确定继续吗？")) return;
    const previous = state;
    state = data;
    if (!persist("备份已导入")) state = previous;
    render();
  };
  reader.readAsText(file, "utf-8");
}
