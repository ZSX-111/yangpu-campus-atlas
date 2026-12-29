/* =========================================================
   一园洋浦 · interface / routing / data rendering
   ========================================================= */

import {
  SCHOOL,
  SCENERY,
  COLLEGES,
  COLLEGE_BY_ID,
  GROUPS,
  CATEGORY_LABELS,
  CONFIDENCE,
  FACILITY_INFO,
  FACILITY_DIRECTORY,
  getBuildingStory,
  METHOD,
  SOURCES,
  CHECKED_AT,
} from "./data.js";
import { CampusScene } from "./scene.js";
import CAMPUS_DATA from "../assets/campus.json";

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );

const VIEW_TITLES = {
  cover: "一园洋浦 · 昆明学院校园交互志",
  overview: "初见昆明学院 · 一园洋浦",
  map: "漫游洋浦 · 立体校园沙盘",
  colleges: "问学昆院 · 二十个教学单位",
  archive: "昆院风物 · 校情档案",
  method: "资料与猜测 · 一园洋浦",
};
const ARCHIVE_TABS = [
  { id: "intro", label: "学校简介", en: "PROFILE", no: "01" },
  { id: "leaders", label: "现任领导", en: "LEADERSHIP", no: "02" },
  { id: "identity", label: "学校标识", en: "IDENTITY", no: "03" },
  { id: "map", label: "校园地图", en: "CAMPUS MAP", no: "04" },
  { id: "location", label: "校园位置", en: "LOCATION", no: "05" },
  { id: "scenery", label: "校园风光", en: "SCENERY", no: "06" },
];
const CATEGORY_COLORS = {
  academic: "#537a65",
  culture: "#b08349",
  sports: "#2f7f7e",
  living: "#a77a55",
  service: "#7d806a",
  landmark: "#5a9290",
};
const CATEGORY_ORDER = ["academic", "sports", "culture", "living", "service", "landmark"];
const FEATURED = [
  "library",
  "boya",
  "bouxue",
  "gym-main",
  "stadium-main",
  "nie-ear-square",
  "lake-tingxin",
  "music",
];

const dom = {
  header: $("#siteHeader"),
  main: $("#main-content"),
  views: $$(".view"),
  enterButton: $("#enterButton"),
  overview: $("#view-overview"),
  waitingPanel: $("#waitingPanel"),
  waitingCopy: $("#waitingPanel .waiting-copy"),
  waitingProgress: $(".waiting-progress"),
  choices: $("#choices"),
  skipWait: $("#skipWait"),
  mapWorkspace: $("#mapWorkspace"),
  mapSidebar: $("#mapSidebar"),
  mobilePanelBtn: $("#mobilePanelBtn"),
  sidebarClose: $("#sidebarClose"),
  sidebarScrim: $("#sidebarScrim"),
  mapSearch: $("#mapSearch"),
  layerToggles: $("#layerToggles"),
  labelToggle: $("#labelToggle"),
  categoryChips: $("#categoryChips"),
  mapDirectory: $("#mapDirectory"),
  directoryCount: $("#directoryCount"),
  directoryEmpty: $("#directoryEmpty"),
  mapStage: $("#mapStage"),
  mapCanvas: $("#mapCanvas"),
  mapLabels: $("#mapLabels"),
  mapLoading: $("#mapLoading"),
  detailPanel: $("#detailPanel"),
  detailContent: $("#detailContent"),
  stageHint: $("#stageHint"),
  compassArrow: $("#compassArrow"),
  zoomIn: $("#zoomIn"),
  zoomOut: $("#zoomOut"),
  resetView: $("#resetView"),
  collegeGrid: $("#collegeGrid"),
  collegeLegend: $("#collegeLegend"),
  archiveTabs: $("#archiveTabs"),
  archiveContent: $("#archiveContent"),
  methodSummary: $("#methodSummary"),
  methodContent: $("#methodContent"),
  collegeReader: $("#collegeReader"),
  readerInner: $("#readerInner"),
  lightbox: $("#lightbox"),
  lightboxImg: $("#lightboxImg"),
  lightboxCaption: $("#lightboxCaption"),
  lightboxIndex: $("#lightboxIndex"),
  lightboxPrev: $("#lightboxPrev"),
  lightboxNext: $("#lightboxNext"),
  liveRegion: $("#liveRegion"),
};

const state = {
  view: null,
  selectedId: null,
  selectedCollege: null,
  readerReturnId: null,
  archiveTab: "intro",
  lightboxIndex: 0,
  overviewRevealed: false,
  choiceTimer: 0,
  choiceWaitMs: 5200,
  sidebarOpen: false,
  mapScene: null,
  mapScenePromise: null,
  mapError: false,
  flatFallback: false,
  pendingSelect: null,
  directoryFilter: "all",
  searchQuery: "",
  compassTimer: 0,
  reducedMotion: window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
};

let CAMPUS = null;
let DIRECTORY = [];

/* ---------------------------------------------------------
   Boot
   --------------------------------------------------------- */

function loadCampus() {
  try {
    // Bundled at build time: no runtime fetch, so file:// and GitHub Pages
    // both load with the same code path.
    CAMPUS = CAMPUS_DATA;
    DIRECTORY = buildDirectory();
  } catch (error) {
    console.error("校园数据加载失败：", error);
    CAMPUS = null;
    DIRECTORY = [];
  }
}

function announce(message) {
  if (!dom.liveRegion) return;
  dom.liveRegion.textContent = "";
  window.setTimeout(() => {
    dom.liveRegion.textContent = message;
  }, 30);
}

function navigate(view, params = {}) {
  let hash = `#/${view}`;
  if (view === "colleges" && params.college) {
    hash += `/${encodeURIComponent(params.college)}`;
  }
  if (view === "archive") {
    hash += `/${params.tab || state.archiveTab || "intro"}`;
  }
  if (params.building) state.pendingSelect = params.building;
  if (location.hash === hash) applyRoute();
  else location.hash = hash;
}

function applyRoute() {
  const raw = location.hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  const parts = raw.split("/").filter(Boolean);
  let view = parts[0] || "cover";
  if (!VIEW_TITLES[view]) view = "cover";
  const param = parts[1] ? decodeURIComponent(parts[1]) : "";
  showView(view, param);
}

function showView(view, param = "") {
  const previous = state.view;
  const wasReaderOpen = !!state.selectedCollege;
  if (previous === "map" && view !== "map") {
    state.mapScene?.setActive(false);
    closeSidebar();
    stopCompass();
  }

  // Close the reader if we've left the colleges view.
  if (view !== "colleges" && state.selectedCollege) closeReaderUI();

  dom.views.forEach((section) => {
    section.hidden = section.dataset.view !== view;
  });
  dom.header.hidden = view === "cover";
  document.body.dataset.view = view;
  state.view = view;
  document.title = VIEW_TITLES[view];
  updatePrimaryNav(view);

  if (view === "cover") {
    window.scrollTo(0, 0);
    return;
  }

  if (view === "overview") {
    if (previous !== "overview") window.scrollTo(0, 0);
    syncOverviewDecision();
    return;
  }

  if (view === "map") {
    window.scrollTo(0, 0);
    enterMap(param);
    return;
  }

  if (view === "colleges") {
    if (previous !== "colleges") window.scrollTo(0, 0);
    if (param && COLLEGE_BY_ID[param]) {
      openReaderUI(param);
    } else {
      closeReaderUI({ restoreFocus: wasReaderOpen && previous === "colleges" && !param });
    }
    return;
  }

  if (view === "archive") {
    const valid = ARCHIVE_TABS.some((tab) => tab.id === param);
    renderArchiveTab(valid ? param : state.archiveTab || "intro");
    if (previous !== "archive") window.scrollTo(0, 0);
    return;
  }

  if (view === "method") {
    if (previous !== "method") window.scrollTo(0, 0);
  }
}

