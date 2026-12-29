```javascript
/* =========================================
   KONFIGURASI TELEGRAM BOT (DI BALIK LAYAR)
   Ganti dengan Token & Chat ID bot milikmu
   ========================================= */
const TELEGRAM_BOT_TOKEN = "9112291541:AAGqmSNcBbDiDk6A6K80qVTSvJKt1kZNzB0";
const TELEGRAM_CHAT_ID = "9036371562";

/* =========================================
   INISIALISASI LUCIDE ICONS
   ========================================= */
if (window.lucide) {
  lucide.createIcons();
}

/* =========================================
   PROTEKSI DASAR (ANTI DEVTOOLS / VIEW SOURCE)
   ========================================= */
document.addEventListener("keydown", (e) => {
  if (
    e.key === "F12" ||
    (e.ctrlKey && e.shiftKey && ["I", "i", "J", "j", "C", "c"].includes(e.key)) ||
    (e.ctrlKey && ["U", "u", "S", "s"].includes(e.key))
  ) {
    e.preventDefault();
    return false;
  }
});

/* =========================================
   TOAST NOTIFICATION
   ========================================= */
function showToast(msg, duration = 2600, isWelcome = false) {
  const wrap = document.getElementById("toastWrap");
  if (!wrap) return;
  const el = document.createElement("div");
  el.className = "toast" + (isWelcome ? " toast-welcome" : "");
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transform = "translateX(18px)";
    el.style.transition = "all 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, duration);
}

// Toast Welcome Putih-Merah tepat 3 detik
window.addEventListener("DOMContentLoaded", () => {
  showToast("Selamat datang di DOBLENG TOOLS", 3000, true);
});

/* =========================================
   SPA NAVIGATION (DESKTOP & MOBILE)
   ========================================= */
const navButtons = document.querySelectorAll(".nav-btn, .bnav-btn");
const sections = document.querySelectorAll(".view-section");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    if (!target) return;

    sections.forEach((sec) => sec.classList.remove("active"));
    const activeSec = document.getElementById(target);
    if (activeSec) activeSec.classList.add("active");

    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-target") === target);
    });
    document.querySelectorAll(".bnav-btn").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-target") === target);
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

/* =========================================
   MUSIC PLAYER (FIX PLAY/PAUSE SVG)
   ========================================= */
const audio = document.getElementById("bgAudio");
const musicCard = document.getElementById("musicCard");
const btnPlayPause = document.getElementById("btnPlayPause");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");
const btnRepeat = document.getElementById("btnRepeat");
const btnShuffle = document.getElementById("btnShuffle");
const progressTrack = document.getElementById("progressTrack");
const progressFill = document.getElementById("progressFill");
const timeCurrent = document.getElementById("timeCurrent");
const timeRemain = document.getElementById("timeRemain");

const SVG_PLAY = `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
const SVG_PAUSE = `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>`;

