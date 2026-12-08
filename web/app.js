

"use strict";

const $ = (id) => document.getElementById(id);

const el = {
  input: $("url-input"),
  clear: $("clear-btn"),
  paste: $("paste-btn"),
  metaLine: $("url-hint"),
  metaCard: $("meta-card"),
  metaCover: $("meta-cover"),
  metaType: $("meta-type"),
  metaName: $("meta-name"),
  metaCount: $("meta-count"),
  metaTag: $("meta-tag"),
  statusDot: $("status-indicator"),
  statusText: $("status-text"),
  globalProgress: $("global-progress"),
  globalProgressFill: $("global-progress-fill"),
  globalProgressLabel: $("global-progress-label"),
  globalProgressValue: $("global-progress-value"),
  downloadBtn: $("download-btn"),
  downloadLabel: $("download-label"),
  downloadLoader: $("download-btn") ? $("download-btn").querySelector(".btn__loader") : null,
  stopBtn: $("stop-btn"),
  settingsToggle: $("settings-toggle"),
  themeToggle: $("theme-toggle"),
  settingsPanel: $("settings-panel"),
  settingsBackdrop: $("settings-backdrop"),
  settingsDrawer: $("settings-drawer"),
  settingsClose: $("settings-close"),
  formatHidden: $("format"),
  qualityHidden: $("quality"),
  tracknum: $("tracknum"),
  trackList: $("track-list"),
  trackEmpty: $("track-empty"),
  countBadge: $("count-badge"),
  tracksPanel: $("tracks-panel"),
  tracksBody: $("tracks-body"),
  tracksToggle: $("tracks-toggle"),
  downloadsPanel: $("downloads-panel"),
  downloadsList: $("downloads-list"),
  downloadZip: $("download-zip"),
  toastContainer: $("toast-container"),
  webNotice: $("web-notice"),
  wmEnabled: $("wm-enabled"),
  wmOptions: $("wm-options"),
  wmText: $("wm-text"),
  wmPosition: $("wm-position"),
  wmVolume: $("wm-volume"),
  wmVolumeLabel: $("wm-volume-label"),
  wmEcho: $("wm-effect-echo"),
  wmReverb: $("wm-effect-reverb"),
  wmDeep: $("wm-effect-deep"),
  wmRadio: $("wm-effect-radio"),
  wmVoice: $("wm-voice"),
  wmPreview: $("wm-preview"),
  wmPreviewLabel: $("wm-preview-label"),
  wmPreviewLoader: $("wm-preview") ? $("wm-preview").querySelector(".btn__loader") : null,
  wmRepeatEvery: $("wm-repeat-every"),
  wmRepeatCount: $("wm-repeat-count"),
  formatGrid: $("format-grid"),
  qualitySelector: $("quality-selector"),
  modeSwitch: $("mode-switch"),
  modeLink: $("mode-link"),
  modeSearch: $("mode-search"),
  urlWrapper: $("url-wrapper"),
  searchWrapper: $("search-wrapper"),
  searchInput: $("search-input"),
  searchClear: $("search-clear"),
  searchPanel: $("search-panel"),
  searchResults: $("search-results"),
  searchStatus: $("search-status"),
  searchEmpty: $("search-empty"),
  searchRecent: $("search-recent"),
  searchClose: $("search-close"),
  composerHint: $("composer-hint"),
  summaryFormat: $("summary-format"),
  summaryQuality: $("summary-quality"),
  summaryWatermark: $("summary-watermark"),
  summaryTracknum: $("summary-tracknum"),
  summarySettings: $("summary-settings"),
  tipSearch: $("tip-search"),
  flowToggle: $("flow-toggle"),
  flowPanel: $("flow-panel"),
  flowChatInput: $("flow-chat-input"),
  flowSendBtn: $("flow-send-btn"),
  flowVoiceBtn: $("flow-voice-btn"),
  flowChatMessages: $("flow-chat-messages"),
  flowCandidates: $("flow-candidates"),
  flowCandidatesList: $("flow-candidates-list"),
  flowSuggestions: $("flow-suggestions"),
  flowCancelBtn: $("flow-cancel-btn"),
  flowClose: $("flow-close"),
  mobileFlowBtn: $("mobile-flow-btn"),
  mobileUserBtn: $("mobile-user-btn"),
  userToggle: $("user-toggle"),
  userMenu: $("user-menu"),
  userMenuName: $("user-menu-name"),
  userMenuEmail: $("user-menu-email"),
  userMenuGuest: $("user-menu-guest"),
  userMenuAuthed: $("user-menu-authed"),
  userLoginBtn: $("user-login-btn"),
  userRegisterBtn: $("user-register-btn"),
  userHistoryBtn: $("user-history-btn"),
  userLogoutBtn: $("user-logout-btn"),
  authModal: $("auth-modal"),
  authModalBackdrop: $("auth-modal-backdrop"),
  authModalClose: $("auth-modal-close"),
  authTabLogin: $("auth-tab-login"),
  authTabRegister: $("auth-tab-register"),
  authPanelLogin: $("auth-panel-login"),
  authPanelRegister: $("auth-panel-register"),
  authPanelVerify: $("auth-panel-verify"),
  authLoginForm: $("auth-login-form"),
  authRegisterForm: $("auth-register-form"),
  authLoginToggle: $("auth-login-toggle"),
  authRegisterToggle: $("auth-register-toggle"),
  verifyEmailDisplay: $("verify-email-display"),
  otpInputs: $("otp-inputs"),
  verifySubmit: $("verify-submit"),
  verifyResend: $("verify-resend"),
  resendCountdown: $("resend-countdown"),
};

function getApi() {
  return (window.pywebview && window.pywebview.api) || null;
}

function isHttpMode() {
  return !(window.pywebview && window.pywebview.api);
}

const API_BASE = String(window.AUDIOFLOW_API_BASE || "").replace(/\/+$/, "");
const API_TOKEN = String(window.AUDIOFLOW_API_TOKEN || "");
const LOCAL_HOST = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const SPOTIFY_RE = /(?:open\.spotify\.com\/(?:intl-[a-z]{2,}\/)?|spotify:)(?:playlist|track|album)[/:]/i;
const DEEZER_RE = /^deezer:(track|album|playlist):\d{1,20}$/;

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ESC[c]);
}

function sessionId() {
  const key = "audioflow.session";
  let sid = "";
  try { sid = localStorage.getItem(key) || ""; } catch { }
  if (!sid) {
    sid = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    try { localStorage.setItem(key, sid); } catch { }
  }
  return sid;
}

function apiHeaders(extra) {
  const headers = Object.assign({}, extra || {});
  headers["X-AudioFlow-Session"] = sessionId();
  // Prioridade: JWT do usuario logado. Se nao houver, usa o API_TOKEN do servidor.
  const userToken = getToken();
  if (userToken) {
    headers["Authorization"] = "Bearer " + userToken;
  } else if (API_TOKEN) {
    headers["Authorization"] = "Bearer " + API_TOKEN;
  }
  return headers;
}

function apiUrl(path) {
  return (LOCAL_HOST ? "" : API_BASE) + path;
}

function fileUrl(path) {
  const url = apiUrl(path);
  if (!API_TOKEN) return url;
  return url + (url.includes("?") ? "&" : "?") + "token=" + encodeURIComponent(API_TOKEN);
}