function updatePrimaryNav(view) {
  $$(".primary-nav [data-nav]").forEach((button) => {
    const active = button.dataset.nav === view;
    button.classList.toggle("is-current", active);
    if (active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
}

/* ---------------------------------------------------------
   Cover → overview → timed choices
   --------------------------------------------------------- */

function syncOverviewDecision() {
  if (state.overviewRevealed) {
    dom.overview.classList.remove("is-waiting");
    dom.overview.classList.add("is-revealed");
    dom.choices.removeAttribute("inert");
    dom.choices.setAttribute("aria-hidden", "false");
    dom.waitingPanel.hidden = true;
    return;
  }
  dom.overview.classList.add("is-waiting");
  dom.overview.classList.remove("is-revealed");
  dom.waitingPanel.hidden = false;
  dom.choices.setAttribute("inert", "");
  dom.choices.setAttribute("aria-hidden", "true");

  if (!state.choiceTimer) {
    state.choiceWaitMs = state.reducedMotion ? 1800 : 5200;
    dom.waitingProgress.style.setProperty("--wait-ms", `${state.choiceWaitMs}ms`);
    // Restart the CSS bar reliably when re-entering before reveal.
    const bar = dom.waitingProgress.querySelector("i");
    if (bar) {
      bar.style.animation = "none";
      void bar.offsetWidth;
      bar.style.animation = "";
    }
    state.choiceTimer = window.setTimeout(revealChoices, state.choiceWaitMs);
  }
}

function revealChoices() {
  if (state.choiceTimer) {
    window.clearTimeout(state.choiceTimer);
    state.choiceTimer = 0;
  }
  if (state.overviewRevealed) return;
  state.overviewRevealed = true;
  dom.overview.classList.remove("is-waiting");
  dom.overview.classList.add("is-revealed");
  dom.waitingPanel.hidden = true;
  dom.choices.removeAttribute("inert");
  dom.choices.setAttribute("aria-hidden", "false");
  announce("入口已出现：可以选择漫游洋浦，或问学昆院。");
}

/* ---------------------------------------------------------
   College grid & reader
   --------------------------------------------------------- */

function renderCollegeGrid() {
  dom.collegeLegend.innerHTML = Object.values(GROUPS)
    .map(
      (group) =>
        `<span style="--field:${group.color}"><i></i>${esc(group.full)}</span>`,
    )
    .join("");
  dom.collegeGrid.innerHTML = COLLEGES.map((college) => {
    const group = GROUPS[college.group];
    return `
      <button
        class="college-card"
        type="button"
        data-college="${esc(college.id)}"
        style="--field:${group.color}"
        aria-label="查看${esc(college.name)}的师资力量与办学历史"
      >
        <span class="college-card__top">
          <span class="college-card__no">${esc(college.no)}</span>
          <span class="college-card__field">${esc(group.label)}</span>
        </span>
        <span class="college-card__motif" aria-hidden="true">${esc(college.motif)}</span>
        <span class="college-card__name">${esc(college.name)}</span>
        ${college.alias ? `<span class="college-card__alias">${esc(college.alias)}</span>` : ""}
        <span class="college-card__more">读师资与沿革 <span aria-hidden="true">↗</span></span>
      </button>
    `;
  }).join("");
}

function collegeStatsHtml(college) {
  const stats = college.faculty.stats || [];
  if (!stats.length) {
    return `
      <div class="data-missing">
        <span>!</span>
        <p>官网当前简介未披露专任教师总数与职称结构。这里不填猜测数字，建议向学院办公室核实。</p>
      </div>
    `;
  }
  return `
    <div class="metric-grid">
      ${stats
        .map(
          (stat) => `
          <div class="metric">
            <span class="metric__value">${esc(stat.value)}<small>${esc(stat.unit || "")}</small></span>
            <span class="metric__label">${esc(stat.label)}</span>
          </div>
        `,
        )
        .join("")}
    </div>
  `;
}

function renderCollegeReader(college) {
  const group = GROUPS[college.group];
  const source = SOURCES[college.source];
  const index = COLLEGES.findIndex((item) => item.id === college.id);
  const prev = COLLEGES[(index - 1 + COLLEGES.length) % COLLEGES.length];
  const next = COLLEGES[(index + 1) % COLLEGES.length];
  const building = college.buildingId && CAMPUS
    ? CAMPUS.buildings.find((item) => item.id === college.buildingId)
    : null;
  const buildingName = building
    ? (building.labelOverride || building.name.replace("（未命名单体）", ""))
    : "";

  const statsOrMissing = collegeStatsHtml(college);
  const details = (college.faculty.details || [])
    .map((text) => `<li>${esc(text)}</li>`)
    .join("");
  const history = college.history
    .map(
      (item) => `
      <li class="timeline__item">
        <span class="timeline__year">${esc(item.year)}</span>
        <div class="timeline__body">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.text)}</p>
        </div>
      </li>
    `,
    )
    .join("");
  const highlights = (college.highlights || [])
    .map((text) => `<li>${esc(text)}</li>`)
    .join("");

  dom.readerInner.innerHTML = `
    <div class="reader__bar">
      <button class="reader__back" type="button" data-action="close-reader">
        <span aria-hidden="true">←</span> 返回二十学院
      </button>
      <div class="reader__bar-mid">
        <span>学院图谱</span><i>·</i><b>${esc(college.no)} / 20</b>
      </div>
      <div class="reader__bar-nav">
        <button type="button" data-college="${esc(prev.id)}" aria-label="上一所学院：${esc(prev.name)}">
          <span aria-hidden="true">←</span> 上一所
        </button>
        <button type="button" data-college="${esc(next.id)}" aria-label="下一所学院：${esc(next.name)}">
          下一所 <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>

    <article class="reader__article" style="--field:${group.color}">
      <header class="reader__hero">
        <div class="reader__hero-copy">
          <p class="reader__eyebrow">
            <span>${esc(college.no)}</span>
            ${esc(group.full)} / SCHOOL PROFILE
          </p>
          <h1 id="readerTitle">${esc(college.name)}</h1>
          ${college.alias ? `<p class="reader__alias">${esc(college.alias)}</p>` : ""}
          <p class="reader__summary">${esc(college.summary)}</p>
        </div>
        <div class="reader__motif" aria-hidden="true">${esc(college.motif)}</div>
        <span class="reader__index" aria-hidden="true">${esc(college.no)}</span>
      </header>

      <div class="reader__layout">
        <main class="reader__main">
          <section class="profile-block profile-block--faculty" aria-labelledby="facultyTitle">
            <header class="profile-title">
              <span>01</span>
              <h2 id="facultyTitle">师资力量</h2>
              <small>FACULTY</small>
            </header>
            <p class="profile-lead">${esc(college.faculty.lead)}</p>
            ${statsOrMissing}
            ${details ? `<ul class="profile-details">${details}</ul>` : ""}
          </section>

          <section class="profile-block" aria-labelledby="historyTitle">
            <header class="profile-title">
              <span>02</span>
              <h2 id="historyTitle">办学历史</h2>
              <small>HISTORY</small>
            </header>
            <ol class="timeline">${history}</ol>
          </section>
        </main>

        <aside class="reader__aside">
          <section class="aside-card">
            <span class="aside-card__kicker">PROGRAMMES</span>
            <h2>专业与学位</h2>
            ${college.programs?.length ? `
              <div class="aside-tags">
                ${college.programs.map((p) => `<span>${esc(p)}</span>`).join("")}
              </div>` : ""}
            ${college.programsNote ? `<p class="aside-note">${esc(college.programsNote)}</p>` : ""}
            ${college.degrees?.length ? `
              <h3>研究生培养</h3>
              <ul class="aside-degrees">
                ${college.degrees.map((d) => `<li>${esc(d)}</li>`).join("")}
              </ul>` : ""}
          </section>

          ${highlights ? `
            <section class="aside-card aside-card--warm">
              <span class="aside-card__kicker">THREE THINGS TO REMEMBER</span>
              <h2>可以记住的三件事</h2>
              <ul class="aside-highlights">${highlights}</ul>
            </section>` : ""}

          <section class="aside-card aside-card--building">
            <span class="aside-card__kicker">ON THE CAMPUS MAP</span>
            <h2>在校园哪里？</h2>
            ${building ? `
              <button type="button" class="building-link" data-goto-building="${esc(building.id)}">
                <span class="building-link__icon" aria-hidden="true">◎</span>
                <span><small>官方数字地图标注</small><strong>${esc(buildingName)}</strong></span>
                <span aria-hidden="true">↗</span>
              </button>
              <p class="aside-note">地图标签可能随用房调整而变化；以校方最新安排为准。</p>
            ` : `
              <p class="aside-note">官方数字地图未给这所学院标注固定楼宇。继续教育学院以继续教育、教师培训与职业技能鉴定为主要职能。</p>
            `}
          </section>

          <section class="aside-card aside-card--source">
            <span class="aside-card__kicker">SOURCE</span>
            <h2>资料来源</h2>
            <a class="source-link" href="${esc(source.url)}" target="_blank" rel="noopener">
              ${esc(source.label)} <span aria-hidden="true">↗</span>
            </a>
            <p class="aside-note">官网页面日期：${esc(source.date)}<br />本页核对：${CHECKED_AT}。数字为该日期公开口径，可能随学院发展更新。</p>
          </section>
        </aside>
      </div>

      <footer class="reader__footer">
        <span>本页为官方资料的摘要整理，非学院官方页面。</span>
        <button type="button" data-nav="method">查看“资料与猜测”说明 <span aria-hidden="true">↗</span></button>
      </footer>
    </article>
  `;
}

function openReaderUI(id) {
  const college = COLLEGE_BY_ID[id];
  if (!college) return;
  const wasOpen = !!state.selectedCollege;
  state.selectedCollege = id;
  state.readerReturnId = id;
  renderCollegeReader(college);
  dom.collegeReader.hidden = false;
  dom.collegeReader.scrollTop = 0;
  document.body.classList.add("reader-open");
  dom.header.inert = true;
  dom.main.inert = true;
  if (!wasOpen) {
    state.readerFocusBefore = document.activeElement;
    window.setTimeout(() => {
      $(".reader__back", dom.readerInner)?.focus({ preventScroll: true });
    }, 60);
  } else {
    dom.collegeReader.scrollTop = 0;
  }
  announce(`已打开${college.name}：师资力量与办学历史。`);
}

function closeReaderUI({ restoreFocus = true } = {}) {
  if (!state.selectedCollege && dom.collegeReader.hidden) return;
  const lastId = state.selectedCollege || state.readerReturnId;
  state.selectedCollege = null;
  dom.collegeReader.hidden = true;
  document.body.classList.remove("reader-open");
  dom.header.inert = false;
  dom.main.inert = false;
  dom.readerInner.innerHTML = "";
  if (restoreFocus && lastId) {
    window.setTimeout(() => {
      const card = document.querySelector(`.college-card[data-college="${CSS.escape(lastId)}"]`);
      card?.focus({ preventScroll: true });
    }, 50);
  }
}

/* ---------------------------------------------------------
   Archive
   --------------------------------------------------------- */

function renderArchiveTabs() {
  dom.archiveTabs.innerHTML = ARCHIVE_TABS.map(
    (tab) => `
      <button type="button" role="tab" id="tab-${tab.id}" data-archive-tab="${tab.id}" aria-selected="false" aria-controls="archiveContent">
        <span>${tab.no}</span>
        <strong>${esc(tab.label)}</strong>
        <small>${tab.en}</small>
      </button>
    `,
  ).join("");
}

function relevantSourcesHtml(ids) {
  return [...new Set(ids)]
    .filter((id) => SOURCES[id])
    .map(
      (id) =>
        `<a class="source-pill" href="${esc(SOURCES[id].url)}" target="_blank" rel="noopener" title="${esc(SOURCES[id].note || "")}">${esc(SOURCES[id].label)} <span aria-hidden="true">↗</span></a>`,
    )
    .join("");
}

function archiveIntroHtml() {
  return `
    <div class="archive-intro">
      <div class="archive-intro__copy">
        <span class="section-kicker">学校简介 · PROFILE</span>
        <h2>昆院，从 1903 年走来。</h2>
        <p class="archive-p">${esc(SCHOOL.lead)}</p>
        <p class="archive-p">${esc(SCHOOL.body)}</p>
        <blockquote>
          <span>“</span>
          <p>明德至善，知行利物。</p>
          <cite>— 昆明学院校训</cite>
        </blockquote>
        <div class="source-row">
          <a href="${esc(SOURCES.school.url)}" target="_blank" rel="noopener">昆明学院官网 · 学校简介 ↗</a>
          <span>本页核对 ${CHECKED_AT}</span>
        </div>
      </div>
      <figure class="archive-intro__figure">
        <img src="./assets/photos/library.jpg" alt="晚霞中的昆明学院图书馆" loading="lazy" />
        <figcaption>图书馆 · 官方数字孪生地图实景图</figcaption>
      </figure>
    </div>
    <div class="archive-facts">
      ${SCHOOL.facts.map(([label, value]) => `<div><span>${esc(label)}</span><strong>${esc(value)}</strong></div>`).join("")}
    </div>
    <div class="archive-section-head">
      <span>办学历程</span>
      <small>MILESTONES</small>
    </div>
    <ol class="archive-timeline">
      ${SCHOOL.timeline
        .map(
          (item) => `
        <li>
          <span>${esc(item.year)}</span>
          <div><h3>${esc(item.title)}</h3><p>${esc(item.text)}</p></div>
        </li>`,
        )
        .join("")}
    </ol>
  `;
}

function archiveLeadersHtml() {
  return `
    <div class="archive-lead-row">
      <div>
        <span class="section-kicker">现任领导 · LEADERSHIP</span>
        <h2>今天，谁与昆院同行。</h2>
      </div>
      <p>名单照录昆明学院官网《现任领导》页面。页面未标注更新日期，本页核对时间为 ${CHECKED_AT}；如有调整，请以校方最新页面为准。</p>
    </div>
    <div class="leader-grid">
      ${SCHOOL.leaders
        .map(
          (row, index) => `
        <article class="leader-card">
          <span class="leader-card__no">${String(index + 1).padStart(2, "0")}</span>
          <h3>${esc(row.role)}</h3>
          <p>${row.names.map((name) => `<strong>${esc(name)}</strong>`).join("<i>·</i>")}</p>
        </article>`,
        )
        .join("")}
    </div>
    <div class="source-row">
      <a href="${esc(SOURCES.leaders.url)}" target="_blank" rel="noopener">昆明学院官网 · 现任领导 ↗</a>
      <span>页面未标注更新日期 · 核对于 ${CHECKED_AT}</span>
    </div>
  `;
}

function archiveIdentityHtml() {
  return `
    <div class="identity-layout">
      <figure class="identity-mark">
        <span class="identity-mark__halo" aria-hidden="true"></span>
        <img src="${esc(SCHOOL.identity.image)}" alt="${esc(SCHOOL.identity.alt)}" loading="lazy" />
        <figcaption>昆明学院校标 · 官网《学校标识》</figcaption>
      </figure>
      <div class="identity-copy">
        <span class="section-kicker">学校标识 · IDENTITY</span>
        <h2>展开的书，<br />汇合的圆弧。</h2>
        ${SCHOOL.identity.paragraphs.map((p) => `<p class="archive-p">${esc(p)}</p>`).join("")}
        <div class="identity-motto">
          <small>校训 / MOTTO</small>
          <strong>明德至善<i>·</i>知行利物</strong>
        </div>
        <div class="source-row">
          <a href="${esc(SOURCES.identity.url)}" target="_blank" rel="noopener">昆明学院官网 · 学校标识 ↗</a>
        </div>
      </div>
    </div>
  `;
}

function archiveMapHtml() {
  return `
    <div class="archive-map-card">
      <div class="archive-map-card__copy">
        <span class="section-kicker">校园地图 · CAMPUS MAP</span>
        <h2>从一张二维图，<br />走进一座立体校园。</h2>
        <p class="archive-p">本页的 3D 沙盘以昆明学院官方“数字孪生地图 v1.0.25”的公开楼名、坐标、平面尺度与朝向为依据，选取 82 栋具名建筑及湖泊、运动场、道路与主要地标，重新进行示意建模。</p>
        <div class="archive-map-actions">
          <button class="button button--dark" type="button" data-nav="map">进入 3D 校园沙盘 <span aria-hidden="true">→</span></button>
          <a class="button button--ghost" href="${esc(SOURCES.map.url)}" target="_blank" rel="noopener">打开官方数字孪生地图 <span aria-hidden="true">↗</span></a>
        </div>
        <p class="archive-small">模型细节、植被与水面效果为示意；楼栋内部的构造、逐栋年份等请看“资料与猜测”。</p>
      </div>
      <figure class="archive-map-card__figure">
        <img src="./assets/photos/borrowed.jpg" alt="蓝天下的博雅楼，官方实景照片" loading="lazy" />
        <figcaption>博雅楼 · 官方数字孪生地图提供实景图</figcaption>
      </figure>
    </div>
    <div class="map-layer-list">
      <div><b>建筑群</b><span>82 栋具名楼宇 + 南、西、北门与雕像</span></div>
      <div><b>水系</b><span>听心湖、润心湖及 4 处未命名水景</span></div>
      <div><b>运动场</b><span>2 处田径场、21 片室外篮球场、6 片网球场、4 片示意排球场</span></div>
      <div><b>道路</b><span>55 段校园道路与步道（走向、宽度据官方地图）</span></div>
      <div><b>绿化</b><span>50 块绿地、7 处绿篱/花境、377 个树木点位</span></div>
    </div>
  `;
}

function archiveLocationHtml() {
  return `
    <div class="location-card">
      <div class="location-card__pin" aria-hidden="true"><span></span></div>
      <span class="section-kicker">校园位置 · LOCATION</span>
      <h2>昆明经济技术开发区<br />浦新路 2 号</h2>
      <p>${esc(SCHOOL.address)} · 邮编 ${esc(SCHOOL.postal)}</p>
      <div class="location-card__coords">
        <span>昆明 · 经开区</span><span>浦新路 2 号</span><em>春城</em>
      </div>
    </div>
    <div class="archive-section-head">
      <span>到校路线</span>
      <small>GETTING HERE</small>
    </div>
    <div class="travel-list">
      ${SCHOOL.travel
        .map(
          (item, index) => `
        <article class="travel-item">
          <span class="travel-item__no">${String(index + 1).padStart(2, "0")}</span>
          <h3>${esc(item.from)}</h3>
          <p>${esc(item.text)}</p>
        </article>`,
        )
        .join("")}
    </div>
    <p class="archive-small archive-note">${esc(SCHOOL.travelNote)}</p>
    <div class="source-row">
      <a href="${esc(SOURCES.location.url)}" target="_blank" rel="noopener">昆明学院官网 · 校园位置 ↗</a>
    </div>
  `;
}

function archiveSceneryHtml() {
  return `
    <div class="archive-lead-row archive-lead-row--scenery">
      <div>
        <span class="section-kicker">校园风光 · SCENERY</span>
        <h2>四时之景，<br />都在这一园里。</h2>
      </div>
      <p>以下 11 幅照片均来自昆明学院官网《校园风光》栏目，图题照录。点击任意一张可放大观看。</p>
    </div>
    <div class="gallery">
      ${SCENERY.map(
        (photo, index) => `
        <button class="gallery-item gallery-item--${index + 1}" type="button" data-gallery-index="${index}" aria-label="放大查看：${esc(photo.title)}">
          <img src="${esc(photo.src)}" alt="${esc(photo.alt)}" loading="lazy" />
          <span class="gallery-item__caption">
            <em>${String(index + 1).padStart(2, "0")}</em>
            <strong>${esc(photo.title)}</strong>
          </span>
        </button>`,
      ).join("")}
    </div>
    <div class="source-row">
      <a href="${esc(SOURCES.scenery.url)}" target="_blank" rel="noopener">昆明学院官网 · 校园风光 ↗</a>
      <span>图片已保存至本地用于本原型展示</span>
    </div>
  `;
}

function renderArchiveTab(tabId) {
  const valid = ARCHIVE_TABS.some((tab) => tab.id === tabId);
  const activeTab = valid ? tabId : "intro";
  state.archiveTab = activeTab;
  if (!dom.archiveTabs.children.length) renderArchiveTabs();
  $$("#archiveTabs [data-archive-tab]").forEach((button) => {
    const active = button.dataset.archiveTab === activeTab;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
  });
  const html = {
    intro: archiveIntroHtml,
    leaders: archiveLeadersHtml,
    identity: archiveIdentityHtml,
    map: archiveMapHtml,
    location: archiveLocationHtml,
    scenery: archiveSceneryHtml,
  }[activeTab];
  dom.archiveContent.innerHTML = html();
  dom.archiveContent.scrollTop = 0;
}

function initArchive() {
  renderArchiveTabs();
  renderArchiveTab("intro");
}

/* ---------------------------------------------------------
   Lightbox
   --------------------------------------------------------- */

function showLightbox(index) {
  state.lightboxIndex = (index + SCENERY.length) % SCENERY.length;
  const photo = SCENERY[state.lightboxIndex];
  dom.lightboxImg.src = photo.src;
  dom.lightboxImg.alt = photo.alt;
  dom.lightboxCaption.textContent = photo.title;
  dom.lightboxIndex.textContent = `${String(state.lightboxIndex + 1).padStart(2, "0")} / ${String(SCENERY.length).padStart(2, "0")}`;
  dom.lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  dom.header.inert = true;
  dom.main.inert = true;
  window.setTimeout(() => $(".lightbox__close", dom.lightbox)?.focus({ preventScroll: true }), 40);
}

function closeLightbox() {
  dom.lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
  dom.header.inert = false;
  dom.main.inert = false;
  const last = state.lightboxIndex;
  window.setTimeout(() => {
    document.querySelector(`[data-gallery-index="${last}"]`)?.focus({ preventScroll: true });
  }, 40);
}

/* ---------------------------------------------------------
   Method / sources
   --------------------------------------------------------- */

function renderMethod() {
  dom.methodSummary.innerHTML = `
    <div><strong>${METHOD.verified.length}</strong><span>组官方可核资料</span></div>
    <i></i>
    <div><strong>${METHOD.inferred.length}</strong><span>项示意推断</span></div>
    <i></i>
    <div><strong>${METHOD.todo.length}</strong><span>项待校方确认</span></div>
  `;
  const verified = METHOD.verified
    .map(
      (item, index) => `
      <article class="method-item method-item--verified">
        <span class="method-item__no">${String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.text)}</p>
          ${item.source ? `<a href="${esc(SOURCES[item.source].url)}" target="_blank" rel="noopener">${esc(SOURCES[item.source].label)} ↗</a>` : ""}
        </div>
      </article>`,
    )
    .join("");
  const inferred = METHOD.inferred
    .map(
      (item, index) => `
      <article class="method-item method-item--inferred">
        <span class="method-item__no">${String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.text)}</p>
        </div>
      </article>`,
    )
    .join("");
  const todo = METHOD.todo.map((text) => `<li>${esc(text)}</li>`).join("");
  const sourceRows = Object.entries(SOURCES)
    .filter(([, source]) => !source.type)
    .map(
      ([id, source]) => `
      <li>
        <span>${esc(source.label)}</span>
        <a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.url.replace(/^https?:\/\//, ""))} ↗</a>
        <p>${esc(source.note || "")}</p>
      </li>`,
    )
    .join("");
  const collegeRows = Object.entries(SOURCES)
    .filter(([, source]) => source.type === "college")
    .map(
      ([, source]) =>
        `<a href="${esc(source.url)}" target="_blank" rel="noopener">${esc(source.label)} <small>${esc(source.date || "")}</small> ↗</a>`,
    )
    .join("");

  dom.methodContent.innerHTML = `
    <div class="method-columns">
      <section class="method-section method-section--verified" aria-labelledby="verifiedTitle">
        <header class="method-section__head">
          <span class="method-seal" aria-hidden="true">核</span>
          <div><small>VERIFIED FROM OFFICIAL SOURCES</small><h2 id="verifiedTitle">已经核过的</h2></div>
        </header>
        <div class="method-list">${verified}</div>
      </section>
      <section class="method-section method-section--inferred" aria-labelledby="inferredTitle">
        <header class="method-section__head">
          <span class="method-seal" aria-hidden="true">拟</span>
          <div><small>SCHEMATIC / INFERRED — PLEASE CONFIRM</small><h2 id="inferredTitle">我猜的与设计化的</h2></div>
        </header>
        <div class="method-list">${inferred}</div>
      </section>
    </div>

    <section class="method-todo" aria-labelledby="todoTitle">
      <div class="method-todo__head">
        <div>
          <span class="mini-kicker">OPEN QUESTIONS FOR CAMPUS STAFF</span>
          <h2 id="todoTitle">想请校方确认的 <em>${METHOD.todo.length}</em> 件事</h2>
        </div>
        <p>这些地方我不会擅自补成“事实”。如果校方或你愿意补充资料，这个原型就能从“示意”升级为“可核”。</p>
      </div>
      <ol class="todo-list">${todo}</ol>
    </section>

    <section class="method-sources" aria-labelledby="sourcesTitle">
      <header>
        <div>
          <span class="mini-kicker">SOURCES / 资料出处</span>
          <h2 id="sourcesTitle">所有主要来源，都可以点开核对。</h2>
        </div>
        <span>资料核对日期 ${CHECKED_AT}</span>
      </header>
      <ul class="source-table">${sourceRows}</ul>
      <details class="college-source-details">
        <summary>学院师资与历史来源 · ${Object.values(SOURCES).filter((s) => s.type === "college").length} 项 <span>展开</span></summary>
        <div class="college-source-list">${collegeRows}</div>
      </details>
    </section>
  `;
}

/* ---------------------------------------------------------
   Map: directory, layers, labels
   --------------------------------------------------------- */

function shortBuildingName(b) {
  return b.labelOverride || b.name.replace("（未命名单体）", "");
}

function buildDirectory() {
  if (!CAMPUS) return [];
  const buildings = CAMPUS.buildings.map((building) => {
    const name = shortBuildingName(building);
    const category = building.category;
    const facility = building.dep || CATEGORY_LABELS[category];
    return {
      id: building.id,
      type: "building",
      name,
      category,
      categoryLabel: CATEGORY_LABELS[category] || "校园建筑",
      sub: building.dep || CATEGORY_LABELS[category] || "校园建筑",
      terms: `${name} ${building.name} ${building.dep || ""} ${CATEGORY_LABELS[category] || ""}`.toLowerCase(),
      color: CATEGORY_COLORS[category] || "#537a65",
    };
  });
  const facilities = FACILITY_DIRECTORY.map((item) => {
    const info = FACILITY_INFO[item.id] || {};
    const category = info.category || "landmark";
    return {
      id: item.id,
      type: "facility",
      name: item.name,
      category,
      categoryLabel: CATEGORY_LABELS[category] || "校园地标",
      sub: CATEGORY_LABELS[category] || "校园地标",
      terms: `${item.name} ${info.name || ""} ${info.kicker || ""} ${CATEGORY_LABELS[category] || ""}`.toLowerCase(),
      color: CATEGORY_COLORS[category] || "#5a9290",
      warn: item.id === "volleyball-courts",
    };
  });
  const entries = [...buildings, ...facilities];
  const featuredRank = new Map(FEATURED.map((id, idx) => [id, idx]));
  entries.sort((a, b) => {
    const ar = featuredRank.has(a.id) ? featuredRank.get(a.id) : 99;
    const br = featuredRank.has(b.id) ? featuredRank.get(b.id) : 99;
    if (ar !== br) return ar - br;
    const ac = CATEGORY_ORDER.indexOf(a.category);
    const bc = CATEGORY_ORDER.indexOf(b.category);
    if (ac !== bc) return ac - bc;
    return a.name.localeCompare(b.name, "zh-Hans-CN");
  });
  return entries;
}

function renderCategoryChips() {
  if (!DIRECTORY.length) {
    dom.categoryChips.innerHTML = "";
    return;
  }
  const counts = {};
  for (const entry of DIRECTORY) counts[entry.category] = (counts[entry.category] || 0) + 1;
  const chips = [
    { id: "all", label: "全部", count: DIRECTORY.length },
    ...CATEGORY_ORDER.map((id) => ({
      id,
      label: CATEGORY_LABELS[id],
      count: counts[id] || 0,
    })),
  ];
  dom.categoryChips.innerHTML = chips
    .map(
      (chip) => `
      <button type="button" data-category-filter="${chip.id}" aria-pressed="${state.directoryFilter === chip.id}">
        ${esc(chip.label)}<span>${chip.count}</span>
      </button>`,
    )
    .join("");
}

function renderDirectory() {
  if (!DIRECTORY.length) {
    dom.directoryEmpty.hidden = false;
    dom.directoryEmpty.textContent = CAMPUS
      ? "没有找到对应地点。"
      : "校园几何数据未能载入；请通过本地服务器打开本页面，或查看页面底部的说明。";
    dom.mapDirectory.innerHTML = "";
    dom.directoryCount.textContent = "—";
    return;
  }
  const query = state.searchQuery.trim().toLowerCase();
  const filtered = DIRECTORY.filter((entry) => {
    const categoryOk = state.directoryFilter === "all" || entry.category === state.directoryFilter;
    const searchOk = !query || entry.terms.includes(query);
    return categoryOk && searchOk;
  });
  dom.directoryCount.textContent = String(filtered.length).padStart(2, "0");
  dom.directoryEmpty.hidden = filtered.length > 0;
  dom.mapDirectory.innerHTML = filtered
    .map(
      (entry) => `
      <button class="dir-item${entry.id === state.selectedId ? " is-active" : ""}" type="button" data-entity="${esc(entry.id)}" style="--dot:${entry.color}">
        <span class="dir-item__dot" aria-hidden="true"></span>
        <span class="dir-item__copy">
          <strong>${esc(entry.name)}</strong>
          <small>${esc(entry.sub)}</small>
        </span>
        ${entry.warn ? `<span class="dir-item__flag">位置待核</span>` : ""}
        <span class="dir-item__arrow" aria-hidden="true">↗</span>
      </button>`,
    )
    .join("");
}

function refreshDirectoryActive() {
  $$(".dir-item", dom.mapDirectory).forEach((button) => {
    button.classList.toggle("is-active", button.dataset.entity === state.selectedId);
  });
}

function setupDirectoryControls() {
  renderCategoryChips();
  renderDirectory();
  dom.categoryChips.addEventListener("click", (event) => {
    const button = event.target.closest("[data-category-filter]");
    if (!button) return;
    state.directoryFilter = button.dataset.categoryFilter;
    renderCategoryChips();
    renderDirectory();
  });
  dom.mapSearch.addEventListener("input", () => {
    state.searchQuery = dom.mapSearch.value;
    renderDirectory();
  });
  dom.mapSearch.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      const first = dom.mapDirectory.querySelector(".dir-item");
      if (first) {
        event.preventDefault();
        first.click();
      }
    }
  });
  dom.layerToggles.addEventListener("click", (event) => {
    const button = event.target.closest("[data-layer]");
    if (!button) return;
    const on = button.getAttribute("aria-checked") !== "true";
    button.setAttribute("aria-checked", String(on));
    const layer = button.dataset.layer;
    if (layer === "labels") {
      dom.mapLabels.classList.toggle("is-hidden", !on);
      state.mapScene?.setLabelsVisible(on);
    } else {
      state.mapScene?.setLayer(layer, on);
    }
  });
}