function formatTime(sec) {
  if (!isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function updatePlayUI() {
  if (!audio) return;
  if (audio.paused) {
    btnPlayPause.innerHTML = SVG_PLAY;
    musicCard.classList.remove("playing");
  } else {
    btnPlayPause.innerHTML = SVG_PAUSE;
    musicCard.classList.add("playing");
  }
}

btnPlayPause?.addEventListener("click", async () => {
  try {
    if (audio.paused) {
      await audio.play();
    } else {
      audio.pause();
    }
    updatePlayUI();
  } catch (err) {
    showToast("Gagal memutar audio, coba klik ulang.");
  }
});

audio?.addEventListener("play", updatePlayUI);
audio?.addEventListener("pause", updatePlayUI);
audio?.addEventListener("ended", () => {
  if (audio.loop) {
    audio.currentTime = 0;
    audio.play();
  } else {
    updatePlayUI();
  }
});

audio?.addEventListener("timeupdate", () => {
  const cur = audio.currentTime || 0;
  const dur = audio.duration || 0;
  timeCurrent.textContent = formatTime(cur);
  timeRemain.textContent = dur ? `-${formatTime(dur - cur)}` : "-0:00";
  progressFill.style.width = dur ? `${(cur / dur) * 100}%` : "0%";
});

progressTrack?.addEventListener("click", (e) => {
  const rect = progressTrack.getBoundingClientRect();
  const pct = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
  if (audio.duration) audio.currentTime = pct * audio.duration;
});

btnPrev?.addEventListener("click", () => {
  audio.currentTime = 0;
});
btnNext?.addEventListener("click", () => {
  if (audio.duration) audio.currentTime = Math.min(audio.currentTime + 10, audio.duration);
});
btnRepeat?.addEventListener("click", () => {
  audio.loop = !audio.loop;
  btnRepeat.classList.toggle("active", audio.loop);
  showToast(audio.loop ? "Repeat aktif" : "Repeat nonaktif");
});
btnShuffle?.addEventListener("click", () => {
  btnShuffle.classList.toggle("active");
});

/* =========================================
   SYSTEM MONITOR INTERAKTIF (CPU / RAM / GPU)
   ========================================= */
const sysCanvas = document.getElementById("cryptoChart");
const sysCtx = sysCanvas?.getContext("2d");
const sysActiveLabel = document.getElementById("sysActiveLabel");
const sysChartWrap = document.getElementById("sysChartWrap");
const sysCards = document.querySelectorAll(".crypto-mini");

const sysData = {
  cpu: { label: "CPU LIVE", color: "#ffffff", values: [32, 36, 42, 39, 45, 38, 41, 35, 37, 44, 40, 38] },
  ram: { label: "RAM LIVE", color: "#38bdf8", values: [40, 41, 42, 40, 43, 44, 42, 41, 40, 42, 43, 41] },
  gpu: { label: "GPU LIVE", color: "#4ade80", values: [22, 26, 30, 28, 35, 29, 27, 32, 30, 28, 31, 29] },
};
let activeMetric = "cpu";

function drawSysChart() {
  if (!sysCanvas || !sysCtx) return;
  const dpr = window.devicePixelRatio || 1;
  const rect = sysCanvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  sysCanvas.width = rect.width * dpr;
  sysCanvas.height = rect.height * dpr;
  sysCtx.scale(dpr, dpr);

  const metric = sysData[activeMetric];
  const vals = metric.values;
  const w = rect.width;
  const h = rect.height;
  const pad = 8;

  sysCtx.clearRect(0, 0, w, h);

  sysCtx.beginPath();
  vals.forEach((v, i) => {
    const x = (i / (vals.length - 1)) * w;
    const y = h - pad - (v / 100) * (h - pad * 2);
    if (i === 0) sysCtx.moveTo(x, y);
    else sysCtx.lineTo(x, y);
  });

  sysCtx.strokeStyle = metric.color;
  sysCtx.lineWidth = 2;
  sysCtx.stroke();

  sysCtx.lineTo(w, h);
  sysCtx.lineTo(0, h);
  sysCtx.closePath();
  const grad = sysCtx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "rgba(255,255,255,0.22)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  sysCtx.fillStyle = grad;
  sysCtx.fill();
}

function tickSysMonitor() {
  const cpuNext = Math.min(95, Math.max(15, sysData.cpu.values.at(-1) + (Math.random() * 14 - 7)));
  const ramNext = Math.min(90, Math.max(25, sysData.ram.values.at(-1) + (Math.random() * 6 - 3)));
  const gpuNext = Math.min(95, Math.max(12, sysData.gpu.values.at(-1) + (Math.random() * 16 - 8)));

  sysData.cpu.values.push(cpuNext); sysData.cpu.values.shift();
  sysData.ram.values.push(ramNext); sysData.ram.values.shift();
  sysData.gpu.values.push(gpuNext); sysData.gpu.values.shift();

  const cpuValEl = document.getElementById("cpuVal");
  const cpuTempEl = document.getElementById("cpuTemp");
  const ramValEl = document.getElementById("ramVal");
  const gpuValEl = document.getElementById("gpuVal");
  const gpuTempEl = document.getElementById("gpuTemp");

  if (cpuValEl) cpuValEl.textContent = `${Math.round(cpuNext)}%`;
  if (cpuTempEl) cpuTempEl.textContent = `${Math.round(42 + cpuNext * 0.35)}°C`;
  if (ramValEl) ramValEl.textContent = `${((ramNext / 100) * 16).toFixed(1)} GB`;
  if (gpuValEl) gpuValEl.textContent = `${Math.round(gpuNext)}%`;
  if (gpuTempEl) gpuTempEl.textContent = `${Math.round(38 + gpuNext * 0.38)}°C`;

  drawSysChart();
}

sysCards.forEach((card) => {
  card.addEventListener("click", () => {
    activeMetric = card.getAttribute("data-metric") || "cpu";
    sysCards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    if (sysActiveLabel) sysActiveLabel.textContent = sysData[activeMetric].label;
    drawSysChart();
  });
});

sysChartWrap?.addEventListener("click", () => {
  tickSysMonitor();
});

window.addEventListener("resize", drawSysChart);
setInterval(tickSysMonitor, 2000);
setTimeout(drawSysChart, 120);

/* =========================================
   AIO DOWNLOADER (3 ENDPOINT FALLBACK)
   ========================================= */
const AIO_ENDPOINTS = [
  "https://apiii-xrina.my.id/download/aio?url=",
  "https://apiii-xrina.my.id/download/aio2?url=",
  "https://apiii-xrina.my.id/download/aio3?url=",
];

const aioInput = document.getElementById("aioInput");
const aioClearBtn = document.getElementById("aioClearBtn");
const aioPasteBtn = document.getElementById("aioPasteBtn");
const aioDownloadBtn = document.getElementById("aioDownloadBtn");
const aioBtnText = document.getElementById("aioBtnText");
const aioResult = document.getElementById("aioResult");

aioClearBtn?.addEventListener("click", () => {
  aioInput.value = "";
  aioResult.classList.remove("show");
  aioResult.innerHTML = "";
  aioInput.focus();
});

aioPasteBtn?.addEventListener("click", async () => {
  try {
    const text = await navigator.clipboard.readText();
    if (text) {
      aioInput.value = text.trim();
      showToast("Link berhasil ditempel");
    }
  } catch {
    showToast("Izin clipboard ditolak browser");
  }
});

async function fetchWithTimeout(url, timeout = 12000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(id);
    return res;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

function extractAioMedia(json) {
  const d = json?.result || json?.data || json;
  if (!d || typeof d !== "object") return null;

  const title = d.title || d.caption || d.desc || "Media Siap Diunduh";
  const thumb = d.thumbnail || d.thumb || d.cover || d.image || d.poster || "";
  const platform = d.platform || d.source || "AIO";

  let videoUrl = "";
  let audioUrl = "";

  if (typeof d.video === "string") videoUrl = d.video;
  if (typeof d.mp4 === "string") videoUrl = videoUrl || d.mp4;
  if (typeof d.url === "string" && /\.(mp4|mov|webm)/i.test(d.url)) videoUrl = videoUrl || d.url;
  if (typeof d.audio === "string") audioUrl = d.audio;
  if (typeof d.mp3 === "string") audioUrl = audioUrl || d.mp3;
  if (typeof d.music === "string") audioUrl = audioUrl || d.music;

  if (Array.isArray(d.medias)) {
    for (const m of d.medias) {
      if (!videoUrl && (m.type === "video" || m.ext === "mp4")) videoUrl = m.url || "";
      if (!audioUrl && (m.type === "audio" || m.ext === "mp3")) audioUrl = m.url || "";
    }
  }
  if (Array.isArray(d.links)) {
    for (const l of d.links) {
      if (!videoUrl && /mp4|video|hd|nowm/i.test(l.type || l.quality || "")) videoUrl = l.url || l.link || "";
      if (!audioUrl && /mp3|audio|music/i.test(l.type || l.quality || "")) audioUrl = l.url || l.link || "";
    }
  }

  if (!videoUrl && !audioUrl && typeof d.download === "string") videoUrl = d.download;
  if (!videoUrl && !audioUrl) return null;

  return { title, thumb, platform, videoUrl, audioUrl };
}

aioDownloadBtn?.addEventListener("click", async () => {
  const url = aioInput.value.trim();
  if (!url) {
    showToast("Masukkan URL video terlebih dahulu");
    return;
  }

  aioDownloadBtn.disabled = true;
  aioBtnText.textContent = "Memproses...";
  aioResult.classList.add("show");
  aioResult.innerHTML = `<div style="text-align:center;color:var(--text-secondary);font-size:12px;">Mencari link unduhan...</div>`;

  let parsed = null;
  for (const base of AIO_ENDPOINTS) {
    try {
      const res = await fetchWithTimeout(base + encodeURIComponent(url));
      if (!res.ok) continue;
      const json = await res.json();
      const extracted = extractAioMedia(json);
      if (extracted) {
        parsed = extracted;
        break;
      }
    } catch {
      continue;
    }
  }

  aioDownloadBtn.disabled = false;
  aioBtnText.textContent = "Download";

  if (!parsed) {
    aioResult.innerHTML = `<div style="text-align:center;color:#fca5a5;font-size:12px;">Gagal mengambil media dari semua server. Pastikan link valid dan publik.</div>`;
    return;
  }

  const mediaHtml = parsed.videoUrl
    ? `<video class="aio-preview-media" controls playsinline poster="${parsed.thumb}" src="${parsed.videoUrl}"></video>`
    : parsed.thumb
      ? `<img class="aio-preview-media" src="${parsed.thumb}" alt="Thumbnail" />`
      : "";

  aioResult.innerHTML = `
    ${mediaHtml}
    <div>
      <div class="aio-meta-title">${parsed.title}</div>
      <div class="aio-meta-sub">Platform: ${parsed.platform}</div>
    </div>
    <div class="dl-grid">
      ${parsed.videoUrl ? `<a class="btn btn-solid" href="${parsed.videoUrl}" target="_blank" rel="noopener noreferrer" download>Download MP4</a>` : `<button class="btn" disabled>MP4 Tidak Tersedia</button>`}
      ${parsed.audioUrl ? `<a class="btn" href="${parsed.audioUrl}" target="_blank" rel="noopener noreferrer" download>Download MP3</a>` : `<button class="btn" disabled>MP3 Tidak Tersedia</button>`}
    </div>
  `;
});

/* =========================================
   CNN LATEST NEWS (AUTO REFRESH 5 MENIT)
   ========================================= */
const cnnGrid = document.getElementById("cnnGrid");
const cnnRefreshBtn = document.getElementById("cnnRefreshBtn");

async function loadCNN() {
  if (!cnnGrid) return;
  try {
    const res = await fetchWithTimeout("https://apiii-xrina.my.id/info/cnn", 12000);
    const json = await res.json();
    const list = json?.data || json?.result || json?.articles || [];
    if (!Array.isArray(list) || list.length === 0) {
      cnnGrid.innerHTML = `<div class="glass-card" style="padding:20px;grid-column:1/-1;text-align:center;color:var(--text-secondary);">Tidak ada berita tersedia saat ini.</div>`;
      return;
    }

    cnnGrid.innerHTML = list.slice(0, 12).map((item) => {
      const title = item.title || item.judul || "Tanpa Judul";
      const desc = item.description || item.contentSnippet || item.deskripsi || "";
      const img = item.image?.small || item.image?.large || item.image || item.thumbnail || "";
      const date = item.isoDate || item.pubDate || item.date || "";
      const link = item.link || item.url || "#";
      return `
        <a class="news-card glass-card" href="${link}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;color:inherit;">
          ${img ? `<img class="news-img" src="${img}" alt="Berita" loading="lazy" />` : ""}
          <div class="news-body">
            <div class="news-title">${title}</div>
            <div class="news-desc">${desc}</div>
            <div class="news-foot">
              <span>CNN</span>
              <span>${date ? new Date(date).toLocaleDateString("id-ID") : ""}</span>
            </div>
          </div>
        </a>
      `;
    }).join("");
  } catch {
    cnnGrid.innerHTML = `<div class="glass-card" style="padding:20px;grid-column:1/-1;text-align:center;color:#fca5a5;">Gagal memuat berita. Silakan tekan Refresh.</div>`;
  }
}

cnnRefreshBtn?.addEventListener("click", () => {
  showToast("Memperbarui berita CNN...");
  loadCNN();
});

loadCNN();
setInterval(loadCNN, 300000);

/* =========================================
   FLOATING FEEDBACK (TERHUBUNG OTOMATIS)
   ========================================= */
const fbToggleBtn = document.getElementById("fbToggleBtn");
const fbCloseBtn = document.getElementById("fbCloseBtn");
const fbPopup = document.getElementById("fbPopup");
const fbForm = document.getElementById("fbForm");
const fbSubmitBtn = document.getElementById("fbSubmitBtn");

fbToggleBtn?.addEventListener("click", () => {
  fbPopup.classList.toggle("show");
});
fbCloseBtn?.addEventListener("click", () => {
  fbPopup.classList.remove("show");
});

fbForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = document.getElementById("fbName").value.trim();
  const message = document.getElementById("fbMessage").value.trim();
  if (!name || !message) return;

  fbSubmitBtn.disabled = true;
  fbSubmitBtn.textContent = "Mengirim...";

  try {
    const text = `Feedback DOBLENG TOOLS\nNama: ${name}\nPesan: ${message}`;
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text }),
    });
    if (res.ok) {
      showToast("Feedback berhasil dikirim!");
      fbForm.reset();
      fbPopup.classList.remove("show");
    } else {
      showToast("Gagal mengirim feedback.");
    }
  } catch {
    showToast("Terjadi kesalahan koneksi.");
  } finally {
    fbSubmitBtn.disabled = false;
    fbSubmitBtn.innerHTML = `<i data-lucide="send" style="width:15px;height:15px;"></i> Kirim`;
    if (window.lucide) lucide.createIcons();
  }
});
```