async function fetchJson(path, options = {}, timeoutMs = 90000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(apiUrl(path), { ...options, signal: controller.signal });
    let data = null;
    try { data = await response.json(); } catch { data = null; }
    if (!response.ok) {
      const message =
        (data && (data.error || data.detail)) ||
        (response.status === 502 || response.status === 503
          ? "Servidor acordando… tente novamente em instantes."
          : "Servidor indisponível (HTTP " + response.status + ").");
      throw new Error(message);
    }
    return data;
  } catch (error) {
    if (error && error.name === "AbortError") {
      throw new Error("O servidor demorou para responder. Tente novamente.");
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

async function httpCall(method, ...args) {
  const data = await fetchJson("/api/call", {
    method: "POST",
    headers: apiHeaders({ "Content-Type": "application/json" }),
    body: JSON.stringify({ method, args }),
  });
  if (!data || !data.ok) throw new Error((data && data.error) || "Erro no app.");
  return data.result;
}

function callApi(method, ...args) {
  const api = getApi();
  if (api && typeof api[method] === "function") return Promise.resolve(api[method](...args));
  if (isHttpMode()) return httpCall(method, ...args);
  return Promise.reject(new Error("Bridge com o app indisponível."));
}

function callApiTimeout(method, timeoutMs, ...args) {
  return Promise.race([
    callApi(method, ...args),
    new Promise((_, reject) => {
      setTimeout(() => reject(new Error("bridge " + method + " demorou demais")), timeoutMs);
    }),
  ]);
}

function waitForBridge(timeoutMs) {
  return new Promise((resolve) => {
    const deadline = Date.now() + timeoutMs;
    (function probe() {
      if (getApi()) return resolve(true);
      if (Date.now() >= deadline) return resolve(false);
      setTimeout(probe, 120);
    })();
  });
}

function startEventPoll() {
  let since = 0;
  let first = true;
  let interval = 1400;
  const FAST = 450;
  const SLOW = 2400;

  try {
    const saved = sessionStorage.getItem("audioflow.seq");
    if (saved !== null && Number.isFinite(Number(saved))) {
      since = Math.max(0, Number(saved));
      first = false;
    } else {
      since = 2147483647;
    }
  } catch {
    since = 2147483647;
  }

  function saveSeq(value) {
    try { sessionStorage.setItem("audioflow.seq", String(value)); } catch { }
  }

  async function tick() {
    try {
      const data = await fetchJson("/api/events?since=" + since, { headers: apiHeaders() }, 15000);
      if (first) {
        if (data && typeof data.seq === "number") {
          since = data.seq;
          saveSeq(since);
        }
        first = false;
      } else {
        if (data && Array.isArray(data.events) && data.events.length) {
          for (const event of data.events) window.audioflow_event(event);
          interval = FAST;
        } else {
          interval = Math.min(interval + 120, SLOW);
        }
        if (data && typeof data.seq === "number") {
          since = data.seq < since ? 0 : data.seq;
          saveSeq(since);
        }
      }
    } catch {
      interval = Math.min(interval + 600, 6000);
    }
    setTimeout(tick, interval);
  }
  tick();
}

const Icons = {
  ok: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  err: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/></svg>',
  info: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
  warn: '<svg class="toast__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
};

const MUSIC_PH =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3a9 9 0 0 0-3.6 17.24c.45.08.62-.19.62-.43v-1.5c-2.52.55-3.05-1.22-3.05-1.22-.41-1.05-1-1.33-1-1.33-.82-.56.06-.55.06-.55.9.06 1.38.93 1.38.93.8 1.38 2.11.98 2.63.75.08-.58.31-.98.57-1.2-2-.23-4.1-1-4.1-4.45 0-.98.35-1.79.93-2.42-.1-.23-.4-1.15.08-2.39 0 0 .76-.24 2.48.93a8.6 8.6 0 0 1 4.52 0c1.72-1.17 2.48-.93 2.48-.93.49 1.24.18 2.16.09 2.39.58.63.92 1.44.92 2.42 0 3.45-2.1 4.22-4.1 4.45.32.28.61.82.61 1.66v2.46c0 .24.16.52.62.43A9 9 0 0 0 12 3z"/></svg>';

const DOWNLOAD_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>';

const SPOTIFY_ICON =
  '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.6 14.4a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.15a.75.75 0 1 1-.34-1.46c4.58-1.05 8.5-.6 11.66 1.33.35.21.46.67.26 1.03zm1.23-2.74a.94.94 0 0 1-1.29.31c-3.23-1.98-8.15-2.56-11.97-1.4a.94.94 0 1 1-.54-1.8c4.36-1.32 9.78-.68 13.49 1.6.44.27.58.85.31 1.29zm.11-2.85C14.08 8.52 7.9 8.31 4.2 9.43a1.12 1.12 0 1 1-.65-2.15c4.25-1.29 11.08-1.04 15.45 1.55a1.12 1.12 0 0 1-1.15 1.92z"/></svg>';

const STATE = {
  busy: false,
  mode: "link",
  meta: null,
  tracks: new Map(),
  progress: 0,
  progressTimer: null,
  cancelTimer: null,
  maxTracks: 50,
  searchQuery: "",
  searchResults: [],
  searchLoading: false,
  searchSeq: 0,
  searchTimer: null,
  searchCache: new Map(),
  searchScrollPending: false,
  recent: [],
};

const trackRows = new Map();
const downloads = new Map();

function fmtBytes(bytes) {
  if (!bytes && bytes !== 0) return "";
  const units = ["B", "KB", "MB", "GB"];
  let value = bytes, i = 0;
  while (value >= 1024 && i < units.length - 1) { value /= 1024; i++; }
  return value.toFixed(value >= 10 || i === 0 ? 0 : 1) + " " + units[i];
}

function fmtSpeed(bytesPerSec) {
  if (!bytesPerSec) return "…";
  return fmtBytes(bytesPerSec) + "/s";
}

function fmtDuration(ms) {
  if (!ms || ms < 0) return "";
  const total = Math.round(ms / 1000);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return minutes + ":" + String(seconds).padStart(2, "0");
}

function sizedCover(url, size) {
  if (!url) return url;
  if (url.includes("dzcdn.net")) {
    return url.replace(/\/\d+x\d+-/, "/" + size + "x" + size + "-");
  }
  return url;
}

function setStatus(mode) {
  const busy = mode === "busy";
  if (el.statusDot) {
    el.statusDot.classList.toggle("status-indicator--busy", busy);
    el.statusDot.classList.toggle("status-indicator--ready", !busy);
  }
  if (el.statusText) el.statusText.textContent = busy ? "Baixando" : "Pronto";
}

function idleLabel() {
  return STATE.mode === "search" ? "Buscar" : "Iniciar";
}

function setDownloadLoading(loading) {
  if (el.downloadBtn) {
    el.downloadBtn.disabled = loading || STATE.busy;
    el.downloadBtn.classList.toggle("btn--loading", loading);
  }
  if (el.downloadLabel) el.downloadLabel.textContent = loading ? "Preparando…" : idleLabel();
  if (el.downloadLoader) el.downloadLoader.hidden = !loading;
}

function setBusy(busy) {
  STATE.busy = busy;
  document.body.classList.toggle("is-busy", busy);
  if (el.stopBtn) el.stopBtn.disabled = !busy;
  if (el.downloadBtn) {
    el.downloadBtn.disabled = busy;
    if (!busy) {
      el.downloadBtn.classList.remove("btn--loading");
      if (el.downloadLoader) el.downloadLoader.hidden = true;
    }
  }
  setStatus(busy ? "busy" : "ready");
  if (!busy && el.downloadLabel) el.downloadLabel.textContent = idleLabel();
  if (el.metaTag) {
    el.metaTag.textContent = busy ? "Processando…" : "Pronto para baixar";
    el.metaTag.classList.toggle("meta-card__tag--busy", busy);
  }
  if (el.globalProgress) {
    el.globalProgress.hidden = !busy && STATE.progress <= 0;
  }
}

function setProgress(percent, label) {
  if (STATE.progressTimer) {
    clearTimeout(STATE.progressTimer);
    STATE.progressTimer = null;
  }
  const value = Number.isFinite(percent) ? Math.max(0, Math.min(100, percent)) : STATE.progress;
  STATE.progress = value;
  const indeterminate = STATE.busy && value <= 0;
  if (el.globalProgress) {
    el.globalProgress.classList.toggle("is-indeterminate", indeterminate);
  }
  if (el.globalProgressFill) el.globalProgressFill.style.width = value + "%";
  if (el.globalProgressValue) {
    el.globalProgressValue.textContent = indeterminate ? "…" : Math.round(value) + "%";
  }
  if (el.globalProgress) {
    el.globalProgress.setAttribute("aria-valuenow", String(Math.round(value)));
    el.globalProgress.hidden = !STATE.busy && value <= 0;
  }
  if (label !== undefined && el.globalProgressLabel) {
    el.globalProgressLabel.textContent = label || "";
    el.globalProgressLabel.hidden = !label;
  }
}

function hideProgressSoon(delay = 1800) {
  if (STATE.progressTimer) clearTimeout(STATE.progressTimer);
  STATE.progressTimer = setTimeout(() => {
    STATE.progressTimer = null;
    if (!STATE.busy) setProgress(0, "");
  }, delay);
}

function scrollToProgress() {
  if (!el.globalProgress) return;
  window.setTimeout(() => {
    if (el.globalProgress.hidden) return;
    el.globalProgress.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 120);
}

function toast(kind, message) {
  if (!el.toastContainer) return;
  const node = document.createElement("div");
  node.className = "toast toast--" + kind;
  const iconKey = kind === "success" ? "ok" : kind === "error" ? "err" : kind;
  node.innerHTML = Icons[iconKey] || Icons.info;
  const span = document.createElement("span");
  span.textContent = message;
  node.appendChild(span);
  el.toastContainer.appendChild(node);
  setTimeout(() => {
    node.classList.add("toast--out");
    setTimeout(() => node.remove(), 280);
  }, 3600);
}

const FORMATS = [
  { value: "m4a", label: "M4A", desc: "Nativo" },
  { value: "mp3", label: "MP3", desc: "Universal" },
  { value: "opus", label: "Opus", desc: "Eficiente" },
  { value: "flac", label: "FLAC", desc: "Lossless" },
  { value: "wav", label: "WAV", desc: "Sem perdas" },
];

const QUALITIES = [128, 192, 256, 320];

function renderFormats() {
  if (!el.formatGrid) return;
  el.formatGrid.innerHTML = FORMATS.map((format) =>
    '<label class="format-option">' +
      '<input type="radio" name="format-radio" value="' + format.value + '"' +
        (format.value === el.formatHidden.value ? " checked" : "") + ">" +
      '<span class="format-option__label">' +
        '<span class="format-option__name">' + format.label + "</span>" +
        '<span class="format-option__desc">' + format.desc + "</span>" +
      "</span>" +
    "</label>"
  ).join("");

  el.formatGrid.querySelectorAll('input[name="format-radio"]').forEach((input) => {
    input.addEventListener("change", () => {
      el.formatHidden.value = input.value;
      updateSummary();
      scheduleSave();
    });
  });
  updateSummary();
}

function renderQualities() {
  if (!el.qualitySelector) return;
  el.qualitySelector.innerHTML = QUALITIES.map((quality) =>
    '<label class="quality-option">' +
      '<input type="radio" name="quality-radio" value="' + quality + '"' +
        (quality === parseInt(el.qualityHidden.value, 10) ? " checked" : "") + ">" +
      '<span class="quality-option__label">' + quality + " kbps</span>" +
    "</label>"
  ).join("");

  el.qualitySelector.querySelectorAll('input[name="quality-radio"]').forEach((input) => {
    input.addEventListener("change", () => {
      el.qualityHidden.value = input.value;
      updateSummary();
      scheduleSave();
    });
  });
  updateSummary();
}

function updateFormatOptions(allowed) {
  if (!Array.isArray(allowed) || !el.formatGrid) return;
  el.formatGrid.querySelectorAll(".format-option").forEach((option) => {
    const input = option.querySelector("input");
    option.style.display = allowed.includes(input.value) ? "" : "none";
  });
  if (!allowed.includes(el.formatHidden.value)) {
    el.formatHidden.value = allowed[0] || "m4a";
    renderFormats();
  }
}

function updateQualityOptions(allowed) {
  if (!Array.isArray(allowed) || !el.qualitySelector) return;
  el.qualitySelector.querySelectorAll(".quality-option").forEach((option) => {
    const input = option.querySelector("input");
    option.style.display = allowed.includes(parseInt(input.value, 10)) ? "" : "none";
  });
  if (!allowed.includes(parseInt(el.qualityHidden.value, 10))) {
    el.qualityHidden.value = String(allowed[0] || 192);
    renderQualities();
  }
}

function updateSummary() {
  const format = (el.formatHidden && el.formatHidden.value ? el.formatHidden.value : "m4a").toUpperCase();
  const quality = (el.qualityHidden && el.qualityHidden.value) || "192";
  if (el.summaryFormat) el.summaryFormat.textContent = format;
  if (el.summaryQuality) el.summaryQuality.textContent = quality + " kbps";
  if (el.summaryWatermark) {
    el.summaryWatermark.textContent = el.wmEnabled && el.wmEnabled.checked
      ? "Ativa · " + (el.wmVolume ? el.wmVolume.value : 45) + "%"
      : "Desativada";
  }
  if (el.summaryTracknum) {
    el.summaryTracknum.textContent = el.tracknum && el.tracknum.checked ? "Ligada" : "Desligada";
  }
}

let metaSeq = 0;
let metaTimer = null;

function metaText(info) {
  const kind = info.type === "playlist" ? "Playlist" : info.type === "album" ? "Álbum" : "Faixa";
  const name = info.name ? " — " + info.name : "";
  let total = "";
  if (info.type !== "track" && info.total) {
    total = " · " + info.total + " " + (info.total === 1 ? "música" : "músicas");
  }
  return kind + name + total;
}

function defaultHint() {
  return STATE.mode === "search"
    ? "Busque por nome, artista ou álbum — sem login"
    : "Cole um link de playlist, álbum ou faixa do Spotify";
}

async function refreshMeta() {
  const seq = ++metaSeq;
  const url = el.input.value.trim();
  if (!url) { setMetaState("empty"); return; }
  if (!SPOTIFY_RE.test(url)) {
    setMetaState("error", "Cole um link do Spotify (playlist, álbum ou faixa).");
    return;
  }
  setMetaState("loading");
  try {
    const info = await callApi("fetch_meta", url);
    if (seq !== metaSeq) return;
    STATE.meta = info;
    setMetaState("success", info);
  } catch (error) {
    if (seq !== metaSeq) return;
    setMetaState("error", (error && error.message) || "Não foi possível analisar este link.");
  }
}

function setMetaState(state, data) {
  if (!el.metaCard) return;
  if (state === "empty") {
    el.metaCard.hidden = true;
    if (el.metaLine) {
      el.metaLine.textContent = defaultHint();
      el.metaLine.className = "url-hint";
    }
    return;
  }
  if (state === "loading") {
    el.metaCard.hidden = true;
    if (el.metaLine) {
      el.metaLine.textContent = "Analisando link…";
      el.metaLine.className = "url-hint meta--loading";
    }
    return;
  }
  if (state === "error") {
    el.metaCard.hidden = true;
    if (el.metaLine) {
      el.metaLine.textContent = data;
      el.metaLine.className = "url-hint meta--error";
    }
    return;
  }

  const info = data;
  el.metaCard.hidden = false;
  if (el.metaLine) {
    el.metaLine.textContent = metaText(info);
    el.metaLine.className = "url-hint meta--success";
  }
  if (el.metaType) {
    el.metaType.textContent = info.type === "playlist" ? "Playlist" : info.type === "album" ? "Álbum" : "Faixa";
  }
  if (el.metaName) el.metaName.textContent = info.name || "";
  if (el.metaCount) {
    el.metaCount.textContent = info.type !== "track" && info.total
      ? info.total + " " + (info.total === 1 ? "música" : "músicas")
      : "";
  }
  if (el.metaCover) {
    if (info.cover) {
      el.metaCover.innerHTML =
        '<img src="' + escapeHtml(sizedCover(info.cover, 120)) + '" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">';
    } else {
      el.metaCover.innerHTML = MUSIC_PH;
    }
  }
}

const badgeLabel = { downloading: "Baixando", ok: "Baixada", skip: "Já existia", fail: "Falhou" };

function makeThumb(cover) {
  const thumb = document.createElement("span");
  thumb.className = "track__thumb";
  if (!cover) {
    thumb.innerHTML = MUSIC_PH;
    return thumb;
  }
  const img = document.createElement("img");
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";
  img.referrerPolicy = "no-referrer";
  img.onerror = () => { thumb.innerHTML = MUSIC_PH; };
  img.src = sizedCover(cover, 96);
  thumb.appendChild(img);
  return thumb;
}

function makeRow(id) {
  const row = document.createElement("div");
  row.className = "track";
  row.dataset.id = id;

  const thumb = document.createElement("span");
  thumb.className = "track__thumb";
  thumb.innerHTML = MUSIC_PH;

  const name = document.createElement("span");
  name.className = "track__name";

  const badge = document.createElement("span");
  badge.className = "badge";

  row.append(thumb, name, badge);
  return { row, thumb, name, badge, cover: undefined };
}

function updateTrackCount() {
  const total = STATE.tracks.size;
  if (el.countBadge) {
    el.countBadge.hidden = total === 0;
    el.countBadge.textContent = String(total);
  }
  if (el.trackEmpty) el.trackEmpty.hidden = total > 0;
}

function upsertTrack(id, name, status, cover, detail) {
  STATE.tracks.set(id, { name, status, cover, detail });
  let node = trackRows.get(id);
  if (!node) {
    node = makeRow(id);
    trackRows.set(id, node);
    if (el.trackList) el.trackList.appendChild(node.row);
  }
  if (name && node.name.textContent !== name) {
    node.name.textContent = name;
    node.name.title = name;
  }
  if (cover !== node.cover) {
    node.cover = cover;
    node.thumb.replaceWith(makeThumb(cover));
    node.thumb = node.row.querySelector(".track__thumb");
  }
  node.badge.className = "badge badge--" + status;
  node.badge.textContent = badgeLabel[status] || status;
  node.badge.title = status === "fail" && detail ? detail : "";
  node.badge.style.cursor = status === "fail" && detail ? "pointer" : "";
  node.badge.onclick = status === "fail" && detail
    ? (event) => {
        event.stopPropagation();
        toast("error", detail);
      }
    : null;
  updateTrackCount();

  const nearBottom = el.trackList &&
    (el.trackList.scrollHeight - el.trackList.scrollTop - el.trackList.clientHeight < 90);
  if (nearBottom) el.trackList.scrollTop = el.trackList.scrollHeight;
}

function clearTracks() {
  STATE.tracks.clear();
  trackRows.clear();
  if (el.trackList) {
    el.trackList.querySelectorAll(".track").forEach((node) => node.remove());
  }
  if (el.countBadge) {
    el.countBadge.hidden = true;
    el.countBadge.textContent = "0";
  }
  if (el.trackEmpty) {
    el.trackEmpty.hidden = false;
    if (el.trackList) el.trackList.appendChild(el.trackEmpty);
  }
}

function addDownload(file) {
  if (!file || !file.url) return;
  const url = fileUrl(file.url);
  if (downloads.has(url)) return;
  downloads.set(url, file);
  if (el.downloadsPanel) el.downloadsPanel.hidden = false;

  const item = document.createElement("li");

  const icon = document.createElement("span");
  icon.className = "downloads__icon";
  icon.setAttribute("aria-hidden", "true");
  icon.innerHTML = DOWNLOAD_ICON;

  const name = document.createElement("span");
  name.className = "downloads__name";
  name.textContent = file.name || "arquivo";
  name.title = file.name || "";

  const right = document.createElement("span");
  right.className = "downloads__right";

  const size = document.createElement("small");
  size.textContent = file.size ? fmtBytes(file.size) : "";

  const link = document.createElement("a");
  link.href = url;
  link.textContent = "Baixar";
  link.setAttribute("download", "");

  right.append(size, link);
  item.append(icon, name, right);
  if (el.downloadsList) el.downloadsList.append(item);
}

function renderDownloads(files, zip) {
  if (Array.isArray(files)) files.forEach(addDownload);
  if (zip && el.downloadZip) {
    el.downloadZip.href = fileUrl(zip);
    el.downloadZip.hidden = false;
  }
}

function resetDownloads() {
  downloads.clear();
  if (el.downloadsList) el.downloadsList.innerHTML = "";
  if (el.downloadsPanel) el.downloadsPanel.hidden = true;
  if (el.downloadZip) {
    el.downloadZip.hidden = true;
    el.downloadZip.removeAttribute("href");
  }
}

function currentSettings() {
  return {
    format: el.formatHidden.value,
    quality: parseInt(el.qualityHidden.value, 10),
    tracknum: el.tracknum ? el.tracknum.checked : false,
    watermark: wmState(),
  };
}

async function startDownload(uriOverride) {
  if (STATE.busy) {
    toast("info", "Aguarde o download atual terminar.");
    return;
  }

  const explicit = typeof uriOverride === "string" && DEEZER_RE.test(uriOverride);
  const url = explicit ? uriOverride : el.input.value.trim();

  if (!explicit) {
    if (!url) {
      toast("error", "Cole um link do Spotify primeiro.");
      el.input.focus();
      return;
    }
    if (!SPOTIFY_RE.test(url)) {
      toast("error", "Cole um link válido do Spotify (playlist, álbum ou faixa).");
      el.input.focus();
      return;
    }
  }

  clearTimeout(STATE.cancelTimer);
  clearTracks();
  resetDownloads();
  setBusy(true);
  setDownloadLoading(true);
  setProgress(0, explicit ? "Preparando faixa…" : "Iniciando…");
  scrollToProgress();

  try {
    await callApi("download", url, currentSettings());
    if (el.downloadLabel) el.downloadLabel.textContent = "Baixando…";
  } catch (error) {
    toast("error", (error && error.message) || "Erro ao iniciar o download.");
    setBusy(false);
    setDownloadLoading(false);
    setProgress(0, "");
  }
}

async function stopDownload() {
  if (!STATE.busy) return;
  if (el.stopBtn) el.stopBtn.disabled = true;
  if (el.downloadBtn) el.downloadBtn.disabled = true;
  if (el.downloadLabel) el.downloadLabel.textContent = "Cancelando…";
  setProgress(0, "Cancelando…");
  clearTimeout(STATE.cancelTimer);
  STATE.cancelTimer = setTimeout(() => {
    if (!STATE.busy) return;
    setBusy(false);
    setDownloadLoading(false);
    setProgress(0, "Cancelamento solicitado.");
    toast("info", "Cancelamento solicitado.");
  }, 20000);
  try { await callApi("cancel"); } catch { }
}

function rememberSearch(query) {
  const clean = query.trim();
  if (!clean) return;
  STATE.recent = [clean, ...STATE.recent.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, 5);
  try { localStorage.setItem("audioflow.recentSearches", JSON.stringify(STATE.recent)); } catch { }
  renderRecent();
}

function loadRecent() {
  try {
    const saved = JSON.parse(localStorage.getItem("audioflow.recentSearches") || "[]");
    STATE.recent = Array.isArray(saved)
      ? saved.filter((item) => typeof item === "string" && item.trim()).slice(0, 5)
      : [];
  } catch {
    STATE.recent = [];
  }
}

function renderRecent() {
  if (!el.searchRecent) return;
  const visible = STATE.mode === "search" && !STATE.searchResults.length && !STATE.searchLoading && STATE.recent.length > 0;
  el.searchRecent.hidden = !visible;
  el.searchRecent.innerHTML = "";
  if (!visible) return;

  const label = document.createElement("span");
  label.className = "search-recent__label";
  label.textContent = "Recentes";
  el.searchRecent.appendChild(label);

  STATE.recent.forEach((query) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "search-recent__chip";
    chip.textContent = query;
    chip.addEventListener("click", () => {
      if (el.searchInput) el.searchInput.value = query;
      if (el.searchClear) el.searchClear.hidden = false;
      STATE.searchScrollPending = true;
      runSearch(query, true);
    });
    el.searchRecent.appendChild(chip);
  });
}

function showSearchPanel() {
  if (!el.searchPanel) return;
  if (STATE.searchResults.length) {
    el.searchPanel.hidden = false;
    return;
  }
  if (STATE.recent.length) {
    el.searchPanel.hidden = false;
    if (el.searchStatus) el.searchStatus.textContent = "Buscas recentes";
    if (el.searchEmpty) el.searchEmpty.hidden = true;
    renderRecent();
    return;
  }
  el.searchPanel.hidden = true;
}

function renderSearchSkeleton() {
  if (!el.searchResults) return;
  el.searchResults.innerHTML = "";
  const fragment = document.createDocumentFragment();
  for (let i = 0; i < 4; i++) {
    const row = document.createElement("div");
    row.className = "search-skeleton";
    row.innerHTML =
      '<span class="search-skeleton__thumb"></span>' +
      '<span><span class="search-skeleton__line"></span><span class="search-skeleton__line search-skeleton__line--short"></span></span>' +
      '<span class="search-skeleton__line"></span>';
    fragment.appendChild(row);
  }
  el.searchResults.appendChild(fragment);
}

function renderSearchResults(results) {
  if (!el.searchResults) return;
  el.searchResults.innerHTML = "";
  const fragment = document.createDocumentFragment();

  results.forEach((item) => {
    const overLimit = Number(item.track_count || 0) > STATE.maxTracks;
    const row = document.createElement("div");
    row.className = "search-result" + (overLimit ? " is-disabled" : "");
    row.dataset.uri = item.uri;
    row.setAttribute("role", "button");
    row.tabIndex = 0;
    row.setAttribute("aria-label", "Baixar " + item.title);
    if (overLimit) {
      row.title = "Essa coleção tem " + item.track_count + " faixas. O limite é " + STATE.maxTracks + ".";
    }

    const cover = document.createElement("span");
    cover.className = "search-result__cover";
    const imageUrl = item.thumb || item.cover;
    if (imageUrl) {
      const img = document.createElement("img");
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.referrerPolicy = "no-referrer";
      img.src = sizedCover(imageUrl, 96);
      img.onerror = () => { cover.innerHTML = MUSIC_PH; };
      cover.appendChild(img);
    } else {
      cover.innerHTML = MUSIC_PH;
    }

    const body = document.createElement("span");
    body.className = "search-result__body";
    const title = document.createElement("span");
    title.className = "search-result__title";
    title.textContent = item.title || "Sem título";
    const subtitle = document.createElement("span");
    subtitle.className = "search-result__sub";
    subtitle.textContent = item.subtitle || "";
    body.append(title, subtitle);

    const meta = document.createElement("span");
    meta.className = "search-result__meta";
    const badge = document.createElement("span");
    badge.className = "search-result__badge" + (item.type === "album" ? " search-result__badge--album" : item.type === "playlist" ? " search-result__badge--playlist" : "");
    badge.textContent = item.type === "album" ? "Álbum" : item.type === "playlist" ? "Playlist" : "Faixa";
    meta.appendChild(badge);
    if (item.duration_ms) {
      const duration = document.createElement("span");
      duration.className = "search-result__dur";
      duration.textContent = fmtDuration(item.duration_ms);
      meta.appendChild(duration);
    } else if (item.track_count) {
      const count = document.createElement("span");
      count.className = "search-result__dur";
      count.textContent = item.track_count + " fx";
      meta.appendChild(count);
    }

    const actions = document.createElement("span");
    actions.className = "search-result__actions";

    if (item.spotify_url) {
      const spotify = document.createElement("a");
      spotify.className = "icon-btn icon-btn--sm search-result__spotify";
      spotify.href = item.spotify_url;
      spotify.target = "_blank";
      spotify.rel = "noopener noreferrer";
      spotify.title = "Abrir no Spotify";
      spotify.setAttribute("aria-label", "Abrir " + item.title + " no Spotify");
      spotify.innerHTML = SPOTIFY_ICON;
      spotify.addEventListener("click", (event) => event.stopPropagation());
      actions.appendChild(spotify);
    }

    const download = document.createElement("button");
    download.type = "button";
    download.className = "icon-btn icon-btn--sm icon-btn--accent search-result__dl";
    const kindLabel = item.type === "album" ? "álbum" : item.type === "playlist" ? "playlist" : "faixa";
    const countLabel = item.type !== "track" && item.track_count ? " (" + item.track_count + " faixas)" : "";
    download.title = overLimit
      ? "Acima do limite de " + STATE.maxTracks + " faixas"
      : "Baixar " + kindLabel + countLabel;
    download.setAttribute("aria-label", "Baixar " + kindLabel + " " + item.title + countLabel);
    download.innerHTML = DOWNLOAD_ICON;
    if (overLimit) download.disabled = true;
    download.addEventListener("click", (event) => {
      event.stopPropagation();
      selectSearchResult(item, row);
    });
    actions.appendChild(download);

    row.append(cover, body, meta, actions);
    row.addEventListener("click", () => selectSearchResult(item, row));
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectSearchResult(item, row);
      }
    });

    fragment.appendChild(row);
  });

  el.searchResults.appendChild(fragment);
}