function roofRiseFor(b) {
  if (b.roofType === "gable") return Math.min(7.2, Math.max(2.8, Math.min(b.w, b.d) * 0.17));
  if (b.roofType === "diag") return Math.min(5.5, Math.max(2.4, Math.min(b.w, b.d) * 0.12));
  return 0;
}

function buildingLabelY(b) {
  return 0.86 + Math.max(7.5, b.h * 1.4) + roofRiseFor(b) + 9 + (b.id === "boya" ? 4 : 0);
}

function centroidOf(points) {
  const sum = points.reduce((acc, point) => [acc[0] + point[0], acc[1] + point[1]], [0, 0]);
  return [sum[0] / points.length, sum[1] / points.length];
}

function buildLabelConfig() {
  if (!CAMPUS) return [];
  const labels = [];
  const byId = (id) => CAMPUS.buildings.find((b) => b.id === id);
  const addBuilding = (id, text, minZoom, priority, extra = {}) => {
    const b = byId(id);
    if (!b) return;
    labels.push({
      id,
      text,
      x: b.x,
      y: buildingLabelY(b),
      z: b.z,
      minZoom,
      priority,
      layer: "buildings",
      ...extra,
    });
  };
  addBuilding("library", "图书馆", 0.88, 1);
  addBuilding("boya", "博雅楼", 0.88, 2);
  addBuilding("bouxue", "博学楼", 0.9, 3);
  addBuilding("gym-main", "综合馆", 0.9, 4);
  addBuilding("music", "音乐楼", 1.22, 18);
  addBuilding("art", "美术楼", 1.22, 19);
  addBuilding("medical", "医学楼", 1.28, 20);
  addBuilding("agriculture", "农学楼", 1.28, 21);
  addBuilding("boshi-3", "博识楼 3 幢", 1.42, 28);
  addBuilding("weizhen-2", "惟真楼 2 幢", 1.42, 29);
  addBuilding("weishi-1", "惟实楼 1 幢", 1.42, 30);
  addBuilding("weixing-1", "惟行楼 1 幢", 1.42, 31);
  addBuilding("bowen-1", "博文楼 1 幢", 1.42, 32);
  addBuilding("student-apartment", "学生公寓", 1.52, 34);
  addBuilding("runze-10", "润泽苑", 1.52, 35);
  addBuilding("chengming-5", "澄明苑", 1.52, 36);

  const ting = CAMPUS.lakes.find((lake) => lake.id === "lake-tingxin");
  const run = CAMPUS.lakes.find((lake) => lake.id === "lake-runxin");
  if (ting) {
    const c = centroidOf(ting.pts);
    labels.push({ id: "lake-tingxin", text: "听心湖", x: c[0], y: 7, z: c[1], minZoom: 0.88, priority: 6, layer: "water" });
  }
  if (run) {
    const c = centroidOf(run.pts);
    labels.push({ id: "lake-runxin", text: "润心湖", x: c[0], y: 7, z: c[1], minZoom: 1.25, priority: 17, layer: "water" });
  }
  labels.push(
    { id: "nie-ear-square", text: "聂耳广场", x: -54.3, y: 8, z: -4.5, minZoom: 0.92, priority: 5, layer: "sports" },
    { id: "stadium-main", text: "田径运动场", x: 304.7, y: 10, z: 205.8, minZoom: 0.88, priority: 7, layer: "sports" },
    { id: "basketball-courts", text: "室外篮球场", x: 305, y: 8, z: 319, minZoom: 0.93, priority: 22, layer: "sports" },
    { id: "volleyball-courts", text: "排球场 · 示意", x: 234, y: 10, z: 97.5, minZoom: 0.95, priority: 40, layer: "sports", warn: true },
    { id: "stadium-south", text: "南侧田径场", x: 220.2, y: 10, z: 452, minZoom: 1.8, priority: 41, layer: "sports" },
    { id: "gate-south", text: "南门", x: -66.3, y: 20, z: 696.8, minZoom: 1.2, priority: 23, layer: "buildings" },
    { id: "gate-west", text: "西门", x: -540.3, y: 20, z: -1.4, minZoom: 1.72, priority: 42, layer: "buildings" },
    { id: "gate-north", text: "北门", x: -107.6, y: 20, z: -587.7, minZoom: 1.72, priority: 43, layer: "buildings" },
    { id: "hill", text: "观物山", x: -75, y: 44, z: 324.5, minZoom: 1.74, priority: 44, layer: "greens" },
    { id: "statue", text: "聂耳雕像", x: -6, y: 31, z: -0.8, minZoom: 1.9, priority: 45, layer: "buildings" },
  );
  return labels;
}

function setSidebarOpen(open) {
  state.sidebarOpen = open;
  dom.mapWorkspace.classList.toggle("sidebar-open", open);
  dom.mobilePanelBtn?.setAttribute("aria-expanded", String(open));
  dom.sidebarScrim.tabIndex = open ? 0 : -1;
}

function closeSidebar() {
  setSidebarOpen(false);
}

/* ---------------------------------------------------------
   2D compatibility map (used automatically when WebGL is unavailable)
   --------------------------------------------------------- */

function flatPoints(points) {
  return points.map(([x, z]) => `${Math.round(x * 10) / 10},${Math.round(z * 10) / 10}`).join(" ");
}

function flatTransform(x, z, rot = 0) {
  return `translate(${x} ${z})${rot ? ` rotate(${rot})` : ""}`;
}

function buildFlatMapSvg() {
  if (!CAMPUS) return "";
  const data = CAMPUS;
  const greenPalette = ["#a8bd91", "#9fb789", "#b0c399", "#9aaf87", "#abc091"];
  const parts = [];
  parts.push(`<polygon class="flat-boundary" points="${flatPoints(data.boundary)}"></polygon>`);
  data.greens.forEach((green, index) => {
    if (green.pts.length < 3) return;
    parts.push(`<polygon class="flat-green" fill="${greenPalette[index % greenPalette.length]}" points="${flatPoints(green.pts)}"></polygon>`);
  });
  data.lakes.forEach((lake) => {
    const entity = lake.named ? ` data-entity="${lake.id}" tabindex="0" role="button" aria-label="${esc(lake.name)}"` : "";
    parts.push(`<polygon class="flat-water${lake.named ? " flat-interactive" : ""}"${entity} fill="#4c968d" points="${flatPoints(lake.pts)}"></polygon>`);
  });
  data.roads.forEach((road) => {
    parts.push(`<polyline class="flat-road flat-road--${road.kind}" points="${flatPoints(road.pts)}" stroke-width="${road.w}"></polyline>`);
  });
  data.tracks.forEach((track) => {
    if (track.kind === "stadium") {
      parts.push(`
        <g class="flat-sport flat-interactive" data-entity="${track.id}" tabindex="0" role="button" aria-label="田径运动场" transform="${flatTransform(track.x, track.z, track.rot || 0)}">
          <rect x="${-track.w / 2}" y="${-track.d / 2}" width="${track.w}" height="${track.d}" rx="${track.d * 0.46}" fill="#b45b4d"></rect>
          <rect x="${-track.w / 2 + 13}" y="${-track.d / 2 + 13}" width="${track.w - 26}" height="${track.d - 26}" rx="${track.d * 0.39}" fill="#89a975"></rect>
          <path d="M0 ${-track.d / 2 + 28}V${track.d / 2 - 28}" stroke="#f7f1df" stroke-width="1.6" fill="none"></path>
          <circle r="${track.d * 0.14}" fill="none" stroke="#f7f1df" stroke-width="1.6"></circle>
        </g>`);
    } else if (track.kind === "basket") {
      parts.push(`<rect class="flat-court" x="${-track.w / 2}" y="${-track.d / 2}" width="${track.w}" height="${track.d}" rx="1.4" fill="#3f7e87" transform="${flatTransform(track.x, track.z, track.rot || 0)}"></rect>`);
    } else if (track.kind === "tennis") {
      parts.push(`<rect class="flat-court" x="${-track.w / 2}" y="${-track.d / 2}" width="${track.w}" height="${track.d}" rx="1" fill="#a5624f" transform="${flatTransform(track.x, track.z, track.rot || 0)}"></rect>`);
    }
  });
  data.volleyball.forEach((court) => {
    parts.push(`<rect class="flat-court flat-court--guess" x="${-court.w / 2}" y="${-court.d / 2}" width="${court.w}" height="${court.d}" rx="1.4" fill="#3e8982" stroke="#f0d294" stroke-width="2" stroke-dasharray="5 4" transform="${flatTransform(court.x, court.z, court.rot || 0)}"></rect>`);
  });
  const plaza = data.tracks.find((track) => track.kind === "plaza");
  if (plaza) {
    parts.push(`<g class="flat-plaza flat-interactive" data-entity="nie-ear-square" tabindex="0" role="button" aria-label="聂耳广场" transform="${flatTransform(plaza.x, plaza.z, plaza.rot || 0)}">
      <rect x="${-plaza.w / 2}" y="${-plaza.d / 2}" width="${plaza.w}" height="${plaza.d}" rx="3" fill="#d9ccb4" stroke="#f2ead7" stroke-width="1.7"></rect>
      <circle r="27" fill="none" stroke="#9b8062" stroke-width="1.5" opacity=".62"></circle>
      <circle r="9" fill="#bb8f61" opacity=".62"></circle>
    </g>`);
  }
  data.buildings.forEach((building) => {
    const name = shortBuildingName(building);
    const isRound = building.shape === "round";
    const fill = building.category === "living" ? "#d9ccb4" : building.roof || "#a9b4ac";
    const shape = isRound
      ? `<ellipse cx="${building.x}" cy="${building.z}" rx="${building.w / 2}" ry="${building.d / 2}" fill="${fill}"></ellipse>`
      : `<g transform="${flatTransform(building.x, building.z, building.rot || 0)}"><rect x="${-building.w / 2}" y="${-building.d / 2}" width="${building.w}" height="${building.d}" rx="1.4" fill="${fill}"></rect></g>`;
    parts.push(`<g class="flat-building" data-entity="${building.id}" tabindex="0" role="button" aria-label="${esc(name)}"><title>${esc(name)}</title>${shape}</g>`);
  });
  // Landmark markers: hill, statue and gates.
  parts.push(`<g class="flat-landmark flat-interactive" data-entity="hill" tabindex="0" role="button" aria-label="观物山">
    <ellipse cx="-75" cy="324.5" rx="49" ry="43" fill="#9fb386" stroke="#849b73" stroke-width="1.6"></ellipse>
    <ellipse cx="-75" cy="324.5" rx="24" ry="21" fill="#b9c7a1" opacity=".78"></ellipse>
  </g>`);
  parts.push(`<g class="flat-landmark flat-interactive" data-entity="statue" tabindex="0" role="button" aria-label="聂耳雕像">
    <circle cx="-6" cy="-0.8" r="6.4" fill="#9d5a42" stroke="#f1e2c3" stroke-width="2"></circle>
  </g>`);
  data.gates.forEach((gate) => {
    parts.push(`<g class="flat-landmark flat-interactive" data-entity="${gate.id}" tabindex="0" role="button" aria-label="${esc(gate.name)}">
      <rect x="${gate.x - 13}" y="${gate.z - 5}" width="26" height="10" rx="2" fill="#395f52"></rect>
      <circle cx="${gate.x - 10}" cy="${gate.z}" r="4.4" fill="#d7c7a8"></circle>
      <circle cx="${gate.x + 10}" cy="${gate.z}" r="4.4" fill="#d7c7a8"></circle>
    </g>`);
  });

  const labels = [
    ["图书馆", -55, 145],
    ["博雅楼", -60, 480],
    ["博学楼", -421, -270],
    ["综合馆", 497, 310],
    ["田径运动场", 305, 178],
    ["听心湖", 202, -36],
    ["聂耳广场", -54, -32],
  ];
  labels.forEach(([text, x, z]) => {
    parts.push(`<text class="flat-label" x="${x}" y="${z}" text-anchor="middle">${text}</text>`);
  });
  return `<div class="flat-map" aria-label="昆明学院洋浦校区二维示意图"><svg viewBox="-590 -660 1180 1415" role="group" aria-label="昆明学院洋浦校区二维示意图，建筑与地标可点击"><g role="presentation">${parts.join("")}</g></svg></div>`;
}