function selectSearchResult(item, row) {
  if (STATE.busy) {
    toast("info", "Aguarde o download atual terminar.");
    return;
  }
  if (Number(item.track_count || 0) > STATE.maxTracks) {
    toast("error", "Essa coleção tem " + item.track_count + " faixas. O limite é " + STATE.maxTracks + ".");
    return;
  }
  if (row) row.classList.add("is-loading");
  rememberSearch(STATE.searchQuery);
  startDownload(item.uri);
}

async function runSearch(rawQuery, immediate) {
  const query = String(rawQuery || "").replace(/\s+/g, " ").trim();
  clearTimeout(STATE.searchTimer);
  if (query.length < 2) {
    STATE.searchScrollPending = false;
    STATE.searchResults = [];
    STATE.searchLoading = false;
    STATE.searchSeq++;
    if (el.searchResults) el.searchResults.innerHTML = "";
    if (el.searchEmpty) el.searchEmpty.hidden = true;
    if (el.searchStatus) {
      el.searchStatus.textContent = query ? "Digite pelo menos 2 caracteres" : "Buscas recentes";
    }
    renderRecent();
    if (el.searchPanel) el.searchPanel.hidden = !STATE.recent.length;
    return;
  }

  if (!immediate) {
    STATE.searchTimer = setTimeout(() => runSearch(query, true), 360);
    return;
  }

  const seq = ++STATE.searchSeq;
  STATE.searchQuery = query;
  STATE.searchLoading = true;
  STATE.searchResults = [];

  if (el.searchPanel) el.searchPanel.hidden = false;
  if (el.searchEmpty) el.searchEmpty.hidden = true;
  if (el.searchRecent) el.searchRecent.hidden = true;
  if (el.searchStatus) el.searchStatus.textContent = "Buscando…";
  renderSearchSkeleton();

  try {
    const key = query.toLowerCase();
    let results = STATE.searchCache.get(key);
    if (!results) {
      const data = await fetchJson(
        "/api/search?q=" + encodeURIComponent(query) + "&limit=12",
        { headers: apiHeaders() },
        30000
      );
      results = Array.isArray(data && data.results) ? data.results : [];
      STATE.searchCache.set(key, results);
      if (STATE.searchCache.size > 30) {
        const oldest = STATE.searchCache.keys().next().value;
        STATE.searchCache.delete(oldest);
      }
    }
    if (seq !== STATE.searchSeq) return;

    const scrollAfter = STATE.searchScrollPending;
    STATE.searchResults = results;
    renderSearchResults(results);
    if (el.searchStatus) {
      el.searchStatus.textContent = results.length
        ? results.length + (results.length === 1 ? " resultado" : " resultados")
        : "Nenhum resultado";
    }
    if (!results.length && el.searchEmpty) {
      el.searchEmpty.hidden = false;
      el.searchEmpty.textContent = 'Nada encontrado para “' + query + '”. Tente outro nome.';
    }
    rememberSearch(query);

    if (scrollAfter && results.length) {
      requestAnimationFrame(() => {
        if (el.searchPanel && !el.searchPanel.hidden) {
          el.searchPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  } catch (error) {
    if (seq !== STATE.searchSeq) return;
    STATE.searchResults = [];
    if (el.searchResults) el.searchResults.innerHTML = "";
    if (el.searchStatus) el.searchStatus.textContent = "Busca indisponível";
    if (el.searchEmpty) {
      el.searchEmpty.hidden = false;
      el.searchEmpty.textContent = (error && error.message) || "Não foi possível buscar agora.";
    }
  } finally {
    if (seq === STATE.searchSeq) {
      STATE.searchLoading = false;
      renderRecent();
    }
    STATE.searchScrollPending = false;
  }
}

function setMode(mode) {
  STATE.mode = mode === "search" ? "search" : "link";
  document.body.dataset.mode = STATE.mode;
  if (el.modeSwitch) el.modeSwitch.dataset.mode = STATE.mode;
  if (el.modeLink) {
    el.modeLink.classList.toggle("is-active", STATE.mode === "link");
    el.modeLink.setAttribute("aria-selected", String(STATE.mode === "link"));
  }
  if (el.modeSearch) {
    el.modeSearch.classList.toggle("is-active", STATE.mode === "search");
    el.modeSearch.setAttribute("aria-selected", String(STATE.mode === "search"));
  }
  if (el.urlWrapper) el.urlWrapper.hidden = STATE.mode === "search";
  if (el.searchWrapper) el.searchWrapper.hidden = STATE.mode === "link";
  if (el.paste) el.paste.hidden = STATE.mode === "search";
  if (el.composerHint) {
    el.composerHint.textContent = STATE.mode === "search"
      ? "Busque por nome, artista ou álbum"
      : "Cole um link do Spotify";
  }
  if (!STATE.busy && el.downloadLabel) el.downloadLabel.textContent = idleLabel();
  if (el.metaLine) {
    el.metaLine.textContent = defaultHint();
    el.metaLine.className = "url-hint";
  }
  if (STATE.mode === "link") {
    if (el.searchPanel) el.searchPanel.hidden = true;
  } else {
    if (el.searchInput) el.searchInput.focus();
    showSearchPanel();
  }
}

function wmEffects() {
  const effects = [];
  if (el.wmEcho && el.wmEcho.checked) effects.push("echo");
  if (el.wmReverb && el.wmReverb.checked) effects.push("reverb");
  if (el.wmDeep && el.wmDeep.checked) effects.push("deep");
  if (el.wmRadio && el.wmRadio.checked) effects.push("radio");
  return effects;
}

function wmState() {
  return {
    enabled: el.wmEnabled ? el.wmEnabled.checked : false,
    text: (el.wmText && el.wmText.value.trim()) || "Lucas CDs",
    position: (el.wmPosition && el.wmPosition.value) || "middle",
    volume: parseInt(el.wmVolume ? el.wmVolume.value : 45, 10) / 100,
    effects: wmEffects(),
    voice: (el.wmVoice && el.wmVoice.value) || "deep",
    repeat_every: parseFloat(el.wmRepeatEvery ? el.wmRepeatEvery.value : 0) || 0,
    repeat_count: parseInt(el.wmRepeatCount ? el.wmRepeatCount.value : 0, 10) || 0,
  };
}

function wmApplyConfig(wm) {
  if (!wm) return;
  if (el.wmEnabled) el.wmEnabled.checked = Boolean(wm.enabled);
  if (el.wmOptions) el.wmOptions.hidden = !wm.enabled;
  if (wm.text && el.wmText) el.wmText.value = wm.text;
  if (["start", "middle", "end"].includes(wm.position) && el.wmPosition) el.wmPosition.value = wm.position;
  if (typeof wm.volume === "number" && el.wmVolume) {
    el.wmVolume.value = String(Math.round(wm.volume * 100));
    if (el.wmVolumeLabel) el.wmVolumeLabel.textContent = Math.round(wm.volume * 100) + "%";
  }
  if (typeof wm.repeat_every === "number" && el.wmRepeatEvery) el.wmRepeatEvery.value = String(wm.repeat_every);
  if (typeof wm.repeat_count === "number" && el.wmRepeatCount) el.wmRepeatCount.value = String(wm.repeat_count);
  const effects = wm.effects || [];
  if (el.wmEcho) el.wmEcho.checked = effects.includes("echo");
  if (el.wmReverb) el.wmReverb.checked = effects.includes("reverb");
  if (el.wmDeep) el.wmDeep.checked = effects.includes("deep");
  if (el.wmRadio) el.wmRadio.checked = effects.includes("radio");
  if (el.wmVoice) el.wmVoice.value = ["deep", "ultra", "pt", "female"].includes(wm.voice) ? wm.voice : "deep";
  updateSummary();
}

function wmSyncVolumeLabel() {
  if (el.wmVolumeLabel) el.wmVolumeLabel.textContent = (el.wmVolume ? el.wmVolume.value : 45) + "%";
}

let wmPreviewAudio = null;

function wmPreviewReset() {
  if (el.wmPreview) {
    el.wmPreview.classList.remove("is-playing");
    el.wmPreview.classList.remove("is-loading");
  }
  if (el.wmPreviewLabel) el.wmPreviewLabel.textContent = "Ouvir exemplo";
  if (el.wmPreviewLoader) el.wmPreviewLoader.hidden = true;
}

function wmPreviewStop() {
  if (wmPreviewAudio && !wmPreviewAudio.paused) wmPreviewAudio.pause();
  wmPreviewReset();
}

async function playWmPreview() {
  if (wmPreviewAudio && !wmPreviewAudio.paused) {
    wmPreviewStop();
    return;
  }
  const text = (el.wmText && el.wmText.value.trim()) || "Lucas CDs";
  const params = new URLSearchParams({
    text,
    voice: (el.wmVoice && el.wmVoice.value) || "deep",
    effects: wmEffects().join(","),
    volume: String(parseInt(el.wmVolume ? el.wmVolume.value : 45, 10) / 100),
  });
  const url = fileUrl("/api/watermark/preview?" + params.toString());

  if (el.wmPreview) {
    el.wmPreview.disabled = true;
    el.wmPreview.classList.add("is-loading");
  }
  if (el.wmPreviewLabel) el.wmPreviewLabel.textContent = "Gerando…";
  if (el.wmPreviewLoader) el.wmPreviewLoader.hidden = false;

  try {
    if (!wmPreviewAudio) {
      wmPreviewAudio = new Audio();
      wmPreviewAudio.preload = "none";
      wmPreviewAudio.addEventListener("ended", wmPreviewReset);
      wmPreviewAudio.addEventListener("pause", wmPreviewReset);
      wmPreviewAudio.addEventListener("error", () => {
        wmPreviewReset();
        toast("error", "Não foi possível gerar o exemplo agora.");
      });
    }
    wmPreviewAudio.src = url;
    await wmPreviewAudio.play();
    if (el.wmPreview) {
      el.wmPreview.classList.remove("is-loading");
      el.wmPreview.classList.add("is-playing");
    }
    if (el.wmPreviewLabel) el.wmPreviewLabel.textContent = "Parar";
  } catch {
    wmPreviewReset();
    toast("error", "Não foi possível tocar o exemplo. Tente novamente.");
  } finally {
    if (el.wmPreview) {
      el.wmPreview.disabled = false;
      if (el.wmPreviewLoader) el.wmPreviewLoader.hidden = true;
    }
  }
}

window.audioflow_event = function (payload) {
  if (typeof payload === "string") {
    try { payload = JSON.parse(payload); } catch { return; }
  }
  if (!payload || typeof payload !== "object") return;

  switch (payload.type) {
    case "queued":
      setBusy(true);
      if (el.downloadLabel) el.downloadLabel.textContent = "Baixando…";
      setProgress(0, payload.message || "Na fila…");
      break;

    case "meta": {
      const info = {
        type: payload.kind || "playlist",
        name: payload.name || "",
        total: payload.total || 0,
        cover: payload.cover || null,
      };
      STATE.meta = info;
      setMetaState("success", info);
      break;
    }

    case "file_ready":
      addDownload(payload);
      break;

    case "track_start":
      setBusy(true);
      if (el.downloadLabel) el.downloadLabel.textContent = "Baixando…";
      upsertTrack(payload.id, payload.name, "downloading", payload.cover);
      break;

    case "track_ok":
    case "track_done":
      upsertTrack(payload.id, payload.name, "ok", payload.cover);
      break;

    case "track_skip":
      upsertTrack(payload.id, payload.name, "skip", payload.cover);
      break;

    case "track_fail":
      upsertTrack(payload.id, payload.name, "fail", payload.cover, payload.detail);
      break;

    case "progress":
      setProgress(typeof payload.percent === "number" ? payload.percent : undefined, payload.label);
      break;

    case "finish": {
      clearTimeout(STATE.cancelTimer);
      const cancelled = Boolean(payload.cancelled) || /^cancelado/i.test(payload.summary || "");
      const files = Array.isArray(payload.files) ? payload.files : [];
      const failed = Number(payload.failed || 0);
      const ok = Number(payload.ok || 0);
      const skipped = Number(payload.skipped || 0);
      setBusy(false);
      setDownloadLoading(false);
      document.querySelectorAll(".search-result.is-loading").forEach((row) => row.classList.remove("is-loading"));
      if (cancelled) {
        setProgress(0, payload.summary || "Download cancelado.");
        toast("info", payload.summary || "Download cancelado.");
      } else {
        const success = files.length > 0 || ok + skipped > 0;
        setProgress(success ? 100 : 0, payload.summary || "Concluído.");
        if (success) hideProgressSoon();
        if (failed && !success) {
          toast("error", payload.summary || "Nenhuma faixa foi baixada.");
        } else if (failed) {
          toast("warn", payload.summary || "Concluído com falhas.");
        } else {
          toast("success", payload.summary || "Download concluído.");
        }
      }
      renderDownloads(files, payload.zip);
      break;
    }

    case "expired":
      resetDownloads();
      toast("info", payload.message || "Os arquivos expiraram.");
      break;

    case "error":
      clearTimeout(STATE.cancelTimer);
      setBusy(false);
      setDownloadLoading(false);
      setProgress(0, "");
      document.querySelectorAll(".search-result.is-loading").forEach((row) => row.classList.remove("is-loading"));
      toast("error", payload.message || "Ocorreu um erro.");
      break;
  }
};

let saveTimer = null;

function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    callApi("save_config", {
      format: el.formatHidden.value,
      quality: parseInt(el.qualityHidden.value, 10),
      tracknum: el.tracknum ? el.tracknum.checked : false,
      watermark: wmState(),
    }).catch(() => {});
  }, 400);
}

function applyAndroidConfig() {
  const wmSection = el.wmEnabled ? el.wmEnabled.closest(".settings-section") : null;
  if (wmSection) wmSection.hidden = true;
  if (el.wmOptions) el.wmOptions.hidden = true;
  updateFormatOptions(["m4a", "opus"]);
  if (!["m4a", "opus"].includes(el.formatHidden.value)) {
    el.formatHidden.value = "m4a";
    renderFormats();
  }
  window.__android = true;
}

function applyWebConfig(config) {
  window.__web = true;
  document.body.classList.add("is-web");
  if (el.webNotice) el.webNotice.hidden = false;
  const wmSection = el.wmEnabled ? el.wmEnabled.closest(".settings-section") : null;
  if (wmSection) wmSection.hidden = false;
  if (el.wmOptions) el.wmOptions.hidden = !(el.wmEnabled && el.wmEnabled.checked);
  if (Array.isArray(config && config.convert_formats)) updateFormatOptions(config.convert_formats);
  if (Array.isArray(config && config.qualities)) updateQualityOptions(config.qualities);
  if (config && config.quality) {
    el.qualityHidden.value = String(config.quality);
    renderQualities();
  }
}

async function loadConfig() {
  try {
    if (!isHttpMode()) {
      const ready = await waitForBridge(10000);
      if (!ready) return;
    }
    const config = await callApiTimeout("get_config", 5000);
    if (config) {
      if (typeof config.max_tracks === "number" && config.max_tracks > 0) {
        STATE.maxTracks = config.max_tracks;
      }
      if (config.format) {
        el.formatHidden.value = config.format;
        renderFormats();
      }
      if (config.quality) {
        el.qualityHidden.value = String(config.quality);
        renderQualities();
      }
      if (config.tracknum != null && el.tracknum) el.tracknum.checked = Boolean(config.tracknum);
      if (config.platform === "android") applyAndroidConfig();
      else if (config.platform === "web") applyWebConfig(config);
      if (config.watermark) wmApplyConfig(config.watermark);
      updateSummary();
    }
  } catch {
  }
}

if (el.input) {
  el.input.addEventListener("input", () => {
    if (el.clear) el.clear.hidden = !el.input.value;
    clearTimeout(metaTimer);
    metaTimer = setTimeout(refreshMeta, 450);
  });
}

if (el.clear) {
  el.clear.addEventListener("click", () => {
    el.input.value = "";
    el.clear.hidden = true;
    refreshMeta();
    el.input.focus();
  });
}

if (el.paste) {
  el.paste.addEventListener("click", async () => {
    try {
      const text = await navigator.clipboard.readText();
      el.input.value = text.trim();
      el.clear.hidden = !el.input.value;
      refreshMeta();
    } catch {
      toast("error", "Não foi possível acessar a área de transferência.");
    }
  });
}

if (el.input) {
  el.input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      startDownload();
    }
  });
}