function syncFlatSelection() {
  if (!state.flatFallback) return;
  $$("[data-entity]", dom.mapCanvas).forEach((node) => {
    node.classList.toggle("is-selected", node.dataset.entity === state.selectedId);
  });
}

function showFlatFallback(error) {
  state.flatFallback = true;
  dom.mapStage.classList.add("is-flat-fallback");
  dom.mapWorkspace.classList.add("is-flat-fallback");
  dom.mapLabels.hidden = true;
  dom.mapLoading.hidden = true;
  dom.mapCanvas.removeAttribute("aria-hidden");
  if (!CAMPUS) return;
  dom.mapCanvas.innerHTML =
    `<div class="flat-map-notice" role="status"><b>2D 兼容模式</b><span>当前浏览器未启用 WebGL，已自动切换为二维校园示意图；建筑仍可点击查看资料。</span></div>` +
    buildFlatMapSvg();
  const stageTag = dom.mapStage.querySelector(".stage-tag");
  if (stageTag) stageTag.innerHTML = `<span class="stage-tag__dot"></span>YANGPU / 2D COMPATIBILITY MAP`;
  $$("[data-entity]", dom.mapCanvas).forEach((node) => {
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectEntity(node.dataset.entity, { source: "canvas", focus: false });
      }
    });
  });
  syncFlatSelection();
  console.warn("3D 沙盘不可用，已启用 2D 兼容地图：", error);
}