if (el.downloadBtn) {
  el.downloadBtn.addEventListener("click", () => {
    if (STATE.mode === "search") {
      if (!el.searchInput.value.trim()) {
        el.searchInput.focus();
        toast("info", "Digite o nome de uma música, artista ou álbum.");
        return;
      }
      STATE.searchScrollPending = true;
      runSearch(el.searchInput.value, true);
    } else {
      startDownload();
    }
  });
}

if (el.stopBtn) el.stopBtn.addEventListener("click", stopDownload);

if (el.settingsToggle) {
  el.settingsToggle.addEventListener("click", () => {
    const open = !el.settingsPanel.classList.contains("settings-panel--open");
    if (open) openSettings(); else closeSettings();
  });
}

if (el.summarySettings) {
  el.summarySettings.addEventListener("click", openSettings);
}

if (el.settingsClose) el.settingsClose.addEventListener("click", closeSettings);
if (el.settingsBackdrop) el.settingsBackdrop.addEventListener("click", closeSettings);
if (el.settingsPanel) {
  el.settingsPanel.addEventListener("click", (event) => {
    if (event.target === el.settingsPanel) closeSettings();
  });
}
if (el.settingsDrawer) {
  el.settingsDrawer.addEventListener("click", (event) => event.stopPropagation());
}