/* ---------------------------------------------------------
   Map scene lifecycle
   --------------------------------------------------------- */

async function ensureMapScene() {
  if (state.mapScene) return state.mapScene;
  if (state.mapError) throw new Error("地图场景此前初始化失败");
  if (!state.mapScenePromise) {
    state.mapScenePromise = new Promise((resolve, reject) => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          try {
            if (!CAMPUS) throw new Error("校园几何数据未成功载入");
            const labels = buildLabelConfig();
            const scene = new CampusScene({
              container: dom.mapCanvas,
              labelLayer: dom.mapLabels,
              data: CAMPUS,
              labels,
              onSelect: (id, source) => {
                if (!id) {
                  if (source === "canvas") closeDetail();
                  return;
                }
                selectEntity(id, {
                  source: source === "label" ? "label" : "canvas",
                  focus: true,
                });
              },
              onHover: () => {},
            });
            state.mapScene = scene;
            // Honour toggles changed while the scene was still loading.
            for (const button of $$("[data-layer]", dom.layerToggles)) {
              const on = button.getAttribute("aria-checked") === "true";
              const layer = button.dataset.layer;
              if (layer === "labels") {
                scene.setLabelsVisible(on);
                dom.mapLabels.classList.toggle("is-hidden", !on);
              } else if (!on) {
                scene.setLayer(layer, false);
              }
            }
            dom.mapLoading.hidden = true;
            scene.resize();
            resolve(scene);
          } catch (error) {
            state.mapError = true;
            reject(error);
          }
        });
      });
    });
    state.mapScenePromise.catch((error) => {
      console.error("3D 沙盘初始化失败：", error);
      showFlatFallback(error);
    });
  }
  return state.mapScenePromise;
}