function openSettings() {
  if (!el.settingsPanel) return;
  el.settingsPanel.classList.add("settings-panel--open");
  if (el.settingsToggle) el.settingsToggle.setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  if (el.settingsClose) setTimeout(() => el.settingsClose.focus(), 120);
}

function closeSettings() {
  if (!el.settingsPanel) return;
  el.settingsPanel.classList.remove("settings-panel--open");
  if (el.settingsToggle) el.settingsToggle.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

if (el.tracksToggle) {
  el.tracksToggle.addEventListener("click", () => {
    const open = el.tracksBody.classList.toggle("tracks-panel__body--open");
    el.tracksToggle.setAttribute("aria-expanded", String(open));
  });
}

if (el.modeLink) el.modeLink.addEventListener("click", () => setMode("link"));
if (el.modeSearch) el.modeSearch.addEventListener("click", () => setMode("search"));
if (el.tipSearch) {
  el.tipSearch.addEventListener("click", (event) => {
    event.preventDefault();
    setMode("search");
    if (el.searchInput) el.searchInput.focus();
    document.getElementById("composer").scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

if (el.searchInput) {
  el.searchInput.addEventListener("input", () => {
    if (el.searchClear) el.searchClear.hidden = !el.searchInput.value;
    if (!el.searchInput.value.trim()) {
      clearTimeout(STATE.searchTimer);
      STATE.searchResults = [];
      STATE.searchLoading = false;
      STATE.searchSeq++;
      if (el.searchResults) el.searchResults.innerHTML = "";
      showSearchPanel();
      return;
    }
    runSearch(el.searchInput.value, false);
  });

  el.searchInput.addEventListener("focus", () => {
    if (!el.searchInput.value.trim()) showSearchPanel();
    else if (STATE.searchResults.length && el.searchPanel) el.searchPanel.hidden = false;
  });

  el.searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      STATE.searchScrollPending = true;
      runSearch(el.searchInput.value, true);
    } else if (event.key === "Escape") {
      if (el.searchPanel) el.searchPanel.hidden = true;
      el.searchInput.blur();
    }
  });
}

if (el.searchClear) {
  el.searchClear.addEventListener("click", () => {
    el.searchInput.value = "";
    el.searchClear.hidden = true;
    clearTimeout(STATE.searchTimer);
    STATE.searchResults = [];
    STATE.searchLoading = false;
    STATE.searchSeq++;
    if (el.searchResults) el.searchResults.innerHTML = "";
    showSearchPanel();
    el.searchInput.focus();
  });
}

if (el.searchClose) {
  el.searchClose.addEventListener("click", () => {
    if (el.searchPanel) el.searchPanel.hidden = true;
  });
}

document.addEventListener("keydown", (event) => {
  const target = event.target;
  const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT");
  if (event.key === "Escape") {
    if (el.settingsPanel && el.settingsPanel.classList.contains("settings-panel--open")) {
      closeSettings();
    } else if (el.searchPanel && !el.searchPanel.hidden) {
      el.searchPanel.hidden = true;
    }
    return;
  }
  if (!typing && event.key === "/") {
    event.preventDefault();
    setMode("search");
    if (el.searchInput) el.searchInput.focus();
  }
});

if (el.wmPreview) el.wmPreview.addEventListener("click", playWmPreview);
if (el.wmEnabled) {
  el.wmEnabled.addEventListener("change", () => {
    if (el.wmOptions) el.wmOptions.hidden = !el.wmEnabled.checked;
    updateSummary();
    scheduleSave();
  });
}
if (el.wmVolume) {
  el.wmVolume.addEventListener("input", () => {
    wmSyncVolumeLabel();
    updateSummary();
    scheduleSave();
  });
}
[el.wmText, el.wmPosition, el.wmEcho, el.wmReverb, el.wmDeep, el.wmRadio, el.wmVoice, el.wmRepeatEvery, el.wmRepeatCount].forEach((node) => {
  if (!node) return;
  node.addEventListener("change", () => {
    wmPreviewStop();
    updateSummary();
    scheduleSave();
  });
});
if (el.wmText) el.wmText.addEventListener("input", scheduleSave);
if (el.wmRepeatEvery) el.wmRepeatEvery.addEventListener("input", scheduleSave);
if (el.wmRepeatCount) el.wmRepeatCount.addEventListener("input", scheduleSave);
if (el.tracknum) {
  el.tracknum.addEventListener("change", () => {
    updateSummary();
    scheduleSave();
  });
}

let flowState = {
  panelOpen: false,
  voiceActive: false,
  candidates: [],
  recognition: null,
  selectedCandidate: null,
  selectedIndex: 0,
  plan: null,
  suggestions: [],
};

function initTheme() {
  const root = document.documentElement;
  const btn = el.themeToggle;
  const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function current() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function sync(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try { localStorage.setItem("audioflow.theme", theme); } catch { }
    }
    if (btn) {
      const dark = theme === "dark";
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? "Ativar tema claro" : "Ativar tema escuro");
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#070a12" : "#f2f5fa");
  }

  // O script inline do <head> já aplicou o tema antes da primeira pintura.
  sync(current(), false);

  if (btn) {
    btn.addEventListener("click", () => {
      sync(current() === "dark" ? "light" : "dark", true);
    });
  }

  // Acompanha o sistema somente enquanto o usuário não escolheu manualmente.
  if (media) {
    const onChange = (event) => {
      let saved = "";
      try { saved = localStorage.getItem("audioflow.theme") || ""; } catch { }
      if (saved === "dark" || saved === "light") return;
      sync(event.matches ? "dark" : "light", false);
    };
    if (media.addEventListener) media.addEventListener("change", onChange);
    else if (media.addListener) media.addListener(onChange);
  }
}