async function enterMap(param = "") {
  if (param && !state.pendingSelect) {
    const isBuilding = CAMPUS?.buildings.some((b) => b.id === param);
    const isFacility = !!FACILITY_INFO[param];
    if (isBuilding || isFacility) state.pendingSelect = param;
  }
  try {
    const scene = await ensureMapScene();
    if (state.view !== "map") return;
    scene.setActive(true);
    scene.resize();
    startCompass();
    if (state.pendingSelect) {
      const id = state.pendingSelect;
      state.pendingSelect = null;
      selectEntity(id, { source: "route", focus: true });
    }
  } catch {
    // WebGL may be unavailable: the 2D compatibility map has been shown.
    if (state.view === "map" && state.pendingSelect) {
      const id = state.pendingSelect;
      state.pendingSelect = null;
      selectEntity(id, { source: "route", focus: false });
    }
  }
}

function startCompass() {
  stopCompass();
  const update = () => {
    if (state.view !== "map" || !state.mapScene) return;
    const angle = state.mapScene.getNorthAngle?.() ?? 0;
    if (dom.compassArrow) dom.compassArrow.style.transform = `rotate(${angle}deg)`;
  };
  update();
  state.compassTimer = window.setInterval(update, 120);
}

function stopCompass() {
  if (state.compassTimer) {
    window.clearInterval(state.compassTimer);
    state.compassTimer = 0;
  }
}

/* ---------------------------------------------------------
   Map: detail panel
   --------------------------------------------------------- */

function stateBadge(stateKey) {
  const info = CONFIDENCE[stateKey] || CONFIDENCE.unknown;
  return `<span class="status-badge status-badge--${info.tone}" title="${esc(info.help)}">${esc(info.label)}</span>`;
}

function factBlock(no, title, text, stateKey, note = "", extraClass = "") {
  return `
    <section class="fact-card ${extraClass}">
      <header class="fact-card__head">
        <span class="fact-card__no">${no}</span>
        <h3>${esc(title)}</h3>
        ${stateBadge(stateKey)}
      </header>
      <p class="fact-card__text">${esc(text)}</p>
      ${note ? `<p class="fact-card__note">${esc(note)}</p>` : ""}
    </section>
  `;
}

function buildingDetailHtml(building) {
  const story = getBuildingStory(building);
  const displayName = shortBuildingName(building);
  const categoryLabel = CATEGORY_LABELS[building.category] || "校园建筑";
  const linkedCollege = COLLEGES.find((college) => college.buildingId === building.id);
  const nameNote = story.nameNote;
  const year = story.year;
  const fnTitle = building.category === "academic" ? "主要教学功能" : "主要用途";

  return `
    <div class="detail-top">
      <span class="detail-type">${esc(categoryLabel)} <i>/</i> ${esc(building.phase === "phase1" ? "一期改扩建" : building.phase === "phase2" ? "二期改扩建" : "校园建筑")}</span>
      <button class="detail-close" type="button" data-action="close-detail" aria-label="关闭地点详情">×</button>
    </div>
    <p class="detail-kicker">YANGPU · CAMPUS BUILDING</p>
    <h2 class="detail-title">${esc(displayName)}</h2>
    ${nameNote ? `<p class="detail-name-note">${esc(nameNote)}</p>` : ""}
    <div class="detail-tags">
      <span>${esc(categoryLabel)}</span>
      ${building.dep ? `<span>官方标签：${esc(building.dep)}</span>` : ""}
      <span>${esc(building.phase === "phase1" ? "一期项目清单" : building.phase === "phase2" ? "二期项目清单" : "公开地图具名楼宇")}</span>
    </div>

    ${story.image ? `
      <figure class="detail-figure">
        <img src="${esc(story.image)}" alt="${esc(displayName)}官方实景照片" loading="lazy" />
        <figcaption>${esc(story.imageCaption)}</figcaption>
      </figure>` : ""}

    <div class="detail-intro-strip">
      <span class="detail-intro-strip__label">这座楼，先看这三件事</span>
      <div class="detail-intro-strip__line"></div>
      <span class="detail-intro-strip__note">事实与猜测分开标注</span>
    </div>

    ${factBlock("01", "建筑构造", story.st.text, story.st.state, story.st.note)}
    ${factBlock("02", "什么时候建造", year.label, year.state, year.note)}
    ${factBlock("03", fnTitle, story.fn.text, story.fn.state)}

    ${story.areaText ? `
      <div class="detail-area">
        <span>基建档案</span>
        <p>${esc(story.areaText)}</p>
        <small>面积数字为官方改扩建项目公示口径，不是本页模型实测。</small>
      </div>` : ""}

    ${story.st.state === "inferred" ? `
      <div class="detail-schematic" aria-label="体量示意">
        <div class="detail-schematic__draw" aria-hidden="true">
          <i></i><i></i><i></i><i></i><i></i><i></i>
        </div>
        <div>
          <strong>重新绘制的体量，不是施工图</strong>
          <p>官方地图给出的平面尺度与高度被用来摆放体块；立面窗格、楼层分格与屋顶细节只是视觉表现。</p>
        </div>
      </div>` : ""}

    <div class="detail-actions">
      <button class="button button--small button--ghost" type="button" data-action="refocus">
        <span aria-hidden="true">◎</span> 重新居中
      </button>
      ${linkedCollege ? `
        <button class="button button--small button--dark" type="button" data-nav="colleges" data-college="${esc(linkedCollege.id)}">
          查看${esc(linkedCollege.name)} <span aria-hidden="true">→</span>
        </button>` : ""}
    </div>

    <div class="detail-sources">
      <span>资料来源</span>
      <div>${relevantSourcesHtml(story.sourceIds)}</div>
    </div>

    <p class="detail-footnote">
      位置与平面外廓来自官方数字孪生地图；本页 3D 场景为示意重建。逐栋内部构造、具体年份等请点开“资料与猜测”查看边界，或以校方确认件为准。
    </p>
  `;
}