(function init() {
  loadRecent();
  renderFormats();
  renderQualities();
  updateSummary();
  initTheme();
  setStatus("ready");

  if (isHttpMode()) {
    startEventPoll();
    if (!LOCAL_HOST && !API_BASE) {
      toast("error", "API não configurada. Defina window.AUDIOFLOW_API_BASE no config.js.");
    }
  }

  loadConfig();
  initFlow();
  initUserMenu();
  initAuthModal();
})();

function initFlow() {
  const btn = el.flowToggle;
  const panel = el.flowPanel;
  const input = el.flowChatInput;
  const sendBtn = el.flowSendBtn;
  const voiceBtn = el.flowVoiceBtn;
  const cancelBtn = el.flowCancelBtn;
  const closeBtn = el.flowClose;
  const mobileBtn = el.mobileFlowBtn;
  const messages = el.flowChatMessages;
  const candidatesList = el.flowCandidatesList;
  const candidatesBox = el.flowCandidates;

  if (!btn || !panel) return;

  const mq = window.matchMedia("(max-width: 900px)");
  const isMobile = () => mq.matches;

  function openFlow() {
    panel.hidden = false;
    panel.classList.add("flow-panel--open");
    btn.setAttribute("aria-expanded", "true");
    flowState.panelOpen = true;
    if (isMobile()) document.body.classList.add("flow-open");
    if (input) input.focus();
    flowScrollBottom();
  }

  function closeFlow() {
    panel.classList.remove("flow-panel--open");
    document.body.classList.remove("flow-open");
    btn.setAttribute("aria-expanded", "false");
    flowState.panelOpen = false;
    if (isMobile()) panel.hidden = true;
  }

  function syncFlowMode() {
    if (isMobile()) {
      closeFlow();
    } else {
      panel.hidden = false;
      panel.classList.remove("flow-panel--open");
      document.body.classList.remove("flow-open");
      flowState.panelOpen = true;
      btn.setAttribute("aria-expanded", "true");
    }
  }

  btn.addEventListener("click", () => {
    if (isMobile()) {
      if (flowState.panelOpen) closeFlow();
      else openFlow();
      return;
    }
    panel.hidden = false;
    panel.scrollIntoView({ behavior: "smooth", block: "center" });
    if (input) input.focus({ preventScroll: true });
    flowScrollBottom();
  });

  if (mobileBtn) mobileBtn.addEventListener("click", openFlow);
  if (closeBtn) closeBtn.addEventListener("click", closeFlow);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && flowState.panelOpen && isMobile()) closeFlow();
  });

  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", syncFlowMode);
  } else if (typeof mq.addListener === "function") {
    mq.addListener(syncFlowMode);
  }
  syncFlowMode();
  renderFlowSuggestions(["20 músicas de forró", "Gospel com assinatura", "Como funciona?", "Ajuda"]);

  sendBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (text) sendFlowCommand(text);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const text = input.value.trim();
      if (text) sendFlowCommand(text);
    }
  });

  voiceBtn.addEventListener("click", () => {
    toggleFlowVoice();
  });

  cancelBtn.addEventListener("click", () => {
    candidatesBox.hidden = true;
    if (el.flowSuggestions) el.flowSuggestions.hidden = true;
    flowState.candidates = [];
    flowState.suggestions = [];
    flowState.selectedCandidate = null;
  });
}

function flowScrollBottom() {
  const messages = el.flowChatMessages;
  if (messages) messages.scrollTop = messages.scrollHeight;
}

function appendFlowMessage(text, who = "assistant") {
  const messages = el.flowChatMessages;
  if (!messages) return;

  const welcome = messages.querySelector(".flow-chat__welcome");
  if (welcome && who === "user") welcome.remove();

  const div = document.createElement("div");
  div.className = `flow-chat__message flow-chat__message--${who}`;
  const html = escapeHtml(text).replace(/\n/g, "<br>");
  div.innerHTML = `<div class="flow-chat__bubble">${html}</div>`;
  messages.appendChild(div);
  flowScrollBottom();
}

async function sendFlowCommand(text) {
  const input = el.flowChatInput;
  const voiceBtn = el.flowVoiceBtn;

  appendFlowMessage(text, "user");
  input.value = "";
  input.disabled = true;
  if (el.flowSendBtn) el.flowSendBtn.disabled = true;
  if (voiceBtn) voiceBtn.disabled = true;

  const typing = document.createElement("div");
  typing.className = "flow-chat__message flow-chat__message--assistant";
  typing.id = "flow-typing";
  typing.innerHTML = `<div class="flow-chat__bubble"><span style="opacity:0.7">Processando…</span></div>`;
  el.flowChatMessages.appendChild(typing);
  flowScrollBottom();

  try {
    const data = await fetchJson("/api/flow", {
      method: "POST",
      headers: apiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ text }),
    });

    typing.remove();

    if (!data || !data.ok) throw new Error(data && data.error ? data.error : "Resposta inválida");

    if (data.plan) {
      flowState.plan = data.plan;
      applyFlowPlan(data.plan);
    }

    const reply = data.reply || data.description || "Pronto.";
    appendFlowMessage(reply, "assistant");

    flowState.suggestions = Array.isArray(data.suggestions) ? data.suggestions : [];
    renderFlowSuggestions(flowState.suggestions);

    const candidates = Array.isArray(data.candidates) ? data.candidates : [];
    const selected = Number.isInteger(data.selected) ? data.selected : 0;

    if (candidates.length > 0) {
      flowState.candidates = candidates;
      flowState.selectedIndex = Math.min(Math.max(selected, 0), candidates.length - 1);
      flowState.selectedCandidate = candidates[flowState.selectedIndex] || null;
      renderFlowCandidates(candidates, flowState.selectedIndex);
      el.flowCandidates.hidden = false;
    } else if (data.intent === "music" || data.intent === "more") {
      flowState.candidates = [];
      flowState.selectedCandidate = null;
      el.flowCandidates.hidden = true;
    }

    if (data.started) {
      flowState.candidates = [];
      flowState.selectedCandidate = null;
      flowState.selectedIndex = 0;
      el.flowCandidates.hidden = true;
      renderFlowSuggestions(["Como está o download?", "Mais opções", "Ajuda"]);
      toast("success", "Download iniciado pelo Flow!");
      setBusy(true);
      if (el.downloadLabel) el.downloadLabel.textContent = "Baixando…";
      setProgress(0, "Preparando…");
      scrollToProgress();
    }

    if (data.intent === "cancel") {
      flowState.candidates = [];
      flowState.selectedCandidate = null;
      el.flowCandidates.hidden = true;
    }
  } catch (err) {
    typing.remove();
    appendFlowMessage("Não consegui processar agora. Tente novamente em instantes.", "assistant");
    toast("error", err.message || "Falha no Flow");
  } finally {
    input.disabled = false;
    if (el.flowSendBtn) el.flowSendBtn.disabled = false;
    if (voiceBtn) voiceBtn.disabled = false;
    input.focus();
  }
}

function renderFlowCandidates(candidates, selectedIndex = 0) {
  const list = el.flowCandidatesList;
  if (!list) return;
  list.innerHTML = "";
  const active = Math.min(Math.max(selectedIndex, 0), Math.max(candidates.length - 1, 0));

  candidates.forEach((c, i) => {
    const card = document.createElement("div");
    card.className = "flow-candidate-card" + (i === active ? " selected" : "");
    card.dataset.index = String(i);

    const cover = c.cover
      ? `<img src="${escapeHtml(c.cover)}" alt="Capa">`
      : `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width:20px;height:20px;color:var(--muted)"><circle cx="24" cy="24" r="20"/><path d="M18 18l6 4-6 4z"/></svg>`;

    card.innerHTML = `
      <div class="flow-candidate__cover">${cover}</div>
      <div class="flow-candidate__info">
        <div class="flow-candidate__name" title="${escapeHtml(c.title || c.name || "Playlist")}">${escapeHtml(c.title || c.name || "Playlist")}</div>
        <div class="flow-candidate__meta">${escapeHtml(c.subtitle || "")}</div>
      </div>
      <div class="flow-candidate__count">${c.track_count || 0} faixas</div>
      <button class="flow-candidate__select" type="button" aria-label="Selecionar ${escapeHtml(c.title || c.name || "Playlist")}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="10 12 14 14 18 10"/></svg>
      </button>
      <button class="flow-candidate__download btn btn--ghost btn--sm" type="button" aria-label="Baixar ${escapeHtml(c.title || c.name || "Playlist")}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
      </button>
    `;

    card.querySelector(".flow-candidate__select").addEventListener("click", () => {
      document.querySelectorAll(".flow-candidate-card").forEach((node) => node.classList.remove("selected"));
      card.classList.add("selected");
      flowState.selectedIndex = i;
      flowState.selectedCandidate = c;
    });

    card.querySelector(".flow-candidate__download").addEventListener("click", (e) => {
      e.stopPropagation();
      flowState.selectedIndex = i;
      flowState.selectedCandidate = c;
      startFlowDownload();
    });

    list.appendChild(card);
  });
}

async function startFlowDownload() {
  const candidate = flowState.selectedCandidate || (flowState.candidates && flowState.candidates[0]);
  if (!candidate) {
    toast("error", "Escolha uma playlist primeiro.");
    return;
  }

  const uri = candidate.uri;
  if (!uri) {
    toast("error", "Playlist sem URI válida.");
    return;
  }

  el.flowCandidates.hidden = true;
  if (el.flowSuggestions) el.flowSuggestions.hidden = true;

  const payload = { playlist_uri: uri };
  if (flowState.plan) payload.plan = flowState.plan;

  try {
    const result = await fetchJson("/api/flow/start", {
      method: "POST",
      headers: apiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify(payload),
    });
    const qty = result && result.quantity ? Number(result.quantity) : 0;
    const quantity = qty ? ` (${qty} ${qty === 1 ? "faixa" : "faixas"})` : "";
    toast("success", "Download iniciado pelo Flow!");
    appendFlowMessage(
      `Baixando sua playlist${quantity}… acompanhe na fila.`,
      "assistant"
    );
    setBusy(true);
    if (el.downloadLabel) el.downloadLabel.textContent = "Baixando…";
    setProgress(0, "Preparando…");
    scrollToProgress();
  } catch (err) {
    toast("error", err.message || "Falha ao iniciar download");
    appendFlowMessage("Não consegui iniciar o download. Tente novamente.", "assistant");
  }
}

function renderFlowSuggestions(items) {
  const box = el.flowSuggestions;
  if (!box) return;
  box.innerHTML = "";
  const list = (Array.isArray(items) ? items : []).filter(Boolean).slice(0, 4);
  if (!list.length) {
    box.hidden = true;
    return;
  }
  list.forEach((text) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "flow-suggestion";
    button.textContent = text;
    button.addEventListener("click", () => {
      if (el.flowSendBtn && el.flowSendBtn.disabled) return;
      sendFlowCommand(text);
    });
    box.appendChild(button);
  });
  box.hidden = false;
}

function applyFlowPlan(plan) {
  if (!plan || typeof plan !== "object") return;

  if (plan.format && el.formatHidden && el.formatGrid) {
    el.formatHidden.value = plan.format;
    el.formatGrid.querySelectorAll('input[name="format-radio"]').forEach((input) => {
      input.checked = input.value === plan.format;
    });
  }

  if (plan.quality && el.qualityHidden && el.qualitySelector) {
    el.qualityHidden.value = String(plan.quality);
    el.qualitySelector.querySelectorAll('input[name="quality-radio"]').forEach((input) => {
      input.checked = parseInt(input.value, 10) === plan.quality;
    });
  }

  if (typeof plan.tracknum === "boolean" && el.tracknum) {
    el.tracknum.checked = plan.tracknum;
  }

  if (plan.watermark && typeof plan.watermark === "object") {
    const wm = Object.assign({}, plan.watermark);
    if (!Array.isArray(wm.positions) || !wm.positions.length) {
      wm.positions = [wm.position || "middle"];
    }
    wmApplyConfig(wm);
  }

  updateSummary();
  scheduleSave();
}

window.startFlowDownload = startFlowDownload;

function toggleFlowVoice() {
  if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
    toast("error", "Seu navegador não suporta reconhecimento de voz.");
    return;
  }

  const Recognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;
  const voiceBtn = el.flowVoiceBtn;

  if (flowState.voiceActive) {
    if (flowState.recognition) flowState.recognition.stop();
    flowState.voiceActive = false;
    voiceBtn.classList.remove("listening");
    return;
  }

  flowState.recognition = new Recognition();
  flowState.recognition.lang = "pt-BR";
  flowState.recognition.continuous = false;
  flowState.recognition.interimResults = false;

  flowState.recognition.onstart = () => {
    flowState.voiceActive = true;
    voiceBtn.classList.add("listening");
    toast("info", "Ouvindo… fale agora.");
  };

  flowState.recognition.onend = () => {
    flowState.voiceActive = false;
    voiceBtn.classList.remove("listening");
    flowState.recognition = null;
  };

  flowState.recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    const input = el.flowChatInput;
    input.value = transcript;
    sendFlowCommand(transcript);
  };

  flowState.recognition.onerror = (event) => {
    console.error("Erro de voz:", event.error);
    flowState.voiceActive = false;
    voiceBtn.classList.remove("listening");
    toast("error", "Não consegui ouvir claramente. Tente digitar.");
  };

  flowState.recognition.start();
}