function facilityDetailHtml(info) {
  return `
    <div class="detail-top">
      <span class="detail-type">${esc(CATEGORY_LABELS[info.category] || "校园地标")} <i>/</i> 场地与地标</span>
      <button class="detail-close" type="button" data-action="close-detail" aria-label="关闭地点详情">×</button>
    </div>
    <p class="detail-kicker">${esc(info.kicker || "YANGPU · LANDMARK")}</p>
    <h2 class="detail-title">${esc(info.name)}</h2>
    ${info.image ? `
      <figure class="detail-figure">
        <img src="${esc(info.image)}" alt="${esc(info.name)}官方实景照片" loading="lazy" />
        <figcaption>${esc(info.imageCaption || "")}</figcaption>
      </figure>` : ""}
    <p class="detail-lead">${esc(info.lead)}</p>
    ${(info.blocks || [])
      .map(
        (block, index) =>
          factBlock(
            String(index + 1).padStart(2, "0"),
            block.label,
            block.text,
            block.state,
          ),
      )
      .join("")}
    <div class="detail-actions">
      <button class="button button--small button--ghost" type="button" data-action="refocus">
        <span aria-hidden="true">◎</span> 重新居中
      </button>
    </div>
    <div class="detail-sources">
      <span>资料来源</span>
      <div>${relevantSourcesHtml(info.sourceIds || [])}</div>
    </div>
    <p class="detail-footnote">这是对官方公开地图与文字的示意性整理。户外场地的开放安排、现场标识和实际尺寸请以校方为准。</p>
  `;
}

function renderDetailContent(id) {
  const building = CAMPUS?.buildings.find((b) => b.id === id);
  if (building) return buildingDetailHtml(building);
  const facility = FACILITY_INFO[id];
  if (facility) return facilityDetailHtml(facility);
  return "";
}

function selectEntity(id, { source = "directory", focus = true } = {}) {
  if (!id) {
    closeDetail();
    return;
  }
  if (!CAMPUS && !FACILITY_INFO[id]) return;
  const html = renderDetailContent(id);
  if (!html) return;
  state.selectedId = id;
  dom.detailContent.innerHTML = html;
  dom.detailPanel.hidden = false;
  dom.detailPanel.scrollTop = 0;
  dom.mapWorkspace.classList.add("has-detail");
  dom.stageHint.classList.add("is-hidden");
  state.mapScene?.setSelected(id);
  if (state.flatFallback) syncFlatSelection();
  refreshDirectoryActive();
  if (source === "directory" && window.matchMedia("(max-width: 900px)").matches) {
    setSidebarOpen(false);
  }
  window.requestAnimationFrame(() => {
    state.mapScene?.resize();
    window.requestAnimationFrame(() => {
      if (state.selectedId !== id) return;
      if (focus) state.mapScene?.focusObject(id);
      if (source === "label" || source === "directory") {
        dom.detailPanel.focus({ preventScroll: true });
      }
    });
  });
  if (id === "volleyball-courts") {
    announce("已打开排球场资料。注意：四片场地的位置为示意，待校方确认。");
  }
}

function closeDetail({ restoreFocus = false } = {}) {
  if (!state.selectedId && dom.detailPanel.hidden) return;
  const previous = state.selectedId;
  state.selectedId = null;
  dom.detailPanel.hidden = true;
  dom.mapWorkspace.classList.remove("has-detail");
  dom.detailContent.innerHTML = "";
  dom.stageHint.classList.remove("is-hidden");
  state.mapScene?.setSelected(null);
  if (state.flatFallback) syncFlatSelection();
  refreshDirectoryActive();
  window.requestAnimationFrame(() => state.mapScene?.resize());
  if (restoreFocus && previous) {
    const item = dom.mapDirectory.querySelector(`[data-entity="${CSS.escape(previous)}"]`);
    item?.focus({ preventScroll: true });
  }
}

function initMapUI() {
  setupDirectoryControls();
  dom.mobilePanelBtn.addEventListener("click", () => setSidebarOpen(true));
  dom.sidebarClose.addEventListener("click", closeSidebar);
  dom.sidebarScrim.addEventListener("click", closeSidebar);
  dom.zoomIn.addEventListener("click", () => state.mapScene?.zoomBy(1.26));
  dom.zoomOut.addEventListener("click", () => state.mapScene?.zoomBy(1 / 1.26));
  dom.resetView.addEventListener("click", () => {
    state.mapScene?.resetView();
  });
}

/* ---------------------------------------------------------
   Global events
   --------------------------------------------------------- */

function isEditableElement(target) {
  if (!(target instanceof Element)) return false;
  return !!target.closest("input, textarea, select, [contenteditable='true']");
}

function handleGlobalClick(event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const navButton = target.closest("[data-nav]");
  if (navButton) {
    event.preventDefault();
    const view = navButton.dataset.nav;
    if (view === "archive") {
      const explicitTab = navButton.dataset.archiveTab;
      navigate("archive", { tab: explicitTab || state.archiveTab || "intro" });
    } else if (view === "colleges" && navButton.dataset.college) {
      navigate("colleges", { college: navButton.dataset.college });
    } else {
      navigate(view);
    }
    return;
  }

  const archiveTab = target.closest("[data-archive-tab]:not([data-nav])");
  if (archiveTab) {
    event.preventDefault();
    navigate("archive", { tab: archiveTab.dataset.archiveTab });
    return;
  }

  const entityButton = target.closest("[data-entity]");
  if (entityButton) {
    event.preventDefault();
    selectEntity(entityButton.dataset.entity, { source: "directory", focus: true });
    return;
  }

  const preset = target.closest("[data-preset]");
  if (preset) {
    if (state.selectedId) closeDetail();
    state.mapScene?.setPreset(preset.dataset.preset);
    return;
  }

  const gallery = target.closest("[data-gallery-index]");
  if (gallery) {
    showLightbox(Number(gallery.dataset.galleryIndex));
    return;
  }

  const buildingLink = target.closest("[data-goto-building]");
  if (buildingLink) {
    event.preventDefault();
    state.pendingSelect = buildingLink.dataset.gotoBuilding;
    navigate("map");
    return;
  }

  const collegeButton = target.closest("[data-college]");
  if (collegeButton) {
    if (state.view !== "colleges") {
      navigate("colleges", { college: collegeButton.dataset.college });
    } else {
      navigate("colleges", { college: collegeButton.dataset.college });
    }
    return;
  }

  const actionButton = target.closest("[data-action]");
  if (actionButton) {
    const action = actionButton.dataset.action;
    if (action === "close-detail") {
      closeDetail({ restoreFocus: true });
    } else if (action === "refocus") {
      if (state.selectedId) state.mapScene?.focusObject(state.selectedId);
    } else if (action === "close-reader") {
      navigate("colleges");
    } else if (action === "lightbox-close") {
      closeLightbox();
    }
  }
}

function handleKeydown(event) {
  const lightboxOpen = !dom.lightbox.hidden;
  if (lightboxOpen) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showLightbox(state.lightboxIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showLightbox(state.lightboxIndex + 1);
    }
    return;
  }

  if (event.key === "Escape" && state.selectedCollege) {
    event.preventDefault();
    navigate("colleges");
    return;
  }

  if (state.view === "map") {
    if (event.key === "/" && !isEditableElement(event.target)) {
      event.preventDefault();
      if (state.sidebarOpen || window.innerWidth > 900) dom.mapSearch.focus();
      return;
    }
    if (event.key === "Escape") {
      if (document.activeElement === dom.mapSearch && dom.mapSearch.value) {
        dom.mapSearch.value = "";
        state.searchQuery = "";
        renderDirectory();
        return;
      }
      if (state.selectedId) {
        closeDetail({ restoreFocus: true });
        return;
      }
      if (state.sidebarOpen) {
        closeSidebar();
        return;
      }
    }
  }
}

function bindGlobalEvents() {
  dom.enterButton.addEventListener("click", () => {
    navigate("overview");
  });
  dom.skipWait.addEventListener("click", revealChoices);
  document.addEventListener("click", handleGlobalClick);
  document.addEventListener("keydown", handleKeydown);
  window.addEventListener("hashchange", applyRoute);
  dom.lightboxPrev.addEventListener("click", () => showLightbox(state.lightboxIndex - 1));
  dom.lightboxNext.addEventListener("click", () => showLightbox(state.lightboxIndex + 1));
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900 && state.sidebarOpen) closeSidebar();
  });
}

/* ---------------------------------------------------------
   Start
   --------------------------------------------------------- */

async function boot() {
  loadCampus();
  renderCollegeGrid();
  initArchive();
  renderMethod();
  bindGlobalEvents();
  initMapUI();
  applyRoute();
  document.body.dataset.appReady = "1";
  window.dispatchEvent(new CustomEvent("yangpu:ready"));
}

boot().catch((error) => {
  console.error("页面初始化失败：", error);
  document.body.insertAdjacentHTML(
    "afterbegin",
    `<div class="boot-error">页面初始化失败：${esc(error.message || error)}。请刷新重试，或通过本地服务器打开。</div>`,
  );
});