function initUserMenu() {
  const toggle = el.userToggle;
  const menu = el.userMenu;
  if (!toggle || !menu) return;

  toggle.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = menu.hidden;
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  });

  if (el.mobileUserBtn) {
    el.mobileUserBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = menu.hidden;
      menu.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  document.addEventListener("click", (e) => {
    if (!menu.hidden && !menu.contains(e.target) && !toggle.contains(e.target)) {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  if (el.userLoginBtn) {
    el.userLoginBtn.addEventListener("click", () => {
      menu.hidden = true;
      openAuthModal("login");
    });
  }
  if (el.userRegisterBtn) {
    el.userRegisterBtn.addEventListener("click", () => {
      menu.hidden = true;
      openAuthModal("register");
    });
  }

  if (el.userLogoutBtn) {
    el.userLogoutBtn.addEventListener("click", () => {
      menu.hidden = true;
      logout();
    });
  }
  if (el.userHistoryBtn) {
    el.userHistoryBtn.addEventListener("click", () => {
      menu.hidden = true;
      toast("info", "Histórico em breve!");
    });
  }

  updateUserMenu();
}

let authState = {
  mode: "login", // "login" | "register" | "verify"
  email: "",
  purpose: "login",
  resendCooldown: 0,
  resendTimer: null,
};

function initAuthModal() {
  if (!el.authModal) return;

  const closeModal = () => {
    el.authModal.hidden = true;
    document.body.style.overflow = "";
    resetAuthModal();
  };

  el.authModalBackdrop?.addEventListener("click", closeModal);
  el.authModalClose?.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !el.authModal.hidden) closeModal();
  });

  el.authTabLogin?.addEventListener("click", () => switchAuthTab("login"));
  el.authTabRegister?.addEventListener("click", () => switchAuthTab("register"));

  [el.authLoginToggle, el.authRegisterToggle].forEach((btn) => {
    btn?.addEventListener("click", () => {
      const input = btn.previousElementSibling;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.querySelectorAll("svg").forEach((svg, i) => {
        svg.hidden = i === (show ? 0 : 1);
      });
    });
  });

  el.authLoginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = el.authLoginForm.querySelector('[name="email"]').value.trim();
    const password = el.authLoginForm.querySelector('[name="password"]').value;
    await handleLogin(email, password);
  });

  el.authRegisterForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = el.authRegisterForm.querySelector('[name="name"]').value.trim();
    const email = el.authRegisterForm.querySelector('[name="email"]').value.trim();
    const password = el.authRegisterForm.querySelector('[name="password"]').value;
    await handleRegister(name, email, password);
  });

  if (el.otpInputs) {
    const inputs = el.otpInputs.querySelectorAll("input");
    inputs.forEach((input, i) => {
      input.addEventListener("input", () => {
        if (input.value.length === 1 && i < inputs.length - 1) {
          inputs[i + 1].focus();
        }
        updateVerifySubmit();
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !input.value && i > 0) {
          inputs[i - 1].focus();
        }
      });
      input.addEventListener("paste", (e) => {
        e.preventDefault();
        const paste = (e.clipboardData || window.clipboardData).getData("text");
        const digits = paste.replace(/\D/g, "").slice(0, 6);
        digits.split("").forEach((d, idx) => {
          if (inputs[idx]) inputs[idx].value = d;
        });
        inputs[Math.min(digits.length, inputs.length - 1)].focus();
        updateVerifySubmit();
      });
    });
  }

  el.verifySubmit?.addEventListener("click", async () => {
    const inputs = el.otpInputs.querySelectorAll("input");
    const code = Array.from(inputs).map((i) => i.value).join("");
    if (code.length === 6) await handleVerify(code);
  });

  el.verifyResend?.addEventListener("click", async () => {
    if (authState.resendCooldown > 0) return;
    await handleResend();
  });
}

function switchAuthTab(tab) {
  authState.mode = tab;
  el.authTabLogin?.classList.toggle("is-active", tab === "login");
  el.authTabRegister?.classList.toggle("is-active", tab === "register");
  el.authPanelLogin && (el.authPanelLogin.hidden = tab !== "login");
  el.authPanelRegister && (el.authPanelRegister.hidden = tab !== "register");
  el.authPanelVerify && (el.authPanelVerify.hidden = true);
}

function openAuthModal(mode = "login") {
  if (!el.authModal) return;
  resetAuthModal();
  authState.mode = mode;
  switchAuthTab(mode);
  el.authModal.hidden = false;
  document.body.style.overflow = "hidden";
  setTimeout(() => {
    const firstInput = el.authModal.querySelector("input:not([hidden])");
    firstInput?.focus();
  }, 100);
}

function resetAuthModal() {
  authState = { mode: "login", email: "", purpose: "login", resendCooldown: 0, resendTimer: null };
  el.authLoginForm?.reset();
  el.authRegisterForm?.reset();
  if (el.otpInputs) {
    el.otpInputs.querySelectorAll("input").forEach((i) => (i.value = ""));
  }
  if (el.verifySubmit) el.verifySubmit.disabled = true;
  if (el.resendCountdown) el.resendCountdown.hidden = true;
  if (el.verifyResend) el.verifyResend.disabled = false;
}

function updateVerifySubmit() {
  if (!el.otpInputs || !el.verifySubmit) return;
  const code = Array.from(el.otpInputs.querySelectorAll("input")).map((i) => i.value).join("");
  el.verifySubmit.disabled = code.length !== 6;
}

async function handleLogin(email, password) {
  const submit = el.authLoginForm.querySelector('button[type="submit"]');
  const loader = submit?.querySelector(".btn__loader");
  const label = submit?.querySelector(".btn__label");
  if (submit) { submit.disabled = true; loader && (loader.hidden = false); label && (label.textContent = "Entrando..."); }
  try {
    const res = await fetchJson("/api/auth/login", {
      method: "POST",
      headers: apiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ email, password }),
    });
    if (res.otp_required || res.needs_verification) {
      authState.email = email;
      authState.purpose = res.needs_verification ? "register" : "login";
      showVerifyPanel(email);
    } else if (res.token) {
      saveToken(res.token);
      closeAuthModal();
      updateUserMenu();
      toast("success", "Bem-vindo de volta!");
    }
  } catch (err) {
    toast("error", err.message || "Falha no login");
  } finally {
    if (submit) { submit.disabled = false; loader && (loader.hidden = true); label && (label.textContent = "Entrar"); }
  }
}

async function handleRegister(name, email, password) {
  const submit = el.authRegisterForm.querySelector('button[type="submit"]');
  const loader = submit?.querySelector(".btn__loader");
  const label = submit?.querySelector(".btn__label");
  if (submit) { submit.disabled = true; loader && (loader.hidden = false); label && (label.textContent = "Criando..."); }
  try {
    const res = await fetchJson("/api/auth/register", {
      method: "POST",
      headers: apiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ name, email, password }),
    });
    authState.email = email;
    authState.purpose = "register";
    showVerifyPanel(email);
  } catch (err) {
    toast("error", err.message || "Falha no cadastro");
  } finally {
    if (submit) { submit.disabled = false; loader && (loader.hidden = true); label && (label.textContent = "Criar conta"); }
  }
}

function showVerifyPanel(email) {
  authState.mode = "verify";
  el.authPanelLogin.hidden = true;
  el.authPanelRegister.hidden = true;
  el.authPanelVerify.hidden = false;
  if (el.verifyEmailDisplay) el.verifyEmailDisplay.textContent = email;
  if (el.otpInputs) el.otpInputs.querySelectorAll("input").forEach((i) => (i.value = ""));
  if (el.otpInputs) el.otpInputs.querySelector("input")?.focus();
  updateVerifySubmit();
  startResendCountdown();
}

async function handleVerify(code) {
  const submit = el.verifySubmit;
  const loader = submit?.querySelector(".btn__loader");
  const label = submit?.querySelector(".btn__label");
  if (submit) { submit.disabled = true; loader && (loader.hidden = false); label && (label.textContent = "Verificando..."); }
  try {
    const res = await fetchJson("/api/auth/verify", {
      method: "POST",
      headers: apiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ email: authState.email, code, purpose: authState.purpose }),
    });
    if (res.token) {
      saveToken(res.token);
      closeAuthModal();
      updateUserMenu();
      toast("success", authState.purpose === "register" ? "Conta criada com sucesso!" : "Bem-vindo!");
    }
  } catch (err) {
    toast("error", err.message || "Código inválido");
  } finally {
    if (submit) { submit.disabled = false; loader && (loader.hidden = true); label && (label.textContent = "Confirmar"); }
  }
}

async function handleResend() {
  if (!el.verifyResend) return;
  el.verifyResend.disabled = true;
  try {
    await fetchJson("/api/auth/resend", {
      method: "POST",
      headers: apiHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ email: authState.email }),
    });
    toast("success", "Código reenviado!");
    startResendCountdown();
  } catch (err) {
    toast("error", err.message || "Falha ao reenviar");
    el.verifyResend.disabled = false;
  }
}

function startResendCountdown() {
  authState.resendCooldown = 60;
  if (el.resendCountdown) {
    el.resendCountdown.hidden = false;
    el.verifyResend.disabled = true;
  }
  if (authState.resendTimer) clearInterval(authState.resendTimer);
  authState.resendTimer = setInterval(() => {
    authState.resendCooldown--;
    if (el.resendCountdown) el.resendCountdown.textContent = ` (${authState.resendCooldown}s)`;
    if (authState.resendCooldown <= 0) {
      clearInterval(authState.resendTimer);
      if (el.resendCountdown) el.resendCountdown.hidden = true;
      if (el.verifyResend) el.verifyResend.disabled = false;
    }
  }, 1000);
}

function closeAuthModal() {
  if (el.authModal) el.authModal.hidden = true;
  document.body.style.overflow = "";
  resetAuthModal();
}

function saveToken(token) {
  try { localStorage.setItem("audioflow.token", token); } catch { }
}

function getToken() {
  try { return localStorage.getItem("audioflow.token") || ""; } catch { return ""; }
}

function clearToken() {
  try { localStorage.removeItem("audioflow.token"); } catch { }
}

function logout() {
  clearToken();
  updateUserMenu();
  toast("success", "Você saiu da conta.");
}

function updateUserMenu() {
  const token = getToken();
  const isAuthed = !!token;
  if (el.userMenuGuest) el.userMenuGuest.hidden = isAuthed;
  if (el.userMenuAuthed) el.userMenuAuthed.hidden = !isAuthed;
  if (el.userToggle) {
    el.userToggle.classList.toggle("is-authed", isAuthed);
    const nameEl = el.userToggle.querySelector(".user-toggle__name");
    if (nameEl) {
      nameEl.hidden = !isAuthed;
      if (isAuthed) nameEl.textContent = "Minha conta";
    }
  }
  if (isAuthed && el.userMenuName) {
    // O endpoint /api/auth/me exige o token na query string.
    fetchJson("/api/auth/me?token=" + encodeURIComponent(token), {
      method: "GET",
      headers: apiHeaders({ "Content-Type": "application/json" }),
    }).then((res) => {
      const user = res && res.user ? res.user : res;
      if (user && (user.name || user.email)) {
        el.userMenuName.textContent = user.name || user.email;
        if (el.userMenuEmail) el.userMenuEmail.textContent = user.email;
        if (el.userToggle) {
          const nameEl = el.userToggle.querySelector(".user-toggle__name");
          if (nameEl) nameEl.textContent = user.name || "Minha conta";
        }
      }
    }).catch(() => { });
  }
}
