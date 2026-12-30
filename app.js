'use strict';
const D = window.SITE_DATA;
const $ = (s, host = document) => host.querySelector(s);
const all = (s, host = document) => [...host.querySelectorAll(s)];
let zh = (new URLSearchParams(location.search).get('lang') || '').startsWith('zh');
const t = (en, cn) => (zh ? cn : en);
const tr = (s) => (typeof s === 'string' && s.includes('|') ? s.split('|')[+zh] : s);

const play = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 4 20 12 6 20Z"/></svg>';
const pause =
  '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>';
const arrow =
  '<svg viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7" stroke="currentColor" stroke-width="1.7" fill="none"/></svg>';
const fsIcon =
  '<svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const fsExitIcon =
  '<svg viewBox="0 0 24 24"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const mutedIcon =
  '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 9l5 6M22 9l-5 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const soundIcon =
  '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4zM17 8.5a5 5 0 0 1 0 7M19.8 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
const githubIcon =
  '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>';
const paperIcon =
  '<svg viewBox="0 0 24 24"><path d="M6 3h8l5 5v13H6z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"/><path d="M14 3v5h5M9 13h6M9 17h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/></svg>';
const arxivIcon =
  '<svg viewBox="0 0 24 24"><path d="M6 4h12v17l-6-4-6 4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"/></svg>';
const ckptIcon =
  '<svg viewBox="0 0 24 24"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"/><path d="M4 7.5 12 12l8-4.5M12 12v9" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"/></svg>';
const citeIcon =
  '<svg viewBox="0 0 24 24"><path d="M7 7h10M7 12h10M7 17h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/></svg>';

const icon = (label, body, cls = '') =>
  `<button type="button" class="round ${cls}" aria-label="${label}">${body}</button>`;
const num = (n) => String(n).padStart(2, '0');
const fmtTime = (sec) => {
  const s = Math.max(0, Math.floor(sec || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

const views = [
  ['overview', 'Overview|概览'],
  ['benchmarks', 'Results|主结果'],
  ['method', 'Method|方法'],
  ['gallery', 'Gallery|仿真画廊'],
  ['robustness', 'Robustness|鲁棒与泛化'],
  ['real', 'Real-World|真机部署'],
  ['cite', 'Resources|资源'],
];
const mark = `<a class="word" href="#overview"><img src="./mark.svg" width="28" alt="">FlashMimic</a>`;
const cap = (s) => `<div class="cap">${tr(s)}</div>`;
const lead = (i, heading, copy) =>
  `<div class="lead"><div>${cap(num(i) + '　 /　 ' + tr(views[i][1]))}<h2>${tr(heading)}</h2></div><p>${tr(copy)}</p></div>`;
const section = (i, content, cls = '') =>
  `<section id="${views[i][0]}" class="${cls}">${content}</section>`;
const note = (s) => `<p class="note">${tr(s)}</p>`;
const btn = (s, cls = '') => `<button type="button" class="pill ${cls}">${tr(s)}</button>`;

function detectBestCodec(probe = document.createElement('video'), ua = navigator.userAgent) {
  const safari =
    (/Safari/i.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|Firefox|FxiOS/i.test(ua)) ||
    /iPhone|iPad|iPod/i.test(ua);
  const canHevc = !!(
    probe.canPlayType('video/mp4; codecs="hvc1.1.6.L123.B0"') ||
    probe.canPlayType('video/mp4; codecs="hvc1.1.6.L93.B0"')
  );
  const canAv1 = !!probe.canPlayType('video/mp4; codecs="av01.0.08M.08"');
  if (safari) return canHevc ? 'hevc' : canAv1 ? 'av1' : 'h264';
  return canAv1 ? 'av1' : canHevc ? 'hevc' : 'h264';
}
const preferredCodec = detectBestCodec();
const codecSuffix = (c = preferredCodec) => (c === 'av1' ? '.av1.mp4' : c === 'hevc' ? '.hevc.mp4' : '.mp4');
const resolveVideoSrc = (v, forceH264 = false) =>
  v.dataset.base ? v.dataset.base + (forceH264 ? '.mp4' : codecSuffix()) : v.dataset.src || v.getAttribute('src') || '';

const MEDIA_CONFIG = {
  filmBase: './media/FlashMimic_Showcase_v8',
  filmPoster: './media/film_v8.webp',
  filmDurationSec: 77.0,
  filmDuration: '01:17',
  filmHasAudio: true,
  studioMultiCodec: true,
  realBaseDir: './real',
  studioBaseDir: './media',
};

const filmChapters = [
  [0.0, '00:00', 'Opening|开场'],
  [3.6, '00:03', 'Single-GPU Training|单卡训练'],
  [7.9, '00:07', 'Unitree G1 in Motion|Unitree G1 动作展示'],
  [21.6, '00:21', 'Fast & Precise|速度与精度'],
  [25.8, '00:25', 'Matched Budget Comparison|等预算对比'],
  [31.3, '00:31', 'Terrain & Perturbations|地形与外扰'],
  [47.7, '00:47', 'EngineAI T800|扩展至 T800'],
  [57.6, '00:57', 'Real-World Unitree G1|Unitree G1 真机部署'],
  [73.3, '01:13', 'FlashMimic|片尾'],
];

const video = (id, label, eager = false) => {
  const base = `${MEDIA_CONFIG.studioBaseDir}/${id}`;
  const srcAttr = eager
    ? MEDIA_CONFIG.studioMultiCodec
      ? `data-base="${base}" src="${base}${codecSuffix()}" data-keep-src="1"`
      : `src="${base}.mp4" data-keep-src="1"`
    : MEDIA_CONFIG.studioMultiCodec
      ? `data-base="${base}" data-src="${base}.mp4"`
      : `data-src="${base}.mp4"`;
  return `<video autoplay muted playsinline loop preload="${eager ? 'auto' : 'none'}" poster="${base}.webp" ${srcAttr} aria-label="${tr(label)}"></video>`;
};
const realVideo = (id, label, extra = '') =>
  `<video autoplay muted playsinline loop preload="none" poster="${MEDIA_CONFIG.realBaseDir}/${id}.webp" data-base="${MEDIA_CONFIG.realBaseDir}/${id}" data-vid-id="${id}" ${extra} aria-label="${tr(label)}"></video>`;

function chapterForTime(sec) {
  let idx = 0;
  for (let k = 0; k < filmChapters.length; k++) {
    if (sec >= filmChapters[k][0] - 0.08) idx = k;
  }
  return idx;
}

function scrubberHTML(chapters = [], durationLabel = MEDIA_CONFIG.filmDuration, hasAudio = false) {
  const dur = MEDIA_CONFIG.filmDurationSec;
  const nodesHtml = chapters
    .map(([sec, tc, label], k) => {
      const pctNum = (sec / dur) * 100;
      const pct = pctNum.toFixed(3);
      const edge = k === 0 || pctNum < 14 ? 'left' : k === chapters.length - 1 || pctNum > 86 ? 'right' : 'mid';
      return `<button type="button" class="fm-node ${k === 0 ? 'active' : ''}" data-seek="${sec}" data-edge="${edge}" style="left:${pct}%" aria-label="${tc} ${tr(label)}"><i class="fm-dot"></i><span class="fm-tip"><b>${tc}</b>${tr(label)}</span></button>`;
    })
    .join('');
  return `<div class="fm-controls-wrap">
  <div class="fm-scrubber" role="slider" tabindex="0" aria-label="${t('Seek video', '拖动进度条')}" aria-valuemin="0" aria-valuemax="${dur}" aria-valuenow="0">
    <div class="fm-track"><div class="fm-buffered"></div><div class="fm-played"></div><div class="fm-thumb"></div></div>
    ${chapters.length ? `<div class="fm-nodes">${nodesHtml}</div>` : ''}
    <div class="fm-hover-tip" aria-hidden="true"></div>
  </div>
  <div class="fm-bar-meta">
    <div class="fm-meta-left">
      <button type="button" class="fm-ctl fm-play" aria-label="${t('Pause', '暂停')}">${pause}</button>
      <span class="fm-chapter-now">${chapters.length ? `<b>${chapters[0][1]}</b>${tr(chapters[0][2])}` : ''}</span>
    </div>
    <div class="fm-meta-right">
      <span class="fm-time">0:00 / ${durationLabel}</span>
      <button type="button" class="fm-ctl fm-mute${hasAudio ? ' sound-prompt' : ''}" aria-pressed="false" aria-label="${t('Unmute sound', '开启声音')}"><span class="fm-mute-ic">${mutedIcon}</span>${hasAudio ? `<span class="fm-mute-txt">${t('Sound', '开启声音')}</span>` : ''}</button>
      <button type="button" class="fm-ctl fm-fs" aria-label="${t('Fullscreen', '全屏播放')}">${fsIcon}</button>
    </div>
  </div>
</div>`;
}

function bindCustomPlayer(v, wrapEl, opts = {}) {
  const {
    chapters = [],
    playerContainer = wrapEl.parentElement,
    onFullscreenFallback = null,
    fallbackDuration = MEDIA_CONFIG.filmDurationSec,
    hasAudio = false,
  } = opts;
  const scrubber = $('.fm-scrubber', wrapEl);
  const bufferedEl = $('.fm-buffered', wrapEl);
  const playedEl = $('.fm-played', wrapEl);
  const thumbEl = $('.fm-thumb', wrapEl);
  const hoverTip = $('.fm-hover-tip', wrapEl);
  const playBtn = $('.fm-play', wrapEl);
  const muteBtn = $('.fm-mute', wrapEl);
  const muteIc = $('.fm-mute-ic', muteBtn);
  const fsBtn = $('.fm-fs', wrapEl);
  const timeEl = $('.fm-time', wrapEl);
  const chapNowEl = $('.fm-chapter-now', wrapEl);
  const nodeBtns = all('.fm-node', wrapEl);
  let userTouchedMute = !v.muted;

  const getDur = () => (Number.isFinite(v.duration) && v.duration > 0 ? v.duration : fallbackDuration);

  function syncBuffered() {
    const dur = getDur();
    let maxEnd = 0;
    try {
      for (let k = 0; k < v.buffered.length; k++) {
        if (v.buffered.end(k) > maxEnd) maxEnd = v.buffered.end(k);
      }
    } catch {}
    const pct = dur > 0 ? Math.min(100, (maxEnd / dur) * 100) : 0;
    bufferedEl.style.width = pct.toFixed(2) + '%';
  }

  function syncPlayState() {
    playBtn.innerHTML = v.paused ? play : pause;
    playBtn.setAttribute('aria-label', v.paused ? t('Play', '播放') : t('Pause', '暂停'));
    if (muteIc) muteIc.innerHTML = v.muted ? mutedIcon : soundIcon;
    else muteBtn.innerHTML = v.muted ? mutedIcon : soundIcon;
    muteBtn.setAttribute('aria-pressed', String(!v.muted));
    muteBtn.setAttribute('aria-label', v.muted ? t('Unmute sound', '开启声音') : t('Mute', '静音'));
    muteBtn.classList.toggle('sound-prompt', hasAudio && v.muted && !userTouchedMute);
    muteBtn.classList.toggle('sound-on', hasAudio && !v.muted);
    const inFs = document.fullscreenElement === playerContainer || document.webkitFullscreenElement === playerContainer;
    fsBtn.innerHTML = inFs ? fsExitIcon : fsIcon;
    fsBtn.setAttribute('aria-label', inFs ? t('Exit fullscreen', '退出全屏') : t('Fullscreen', '全屏播放'));
  }

  function syncTime() {
    const dur = getDur();
    const cur = v.currentTime || 0;
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;
    playedEl.style.width = pct.toFixed(2) + '%';
    thumbEl.style.left = pct.toFixed(2) + '%';
    scrubber.setAttribute('aria-valuemax', dur.toFixed(1));
    scrubber.setAttribute('aria-valuenow', cur.toFixed(1));
    timeEl.textContent = `${fmtTime(cur)} / ${fmtTime(dur)}`;
    if (chapters.length) {
      const idx = chapterForTime(cur);
      nodeBtns.forEach((b, k) => {
        b.classList.toggle('active', k === idx);
        b.classList.toggle('passed', k < idx);
      });
      chapNowEl.innerHTML = `<b>${chapters[idx][1]}</b>${tr(chapters[idx][2])}`;
    }
    syncBuffered();
  }

  function seekTo(targetSec, resume = true) {
    const dur = getDur();
    const clamped = Math.max(0, Math.min(dur, targetSec));
    if (resume) {
      v._userPaused = false;
      v._wantPlay = true;
    }
    if (!v.getAttribute('src')) {
      v._pendingSeek = clamped;
      requestPlay(v, true);
    } else if (v.readyState >= 1) {
      v.currentTime = clamped;
      v._pendingSeek = null;
      if (resume) v.play().catch(() => {});
    } else {
      v._pendingSeek = clamped;
      if (resume) v.play().catch(() => {});
    }
    syncTime();
  }

  function fracFromEvent(e) {
    const r = scrubber.getBoundingClientRect();
    return Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
  }

  let dragging = false;
  scrubber.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.fm-node')) return;
    dragging = true;
    scrubber.classList.add('dragging');
    scrubber.setPointerCapture?.(e.pointerId);
    seekTo(fracFromEvent(e) * getDur(), !v.paused);
  });
  scrubber.addEventListener('pointermove', (e) => {
    const f = fracFromEvent(e);
    const sec = f * getDur();
    if (dragging) seekTo(sec, !v.paused);
    if (!e.target.closest('.fm-node')) {
      const clampedLeft = Math.max(8, Math.min(92, f * 100));
      hoverTip.style.left = clampedLeft.toFixed(1) + '%';
      const chapLabel = chapters.length ? ` ${tr(chapters[chapterForTime(sec)][2])}` : '';
      hoverTip.innerHTML = `<b>${fmtTime(sec)}</b>${chapLabel}`;
      hoverTip.classList.add('show');
    } else {
      hoverTip.classList.remove('show');
    }
  });
  const endDrag = () => {
    dragging = false;
    scrubber.classList.remove('dragging');
  };
  scrubber.addEventListener('pointerup', endDrag);
  scrubber.addEventListener('pointercancel', endDrag);
  scrubber.addEventListener('pointerleave', () => hoverTip.classList.remove('show'));
  scrubber.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      seekTo((v.currentTime || 0) + 5, !v.paused);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seekTo((v.currentTime || 0) - 5, !v.paused);
    } else if (e.key === ' ') {
      e.preventDefault();
      playBtn.click();
    }
  });

  nodeBtns.forEach((b) => {
    b.onclick = (e) => {
      e.stopPropagation();
      seekTo(+b.dataset.seek, true);
    };
  });

  playBtn.onclick = (e) => {
    e.stopPropagation();
    if (v.paused) {
      v._userPaused = false;
      v._wantPlay = true;
      if (!v.getAttribute('src')) requestPlay(v, true);
      else v.play().catch(() => {});
    } else {
      v._userPaused = true;
      v._wantPlay = false;
      v.pause();
    }
    syncPlayState();
  };

  muteBtn.onclick = (e) => {
    e.stopPropagation();
    userTouchedMute = true;
    v.muted = !v.muted;
    if (!v.muted) {
      v.volume = 1.0;
      if (v.paused) {
        v._userPaused = false;
        v._wantPlay = true;
        if (!v.getAttribute('src')) requestPlay(v, true);
        else v.play().catch(() => {});
      }
    }
    syncPlayState();
  };

  async function toggleFullscreen() {
    const inFs = document.fullscreenElement === playerContainer || document.webkitFullscreenElement === playerContainer;
    if (inFs) {
      try {
        await (document.exitFullscreen?.() || document.webkitExitFullscreen?.());
      } catch {}
      syncPlayState();
      return;
    }
    if (hasAudio && !userTouchedMute && v.muted) {
      v.muted = false;
      v.volume = 1.0;
      if (v.paused) {
        v._userPaused = false;
        v._wantPlay = true;
        v.play().catch(() => {});
      }
      syncPlayState();
    }
    try {
      if (playerContainer.requestFullscreen) {
        await playerContainer.requestFullscreen();
        syncPlayState();
        return;
      }
      if (playerContainer.webkitRequestFullscreen) {
        playerContainer.webkitRequestFullscreen();
        syncPlayState();
        return;
      }
    } catch {}
    if (onFullscreenFallback) onFullscreenFallback({ unmuted: !v.muted, userTouchedMute });
  }

  fsBtn.onclick = (e) => {
    e.stopPropagation();
    toggleFullscreen();
  };

  for (const ev of ['progress', 'loadedmetadata', 'loadeddata', 'canplay', 'canplaythrough'])
    v.addEventListener(ev, syncBuffered);
  for (const ev of ['timeupdate', 'seeked', 'loadedmetadata']) v.addEventListener(ev, syncTime);
  for (const ev of ['play', 'pause', 'volumechange']) v.addEventListener(ev, syncPlayState);
  document.addEventListener('fullscreenchange', syncPlayState);

  syncTime();
  syncPlayState();
  return {
    seekTo,
    toggleFullscreen,
    syncTime,
    syncBuffered,
    markMuteTouched: () => {
      userTouchedMute = true;
      syncPlayState();
    },
  };
}

/* ── Data Access Helpers from window.SITE_DATA (metrics.json) ── */
const mainRows = () => D.table1_main.rows;
const heroRow = () => D.table1_main.rows[D.table1_main.hero_row_index];
const rowName = (r) => (zh ? r.name_zh : r.name_en);

function actionButtonsHTML(includeBibtex = true) {
  const links = D.meta.links;
  const paperUrl = (links.paper || links.arxiv || '').trim();
  const arxivUrl = (links.arxiv || '').trim();
  const codeUrl = (links.code || '').trim();
  const ckptUrl = (links.checkpoints || '').trim();
  const paperPill = paperUrl
    ? `<a class="action-pill action-primary" href="${paperUrl}" target="_blank" rel="noopener noreferrer">${paperIcon}<span>${t(links.paper_label_en, links.paper_label_zh)} ↗</span></a>`
    : '';
  const arxivPill = arxivUrl
    ? `<a class="action-pill" href="${arxivUrl}" target="_blank" rel="noopener noreferrer">${arxivIcon}<span>${t(links.arxiv_label_en || 'arXiv', links.arxiv_label_zh || 'arXiv 论文')} ↗</span></a>`
    : '';
  const codePill = codeUrl
    ? `<a class="action-pill" href="${codeUrl}" target="_blank" rel="noopener noreferrer">${githubIcon}<span>${t(links.code_label_en, links.code_label_zh)} ↗</span></a>`
    : `<span class="action-pill action-muted" aria-disabled="true" title="${t('Code will be released soon.', '代码将在不久后发布。')}">${githubIcon}<span>${t(links.code_label_en, links.code_label_zh)}</span></span>`;
  const ckptPill = ckptUrl
    ? `<a class="action-pill" href="${ckptUrl}" target="_blank" rel="noopener noreferrer">${ckptIcon}<span>${t(links.checkpoints_label_en, links.checkpoints_label_zh)} ↗</span></a>`
    : '';
  const bibPill = includeBibtex
    ? `<a class="action-pill" href="#cite">${citeIcon}<span>BibTeX</span></a>`
    : '';
  return paperPill + arxivPill + codePill + ckptPill + bibPill;
}

/* ── Section 00: Overview / Hero (Official Title + 20 Authors + 10 Affiliations + Actions + Seamless Film + KPI Strip) ── */
function hero() {
  const hr = heroRow();
  const fn = D.author_footnote;
  const authorsHtml = D.authors
    .map(
      (a, idx) =>
        `<span class="author-item">${a.name}<sup class="author-sup">${a.sup}</sup>${idx < D.authors.length - 1 ? '<span class="author-sep">,</span>' : ''}</span>`,
    )
    .join('');
  const affilsHtml = D.affiliations
    .map((af) => `<span class="affil-item"><sup>${af.id}</sup>${af.name}</span>`)
    .join('');

  return section(
    0,
    `<div class="hero-head">
<h1>Flash<span>Mimic</span></h1>
<p class="hero-paper-title">${t(D.meta.subtitle_en, D.meta.subtitle_zh)}</p>
<div class="author-list" aria-label="${t('Authors', '作者列表')}">${authorsHtml}</div>
<div class="affil-list" aria-label="${t('Affiliations', '所属机构')}">${affilsHtml}</div>
<p class="author-note"><span>${fn.core}</span><span>${fn.advising}</span><span>${fn.corresponding_prefix}<a href="mailto:${fn.corresponding_email}">${fn.corresponding_email}</a>${fn.corresponding_suffix}</span></p>
<div class="hero-actions" role="group" aria-label="${t('Project links', '项目链接')}">${actionButtonsHTML(true)}</div>
</div>
<div class="hero-player" id="hero-player">
  <div class="screen hero-video-hit" role="button" tabindex="0" aria-label="${t('Click to view flagship film fullscreen', '点击全屏观看旗舰短片')}">
    <video id="feature" autoplay muted playsinline loop preload="auto" aria-label="${t('FlashMimic flagship showcase film', 'FlashMimic 旗舰研究短片')}" poster="${MEDIA_CONFIG.filmPoster}" data-base="${MEDIA_CONFIG.filmBase}" data-priority="100"></video>
    <span class="hero-fs-hint" aria-hidden="true">${fsIcon}${t('Fullscreen', '全屏')}</span>
  </div>
  ${scrubberHTML(filmChapters, MEDIA_CONFIG.filmDuration, MEDIA_CONFIG.filmHasAudio)}
</div>
<div class="stats">${[
      [`1 × ${hr.gpu} · Model-free|单张 ${hr.gpu} · 无模型`, hr.hours, 'h', 'Single-GPU wall time|端到端训练时长'],
      [
        `${D.table1_main.corpus_short_en} · ${hr.uni}% fall-free|${D.table1_main.corpus_short_zh} · ${hr.uni}% 无摔倒`,
        hr.strict,
        '%',
        'Strict tracking coverage|严格跟踪完成率',
      ],
      ['14-body pelvis frame|骨盆系 14 刚体', hr.local, 'mm', 'Local joint error (L-MPJPE)|局部关节误差 (L-MPJPE)'],
      [`Lowest at ${hr.hours} h budget|${hr.hours} h 等预算最低`, hr.drift, 'mm', 'Mean global root drift|平均全局根漂移'],
    ]
      .map(
        ([k, v, u, l]) =>
          `<div><span class="kpi-kicker">${tr(k)}</span><b>${v}<em>${u}</em></b><span class="kpi-label">${tr(l)}</span></div>`,
      )
      .join('')}</div>
<p class="hero-lead">${t(D.meta.lead_en, D.meta.lead_zh)}</p>
${D.meta.abstract_en ? `<div class="hero-abstract" aria-label="${t('Abstract', '摘要')}"><span class="abs-label">${t('Abstract', '摘要')}</span><p>${t(D.meta.abstract_en, D.meta.abstract_zh)}</p></div>` : ''}`,
  );
}

/* ── Section 05: Real-World Unitree G1 Deployment (Unified 8-Clip 1× Finale) ── */
const realCategories = [
  'All · 8|全部 · 8',
  'Locomotion & Flip · 3|步态与翻转 · 3',
  'Dance · 3|舞蹈 · 3',
  'Sports · 2|运动与击打 · 2',
];
const realClips = [
  ['backflip', 'Backflip|原地后空翻', '5.07 s', '1× Real-Time|1× 原速', 'badge-full', [1]],
  ['hip_hop_boxstep', 'Hip-Hop Boxstep|街舞方步', '8.65 s', '1× Real-Time|1× 原速', 'badge-full', [2]],
  ['sports_swing', 'Sports Swing|挥杆动作', '12.47 s', '1× Real-Time|1× 原速', 'badge-full', [3]],
  ['whole_body_dance', 'Whole-Body Dance|全身舞蹈', '11.25 s', '1× Real-Time|1× 原速', 'badge-full', [2]],
  ['boxing_combo', 'Boxing Combo|拳击连招', '9.05 s', '1× Real-Time|1× 原速', 'badge-full', [3]],
  ['walk_turn', 'Walk & Turn|步行转弯', '9.50 s', '1× Real-Time|1× 原速', 'badge-full', [1]],
  ['athletic_sidestep', 'Athletic Sidestep|侧向横移', '6.10 s', '1× Real-Time|1× 原速', 'badge-full', [1]],
  ['vogue_pose', 'Vogue Pose|造型舞步', '7.00 s', '1× Real-Time|1× 原速', 'badge-full', [2]],
];

function realWorld() {
  const metrics = D.real_world.metrics;
  return section(
    5,
    lead(
      5,
      'Real-world Unitree G1 deployment|Unitree G1 真机部署',
      'Direct simulation-to-real deployment at 50 Hz using only onboard proprioception and IMU—no motion capture or hardware fine-tuning.|50 Hz 板载本体感知与 IMU 直接真机部署于 29 自由度 Unitree G1，无需动捕或实机微调。',
    ) +
      `<div id="real-gallery" class="real-gallery">
<div class="spread">${options('Real-world filter|真机动作筛选', realCategories)}${nav()}</div>
<div class="rail real-rail" tabindex="0" role="region" aria-label="${t('Horizontal real-world motion gallery', '真机动作横向画廊')}"></div>
<div class="counter"><span></span><div><i></i></div><span></span></div>
</div>
<div class="real-metrics">${metrics
        .map(
          ([k, v, u, l, d]) =>
            `<article><span class="rm-kicker">${tr(k)}</span><b>${v}${u ? `<em${u === '°' ? ' class="deg"' : ''}>${u}</em>` : ''}</b><strong>${tr(l)}</strong><small>${tr(d)}</small></article>`,
        )
        .join('')}</div>
${note('All eight clips are 1× real-time 1080p 60 fps recordings (idle waits trimmed; mild peripheral blur; slack overhead tether intact). Quantitative strip recomputes 40 archived flat-ground trials across 10 motions (0 falls reported on site).|全部 8 支视频为 1× 原速 1080p 60 fps 真机实拍（仅裁去首尾静候，背景轻度虚化，动作连贯性与松弛保护绳原样保留）；下方指标为 40 条归档平地遥测离线复算（跨 10 类动作，现场零摔倒）。')}`,
  );
}

/* ── Section 03: Curated 18-Clip 100% 1× Real-Time Simulation Gallery (8 Diverse Terrains) ── */
const categories = [
  'All · 18|全部 · 18',
  'Agility · 4|敏捷技巧 · 4',
  'Recovery · 3|平衡恢复 · 3',
  'Terrain · 8|地形 · 8',
  'EngineAI T800 · 3',
];
const shots = [
  ['backflip', 1, 'Backflip|原地后空翻'],
  ['turning_kick', 1, 'Turning kick|转身踢击'],
  ['ball_impact', 2, '7.5 kg ball impact|7.5 kg 刚体球撞击'],
  ['stairs', 3, 'Stair ascent|攀登楼梯'],
  ['stair_down', 3, 'Stair descent|陡梯下行'],
  ['plat_drop', 3, 'Platform drop|高台跃落'],
  ['slope', 3, 'Undulating ramp|起伏斜坡'],
  ['gaps', 3, 'Gap crossing|跨越间隙'],
  ['curbs', 3, 'Raised curbs|路缘登跨'],
  ['terrace', 3, 'Stepped terrace|错落台阶'],
  ['stones', 3, 'Stepping stones|连续跨步'],
  ['floor_recovery', 2, 'Floor recovery|低姿起身'],
  ['kneeling_rise', 2, 'Kneeling rise|跪姿起身'],
  ['combat_footwork', 1, 'Combat footwork|格斗步法'],
  ['quick_steps', 1, 'Quick steps|快速换步'],
  ['t800_running', 4, 'Running stride|跑步腾空'],
  ['t800_shuffle', 4, 'Hip-hop shuffle|街舞步法'],
  ['t800_turn', 4, 'Dance turn|舞蹈转身'],
];

const options = (name, labels, index = 0) =>
  `<div class="options" role="group" aria-label="${tr(name)}">${labels.map((s, i) => `<button type="button" aria-pressed="${index === i}">${tr(s)}</button>`).join('')}</div>`;
const nav = () =>
  `<div class="nav">${icon(t('Previous', '上一项'), arrow, 'back')}${icon(t('Next', '下一项'), arrow, 'next')}</div>`;

function gallery() {
  return section(
    3,
    lead(
      3,
      'Simulation motion gallery|仿真动作画廊',
      'Eighteen uncut 1× real-time 60 fps closed-loop rollouts spanning acrobatics, impact recovery, eight analytical terrains, and EngineAI T800.|18 支无剪辑 1× 原速 60 fps 闭环短片，覆盖腾空翻转、撞击恢复、八类解析地形与 EngineAI T800 独立复训。',
    ) +
      `<div class="spread">${options('Motion group|动作分组', categories)}${nav()}</div><div class="rail" tabindex="0" role="region" aria-label="${t('Horizontal motion gallery', '横向动作画廊')}"></div>
<div class="counter"><span></span><div><i></i></div><span></span></div>`,
  );
}

function bindOptions(host, fn) {
  const controls = all('.options button', host);
  controls.forEach(
    (b, i) =>
      (b.onclick = () => {
        controls.forEach((k) => k.setAttribute('aria-pressed', k === b));
        fn(i);
      }),
  );
}

/* ── Smart Multi-Codec Video Scheduler (Desktop <=2, Mobile <=1, 2D Visibility & Off-Screen Abort) ── */
const dialog = $('dialog');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let watcher;
const managedVideos = new Set();
const hydrating = new Set();
const pendingHydrate = new Set();
let maxConcurrentObserved = 0;
let totalAborts = 0;
const maxConcurrentLoads = () => (window.innerWidth <= 768 ? 1 : 2);

function isElementVisible2D(el) {
  const r = el.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  const vh = window.innerHeight || 900;
  const vOverlap = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
  if (vOverlap < Math.min(r.height * 0.08, 24)) return false;
  const rail = el.closest('.rail');
  if (rail) {
    const rr = rail.getBoundingClientRect();
    const hOverlap = Math.max(0, Math.min(r.right, rr.right) - Math.max(r.left, rr.left));
    if (hOverlap < r.width * 0.35) return false;
  }
  return true;
}

function finishHydrating(v) {
  if (hydrating.delete(v)) {
    clearTimeout(v._loadTimer);
    v._loadTimer = null;
    pumpQueue();
  }
}

function bindCodecFallback(v) {
  if (v._fallbackBound) return;
  v._fallbackBound = true;
  v.addEventListener('error', () => {
    if (!v.dataset.base || v._fallbackTried) return;
    const cur = v.getAttribute('src') || '';
    if (!cur || cur.endsWith('.av1.mp4') || cur.endsWith('.hevc.mp4')) {
      v._fallbackTried = true;
      finishHydrating(v);
      v.src = v.dataset.base + '.mp4';
      if (v._wantPlay && !dialog.open && !document.hidden) v.play().catch(() => {});
    }
  });
}

function releaseIfUnfinished(v) {
  v._wantPlay = false;
  pendingHydrate.delete(v);
  clearTimeout(v._staggerTimer);
  if (!v.paused) {
    v._progPause = true;
    v.pause();
  }
  const hasSrc = !!v.getAttribute('src');
  if (hasSrc && !v.dataset.keepSrc && (v.readyState < 4 || v.networkState === 2)) {
    v.removeAttribute('src');
    v.load();
    v._abortedCount = (v._abortedCount || 0) + 1;
    totalAborts++;
    finishHydrating(v);
  }
}

function startHydrating(v, targetSrc) {
  bindCodecFallback(v);
  pendingHydrate.delete(v);
  v._hydrateStartedAt = performance.now();
  hydrating.add(v);
  if (hydrating.size > maxConcurrentObserved) maxConcurrentObserved = hydrating.size;
  const done = () => {
    v.removeEventListener('loadeddata', done);
    v.removeEventListener('canplay', done);
    finishHydrating(v);
    if (v._wantPlay && v.paused && !dialog.open && !document.hidden) v.play().catch(() => {});
  };
  v.addEventListener('loadeddata', done);
  v.addEventListener('canplay', done);
  clearTimeout(v._loadTimer);
  v._loadTimer = setTimeout(() => {
    finishHydrating(v);
    if (v._wantPlay && v.paused && !dialog.open && !document.hidden) v.play().catch(() => {});
  }, 1800);
  v.src = targetSrc;
  if (v._wantPlay && !dialog.open && !document.hidden) v.play().catch(() => {});
}

function pumpQueue() {
  if (dialog.open || document.hidden) return;
  const limit = maxConcurrentLoads();
  if (hydrating.size >= limit) return;
  const vhCenter = (window.innerHeight || 900) / 2;
  const candidates = [...pendingHydrate]
    .filter((v) => {
      if (!v.isConnected || !v._wantPlay) {
        pendingHydrate.delete(v);
        return false;
      }
      return !v.getAttribute('src');
    })
    .sort((a, b) => {
      const pa = +(a.dataset.priority || 0);
      const pb = +(b.dataset.priority || 0);
      if (pa !== pb) return pb - pa;
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      return (
        Math.abs((ra.top + ra.bottom) / 2 - vhCenter) - Math.abs((rb.top + rb.bottom) / 2 - vhCenter)
      );
    });
  for (const v of candidates) {
    if (hydrating.size >= limit) break;
    const targetSrc = resolveVideoSrc(v, !!v._fallbackTried);
    if (targetSrc) startHydrating(v, targetSrc);
  }
}

function requestPlay(v, immediate = false) {
  v._wantPlay = true;
  const targetSrc = resolveVideoSrc(v, !!v._fallbackTried);
  if (!targetSrc) return;
  if (v.getAttribute('src') === targetSrc) {
    if (v.paused && !dialog.open && !document.hidden) {
      v.play().catch(() => {
        setTimeout(() => {
          if (v._wantPlay && v.paused && !dialog.open && !document.hidden) v.play().catch(() => {});
        }, 120);
      });
    }
    return;
  }
  if (immediate) {
    startHydrating(v, targetSrc);
  } else {
    pendingHydrate.add(v);
    pumpQueue();
  }
}

function refreshRailVisibility(rail) {
  all('.auto', rail).forEach((box) => {
    const visible = isElementVisible2D(box);
    if (box.onScreen !== visible) {
      box.onScreen = visible;
      box.sync?.();
    }
  });
}

window.__fmScheduler = {
  detectBestCodec,
  preferredCodec,
  codecSuffix,
  resolveVideoSrc,
  stats: () => ({
    preferredCodec,
    maxConcurrentLimit: maxConcurrentLoads(),
    maxConcurrentObserved,
    hydratingNow: hydrating.size,
    pendingNow: pendingHydrate.size,
    totalAborts,
  }),
};

function syncControlledVideo(v) {
  const host = v.closest('details');
  const open = !host || host.open;
  const run = open && v._onScreen && !v._userPaused && !dialog.open && !document.hidden;
  if (run) {
    requestPlay(v);
  } else if (!open) {
    delete v.dataset.keepSrc;
    releaseIfUnfinished(v);
  } else if (!v._onScreen && !v.dataset.keepSrc) {
    releaseIfUnfinished(v);
  } else {
    v._wantPlay = false;
    pendingHydrate.delete(v);
    if (!v.paused) {
      v._progPause = true;
      v.pause();
    }
  }
}

function attachControlledVideo(v) {
  v.autoplay = true;
  v.muted = true;
  v.loop = true;
  v.playsInline = true;
  v._userPaused = reduce;
  v._progPause = false;
  v._onScreen = false;
  bindCodecFallback(v);
  v._sync = () => syncControlledVideo(v);
  v.addEventListener('pause', () => {
    if (v._progPause) {
      v._progPause = false;
      return;
    }
    const host = v.closest('details');
    if ((!host || host.open) && v._onScreen && !dialog.open && !document.hidden) v._userPaused = true;
  });
  v.addEventListener('play', () => {
    v._userPaused = false;
  });
  v.addEventListener('loadedmetadata', () => {
    if (v._pendingSeek != null) {
      v.currentTime = v._pendingSeek;
      v._pendingSeek = null;
    }
  });
  v.addEventListener('loadeddata', () => {
    if (v._wantPlay && !v._userPaused && !dialog.open && !document.hidden && v.paused)
      v.play().catch(() => {});
  });
  managedVideos.add(v);
  watcher.observe(v);
  const host = v.closest('details');
  if (!host || host.open) {
    v._onScreen = isElementVisible2D(v);
    v._sync();
  }
}

function autoplay(box) {
  const v = $('video', box),
    toggle = $('.toggle', box);
  v.autoplay = true;
  v.muted = true;
  v.loop = true;
  v.playsInline = true;
  bindCodecFallback(v);
  box.hold = reduce;
  v.addEventListener('canplay', () => {
    if (v._wantPlay && v.paused && !box.hold && !box.hover && !dialog.open && !document.hidden)
      v.play().catch(() => {});
  });
  function sync() {
    const visible = box.onScreen && isElementVisible2D(box);
    const run = visible && !box.hold && !box.hover && !dialog.open && !document.hidden;
    if (run) {
      requestPlay(v);
    } else if (!visible) {
      releaseIfUnfinished(v);
    } else {
      v._wantPlay = false;
      pendingHydrate.delete(v);
      v.pause();
    }
    if (toggle) {
      toggle.innerHTML = box.hold ? play : pause;
      toggle.setAttribute('aria-label', box.hold ? t('Play', '播放') : t('Pause', '暂停'));
    }
  }
  box.sync = sync;
  if (toggle) {
    toggle.onclick = () => {
      box.hold = !box.hold;
      box.hover = false;
      sync();
    };
  }
  if (box.classList.contains('card')) {
    box.onmouseenter = () => {
      if (matchMedia('(hover:hover)').matches) {
        box.hover = true;
        sync();
      }
    };
    box.onmouseleave = () => {
      box.hover = false;
      sync();
    };
  }
  box.onScreen = isElementVisible2D(box);
  sync();
  watcher.observe(box);
}

/* ── Seamless Lightbox (Zero Native Black Controls, Custom Minimalist Scrubber) ── */
let lightboxOnClose = null;
function openLightbox({
  heading,
  sub = '',
  base,
  poster,
  wide = false,
  chapters = [],
  startTime = 0,
  durationLabel = '0:04',
  hasAudio = false,
  startUnmuted = false,
  onClose = null,
}) {
  dialog.classList.toggle('wide', wide);
  $('#light').classList.toggle('wide', wide);
  $('#light').classList.toggle('studio-lb', !wide);
  $('#light').innerHTML = `<div class="spread"><div><h3>${heading}</h3>${sub ? `<small>${sub}</small>` : ''}</div>${icon(t('Close', '关闭'), '×', 'lb-close')}</div>
  <video autoplay muted playsinline loop aria-label="${heading}" poster="${poster}" data-base="${base}" src="${base}${codecSuffix()}"></video>
  ${scrubberHTML(chapters, durationLabel, hasAudio)}`;
  const mv = $('#light video');
  mv._wantPlay = true;
  if (startUnmuted) {
    mv.muted = false;
    mv.volume = 1.0;
  }
  if (startTime > 0) mv._pendingSeek = startTime;
  mv.addEventListener('loadedmetadata', () => {
    if (mv._pendingSeek != null) {
      mv.currentTime = mv._pendingSeek;
      mv._pendingSeek = null;
    }
  });
  bindCodecFallback(mv);
  const ctl = bindCustomPlayer(mv, $('#light .fm-controls-wrap'), {
    chapters,
    playerContainer: $('#light'),
    fallbackDuration: chapters.length ? MEDIA_CONFIG.filmDurationSec : 5,
    hasAudio,
  });
  mv.onclick = () => ctl.toggleFullscreen();
  lightboxOnClose = onClose ? () => onClose({ muted: mv.muted, currentTime: mv.currentTime }) : null;
  $('#light .lb-close').onclick = () => dialog.close();
  dialog.showModal();
  syncVideos();
}

function openShot(shot) {
  const [id, k, title] = shot;
  const base = `${MEDIA_CONFIG.studioBaseDir}/${id}`;
  openLightbox({
    heading: `${tr(title)} · 1×`,
    sub: `${k === 4 ? 'EngineAI T800' : 'Unitree G1'} · 60 fps`,
    base,
    poster: `${base}.webp`,
    wide: false,
  });
}

function openRealShot(id, title, badge, meta) {
  const base = `${MEDIA_CONFIG.realBaseDir}/${id}`;
  openLightbox({
    heading: tr(title),
    sub: `${tr(badge)} · ${meta}`,
    base,
    poster: `${base}.webp`,
    wide: true,
  });
}

function syncVideos() {
  all('.auto').forEach((e) => e.sync?.());
  managedVideos.forEach((v) => v._sync?.());
}

dialog.onclose = () => {
  const cb = lightboxOnClose;
  lightboxOnClose = null;
  if (cb) cb();
  dialog.classList.remove('wide');
  $('#light').classList.remove('wide', 'studio-lb');
  $('#light').replaceChildren();
  syncVideos();
};
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};
document.onvisibilitychange = syncVideos;

function setupRealGallery() {
  const host = $('#real-gallery'),
    rail = $('.rail', host),
    counts = all('.counter span', host);
  const step = () => {
    const c = $('.card', rail);
    return c ? c.offsetWidth + parseFloat(getComputedStyle(rail).gap || 0) : 320;
  };
  const move = (dir) => rail.scrollBy({ left: dir * step(), behavior: reduce ? 'instant' : 'smooth' });
  function update() {
    const max = rail.scrollWidth - rail.clientWidth;
    const s = Math.max(1, step());
    counts[0].textContent = num(Math.min(rail.children.length, Math.round(rail.scrollLeft / s) + 1));
    counts[1].textContent = num(rail.children.length);
    $('.counter i', host).style.width =
      (100 * (rail.scrollLeft + rail.clientWidth)) / Math.max(1, rail.scrollWidth) + '%';
    $('.back', host).disabled = rail.scrollLeft < 2;
    $('.next', host).disabled = rail.scrollLeft >= max - 2;
  }
  function show(g) {
    all('.card', rail).forEach((b) => {
      watcher.unobserve(b);
      releaseIfUnfinished($('video', b));
    });
    const visible = realClips.filter((x) => !g || x[5].includes(g));
    rail.innerHTML = visible
      .map(
        ([id, title, dur]) => `<article class="card auto real-auto real-card">
<div class="real-frame"><button type="button" class="preview real-preview" aria-label="${t('Enlarge', '放大播放')} · ${tr(title)}">${realVideo(id, title)}<i class="zoom-tag" aria-hidden="true">↗</i></button></div>
<div class="spread real-foot"><div><small>Unitree G1　/　${dur} · 60 fps</small><h3>${tr(title)}</h3></div>${icon(t('Pause', '暂停'), pause, 'toggle')}</div></article>`,
      )
      .join('');
    all('.card', rail).forEach((box, i) => {
      const [id, title, dur, badge] = visible[i];
      autoplay(box);
      $('.preview', box).onclick = () => openRealShot(id, title, badge, `${dur} · 1080p 60 fps`);
    });
    rail.scrollLeft = 0;
    update();
    refreshRailVisibility(rail);
  }
  bindOptions(host, show);
  show(0);
  $('.back', host).onclick = () => move(-1);
  $('.next', host).onclick = () => move(1);
  rail.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      move(e.key === 'ArrowRight' ? 1 : -1);
    }
  };
  rail.onscroll = () => {
    update();
    refreshRailVisibility(rail);
  };
}

function setupGallery() {
  const host = $('#gallery'),
    rail = $('.rail', host),
    counts = all('.counter span', host);
  const step = () => $('.card', rail).offsetWidth + parseFloat(getComputedStyle(rail).gap);
  const move = (dir) => rail.scrollBy({ left: dir * step(), behavior: reduce ? 'instant' : 'smooth' });
  function update() {
    const max = rail.scrollWidth - rail.clientWidth;
    counts[0].textContent = num(Math.round(rail.scrollLeft / step()) + 1);
    counts[1].textContent = num(rail.children.length);
    $('.counter i', host).style.width = (100 * (rail.scrollLeft + rail.clientWidth)) / rail.scrollWidth + '%';
    $('.back', host).disabled = rail.scrollLeft < 2;
    $('.next', host).disabled = rail.scrollLeft >= max - 2;
  }
  function show(g) {
    all('.card', rail).forEach((b) => {
      watcher.unobserve(b);
      releaseIfUnfinished($('video', b));
    });
    const visible = shots.filter((x) => !g || x[1] === g);
    rail.innerHTML = visible
      .map(
        ([id, k, title]) => `<article class="card auto">
<button type="button" class="preview" aria-label="${t('Enlarge', '放大播放')} · ${tr(title)}">${video(id, title)}<i class="zoom-tag" aria-hidden="true">↗</i></button>
<div class="spread"><div><small>${k === 4 ? 'EngineAI T800' : 'Unitree G1'}　/　1×</small><h3>${tr(title)}</h3></div>${icon(t('Pause', '暂停'), pause, 'toggle')}</div></article>`,
      )
      .join('');
    all('.card', rail).forEach((box, i) => {
      autoplay(box);
      $('.preview', box).onclick = () => openShot(visible[i]);
    });
    rail.scrollLeft = 0;
    update();
    refreshRailVisibility(rail);
  }
  bindOptions(host, show);
  show(0);
  $('.back', host).onclick = () => move(-1);
  $('.next', host).onclick = () => move(1);
  rail.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      move(e.key === 'ArrowRight' ? 1 : -1);
    }
  };
  rail.onscroll = () => {
    update();
    refreshRailVisibility(rail);
  };
}

/* ── Section 02: Monograph Dual-Panel SVG Architecture & Concise Pillars ── */
function archDiagram() {
  const dualDesktop = `<svg class="arch-svg arch-desktop" viewBox="0 0 920 226" role="img" aria-label="${t('Single-process dual-stream GPU execution architecture', '单进程双流 GPU 驻留训练引擎架构')}">
  <defs>
    <pattern id="dg-dual" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.85" fill="#121315" opacity="0.1"/></pattern>
    <filter id="sh-dual" x="-8%" y="-12%" width="116%" height="132%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#121315" flood-opacity="0.08"/></filter>
    <marker id="ar-graphite" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6.2" markerHeight="6.2" orient="auto"><path d="M 0 1 L 7 4 L 0 7 z" fill="#3f444c"/></marker>
    <marker id="ar-obsidian" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6.2" markerHeight="6.2" orient="auto"><path d="M 0 1 L 7 4 L 0 7 z" fill="#181a1d"/></marker>
  </defs>
  <rect x="4" y="4" width="912" height="218" rx="10" fill="url(#dg-dual)"/>
  <rect x="20" y="26" width="194" height="106" rx="10" fill="#ffffff" stroke="#3f444c" stroke-width="1.45" filter="url(#sh-dual)"/>
  <text x="117" y="56" text-anchor="middle" class="svg-h" fill="#121315">${t('Rigid-Body Rollout', '并行刚体物理推演')}</text>
  <text x="117" y="78" text-anchor="middle" class="svg-s" fill="#4e5258">${t('BF16 Infer → Step Graph', 'BF16 推理 → 静态步进图')}</text>
  <rect x="30" y="94" width="174" height="24" rx="12" fill="#e8e9e6"/>
  <text x="117" y="110" text-anchor="middle" class="svg-tag" fill="#181a1d" style="font-size:10.4px">${t('UVA 0.082 GiB · Multi-Robot', 'UVA 0.082 GiB · 多机型适配')}</text>
  <line x1="214" y1="50" x2="546" y2="50" stroke="#3f444c" stroke-width="1.45" marker-end="url(#ar-graphite)"/>
  <rect x="236" y="25" width="290" height="19" rx="9" fill="#fbfbfa"/>
  <text x="381" y="38" text-anchor="middle" class="svg-m" fill="#2b2e33">${t('Transitions (o_prop, s_priv, u_t, r_t)', '转移样本 (本体观测, 特权状态, 动作, 四路奖励)')}</text>
  <rect x="336" y="66" width="118" height="68" rx="6" fill="#e2e3e0" opacity="0.88"/>
  <line x1="336" y1="62" x2="336" y2="138" stroke="#565b63" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="454" y1="62" x2="454" y2="138" stroke="#565b63" stroke-width="1" stroke-dasharray="3 3"/>
  <rect x="234" y="70" width="220" height="26" rx="6" fill="#454a52"/>
  <text x="344" y="87" text-anchor="middle" class="svg-bar" fill="#f7f7f5">${t('Rollout Physics Stream', '主推演物理流 (先推理后步进)')}</text>
  <rect x="336" y="103" width="194" height="26" rx="6" fill="#181a1d"/>
  <text x="433" y="120" text-anchor="middle" class="svg-bar" fill="#f7f7f5">${t('Learner Update Stream', '并发学习器更新流 (片上重叠)')}</text>
  <text x="384" y="151" text-anchor="middle" class="svg-cap" fill="#4e5258">${t('On-chip SM overlap · device CUDA events · zero host sync', '设备端 CUDA 事件同步 · 零权重竞争 · 零主机同步')}</text>
  <rect x="554" y="30" width="156" height="98" rx="10" fill="#ffffff" stroke="#62666d" stroke-width="1.35" filter="url(#sh-dual)"/>
  <text x="632" y="58" text-anchor="middle" class="svg-h" fill="#121315">${t('Unified GPU Replay', 'GPU 驻留经验环')}</text>
  <text x="632" y="80" text-anchor="middle" class="svg-s" fill="#4e5258">${t('Compact FP16 Ring', '预限幅紧凑 FP16')}</text>
  <text x="632" y="101" text-anchor="middle" class="svg-tag" fill="#181a1d">${t('O(B) Static GPU-PER', 'O(B) 静态图优先回放')}</text>
  <line x1="710" y1="79" x2="736" y2="79" stroke="#3f444c" stroke-width="1.45" marker-end="url(#ar-graphite)"/>
  <rect x="744" y="30" width="152" height="98" rx="10" fill="#eeeeec" stroke="#181a1d" stroke-width="1.6" filter="url(#sh-dual)"/>
  <text x="820" y="58" text-anchor="middle" class="svg-h" fill="#121315">${t('Static Learner', '静态图学习器')}</text>
  <text x="820" y="80" text-anchor="middle" class="svg-s" fill="#4e5258">${t('Twin Critic + Actor', '双 Critic 与策略更新')}</text>
  <text x="820" y="101" text-anchor="middle" class="svg-tag" fill="#181a1d">${t('In-Place Mirroring', '就地左右对称镜像')}</text>
  <path d="M 820 128 V 190 Q 820 198 812 198 H 126 Q 118 198 118 190 V 140" fill="none" stroke="#181a1d" stroke-width="1.65" marker-end="url(#ar-obsidian)"/>
  <rect x="288" y="185" width="364" height="24" rx="12" fill="#fbfbfa" stroke="#cfd1cd" stroke-width="0.9"/>
  <text x="470" y="201" text-anchor="middle" class="svg-tag" fill="#181a1d">${t('Updated policy snapshot θ (published post-update)', '更新完成后发布最新策略快照 θ')}</text>
</svg>`;

  const dualMobile = `<svg class="arch-svg arch-mobile" viewBox="0 0 420 322" role="img" aria-label="${t('Single-process dual-stream GPU execution architecture', '单进程双流 GPU 驻留训练引擎架构')}">
  <defs>
    <pattern id="dgm-dual" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="0.8" fill="#121315" opacity="0.1"/></pattern>
    <marker id="arm-graphite" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 7 4 L 0 7 z" fill="#3f444c"/></marker>
    <marker id="arm-obsidian" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 7 4 L 0 7 z" fill="#181a1d"/></marker>
  </defs>
  <rect x="2" y="2" width="416" height="318" rx="9" fill="url(#dgm-dual)"/>
  <rect x="14" y="12" width="182" height="82" rx="10" fill="#ffffff" stroke="#3f444c" stroke-width="1.4"/>
  <text x="105" y="37" text-anchor="middle" class="svg-h" fill="#121315">${t('Rigid-Body Rollout', '刚体物理推演')}</text>
  <text x="105" y="57" text-anchor="middle" class="svg-s" fill="#4e5258">${t('BF16 Infer → Step Graph', 'BF16 推理 → 静态图')}</text>
  <text x="105" y="77" text-anchor="middle" class="svg-tag" fill="#181a1d">UVA 0.082 GiB</text>
  <line x1="196" y1="53" x2="220" y2="53" stroke="#3f444c" stroke-width="1.4" marker-end="url(#arm-graphite)"/>
  <rect x="228" y="12" width="178" height="82" rx="10" fill="#ffffff" stroke="#62666d" stroke-width="1.3"/>
  <text x="317" y="37" text-anchor="middle" class="svg-h" fill="#121315">${t('GPU Replay Ring', 'GPU 驻留经验环')}</text>
  <text x="317" y="57" text-anchor="middle" class="svg-s" fill="#4e5258">${t('Compact FP16 Ring', '预限幅紧凑 FP16')}</text>
  <text x="317" y="77" text-anchor="middle" class="svg-tag" fill="#181a1d">${t('O(B) Static GPU-PER', 'O(B) 静态图 PER')}</text>
  <line x1="317" y1="94" x2="317" y2="122" stroke="#3f444c" stroke-width="1.4" marker-end="url(#arm-graphite)"/>
  <rect x="136" y="128" width="270" height="72" rx="10" fill="#eeeeec" stroke="#181a1d" stroke-width="1.55"/>
  <text x="271" y="155" text-anchor="middle" class="svg-h" fill="#121315">${t('Static Learner Graph', '静态图学习器更新')}</text>
  <text x="271" y="177" text-anchor="middle" class="svg-s" fill="#4e5258">${t('Twin Critic + Actor · In-Place Mirror', '双 Critic 与策略更新 · 就地对称镜像')}</text>
  <path d="M 136 164 H 64 Q 54 164 54 154 V 102" fill="none" stroke="#181a1d" stroke-width="1.6" marker-end="url(#arm-obsidian)"/>
  <rect x="18" y="126" width="72" height="22" rx="11" fill="#fbfbfa" stroke="#cfd1cd" stroke-width="0.9"/>
  <text x="54" y="141" text-anchor="middle" class="svg-tag" fill="#181a1d">${t('θ sync', '快照 θ')}</text>
  <rect x="14" y="218" width="392" height="90" rx="10" fill="#ecece9" stroke="#cfd1cd" stroke-width="1"/>
  <text x="28" y="239" class="svg-cap" fill="#2b2e33">${t('ON-CHIP DUAL-STREAM OVERLAP (ZERO HOST SYNC)', '片上双流并发重叠（设备事件同步 · 零主机同步）')}</text>
  <rect x="28" y="250" width="232" height="22" rx="5" fill="#454a52"/>
  <text x="144" y="265" text-anchor="middle" class="svg-bar" fill="#f7f7f5">${t('Rollout Physics Stream', '主推演物理流')}</text>
  <rect x="152" y="278" width="240" height="22" rx="5" fill="#181a1d"/>
  <text x="272" y="293" text-anchor="middle" class="svg-bar" fill="#f7f7f5">${t('Learner Update Stream', '并发学习器更新流')}</text>
</svg>`;

  const asymDesktop = `<svg class="arch-svg arch-desktop" viewBox="0 0 920 288" role="img" aria-label="${t('Asymmetric actor-critic, cubic PD decoder, and four-channel Vector-C51 architecture', '非对称 Actor-Critic、三次残差 PD 解码与四通道 Vector-C51 架构')}">
  <defs>
    <filter id="sh-asym" x="-8%" y="-12%" width="116%" height="132%"><feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#121315" flood-opacity="0.075"/></filter>
    <marker id="ab-graphite" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6.2" markerHeight="6.2" orient="auto"><path d="M 0 1 L 7 4 L 0 7 z" fill="#3f444c"/></marker>
    <marker id="ab-clay" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6.2" markerHeight="6.2" orient="auto"><path d="M 0 1 L 7 4 L 0 7 z" fill="#9c4d42"/></marker>
  </defs>
  <rect x="8" y="8" width="454" height="270" rx="11" fill="#f4f4f2" stroke="#d9dbd7" stroke-width="1"/>
  <rect x="478" y="8" width="434" height="270" rx="11" fill="#faf5f4" stroke="#e7d9d6" stroke-width="1"/>
  <text x="24" y="30" class="svg-eyebrow" fill="#2b2e33">${t('DEPLOYED ONBOARD POLICY · 50 Hz · ZERO BN', '部署侧本体策略 · 50 Hz · 零批归一化')}</text>
  <text x="494" y="30" class="svg-eyebrow" fill="#9c4d42">${t('TRAINING-ONLY PRIVILEGED CRITIC · FIXED γ = 0.96', '训练期特权评论器 · 固定短折扣 γ = 0.96')}</text>
  <rect x="22" y="76" width="114" height="84" rx="9" fill="#ffffff" stroke="#62666d" stroke-width="1.25"/>
  <text x="79" y="103" text-anchor="middle" class="svg-h" fill="#121315">${t('Onboard o_prop', '本体输入')}</text>
  <text x="79" y="123" text-anchor="middle" class="svg-s" fill="#4e5258">${t('10-fr history', '10 帧本体历史')}</text>
  <text x="79" y="141" text-anchor="middle" class="svg-s" fill="#4e5258">${t('+ 1.0 s preview', '+ 1.0 s 多尺度前瞻')}</text>
  <line x1="136" y1="118" x2="154" y2="118" stroke="#3f444c" stroke-width="1.45" marker-end="url(#ab-graphite)"/>
  <rect x="162" y="82" width="84" height="72" rx="9" fill="#ffffff" stroke="#3f444c" stroke-width="1.35"/>
  <text x="204" y="113" text-anchor="middle" class="svg-h" fill="#181a1d">Welford</text>
  <text x="204" y="133" text-anchor="middle" class="svg-s" fill="#4e5258">${t('eval-frozen', '评测冻结')}</text>
  <line x1="246" y1="118" x2="264" y2="118" stroke="#3f444c" stroke-width="1.45" marker-end="url(#ab-graphite)"/>
  <rect x="272" y="68" width="176" height="100" rx="10" fill="#e9eae7" stroke="#181a1d" stroke-width="1.65" filter="url(#sh-asym)"/>
  <text x="360" y="94" text-anchor="middle" class="svg-h" fill="#121315">${t('Zero-BN ResRMS', '零 BN ResRMS')}</text>
  <text x="360" y="114" text-anchor="middle" class="svg-s" fill="#2b2e33">${t('Pre-RMSNorm + UnitLinear', '样本独立残差主干')}</text>
  <rect x="288" y="128" width="144" height="24" rx="12" fill="#ffffff" stroke="#b6b9b5" stroke-width="1"/>
  <text x="360" y="144" text-anchor="middle" class="svg-tag" fill="#181a1d">${t('+ 11×11 scan (terrain)', '+ 可选 11×11 地形扫描')}</text>
  <path d="M 360 168 V 200" fill="none" stroke="#3f444c" stroke-width="1.45" marker-end="url(#ab-graphite)"/>
  <text x="374" y="189" class="svg-m" fill="#2b2e33">u_t</text>
  <rect x="92" y="208" width="330" height="54" rx="10" fill="#ffffff" stroke="#3f444c" stroke-width="1.4"/>
  <text x="257" y="231" text-anchor="middle" class="svg-h" fill="#121315">${t('Cubic Residual + VFF → Implicit PD', '三次残差解码 + 速度前馈 → 隐式 PD')}</text>
  <text x="257" y="250" text-anchor="middle" class="svg-s" fill="#4e5258">${t('a_res = c₁u + c₃u³ · fine micro-control & dynamic torque', 'a_res = c₁u + c₃u³ · 兼顾微调分辨率与高动态力矩')}</text>
  <path d="M 92 235 H 52 Q 44 235 44 227 V 167" fill="none" stroke="#3f444c" stroke-width="1.35" stroke-dasharray="3 3" marker-end="url(#ab-graphite)"/>
  <rect x="29" y="191" width="30" height="20" rx="6" fill="#f4f4f2"/>
  <text x="44" y="205" text-anchor="middle" class="svg-m" fill="#2b2e33">τ_t</text>
  <rect x="494" y="74" width="164" height="114" rx="10" fill="#ffffff" stroke="#9c4d42" stroke-width="1.55" filter="url(#sh-asym)"/>
  <text x="576" y="101" text-anchor="middle" class="svg-tag" fill="#9c4d42">${t('Minibatch-BN', '小批量 BN 预条件')}</text>
  <text x="576" y="125" text-anchor="middle" class="svg-h" fill="#121315">${t('Twin Vector-C51', '特权双 Vector-C51')}</text>
  <text x="576" y="147" text-anchor="middle" class="svg-s" fill="#4e5258">${t('N = 201 atoms · n = 3 step', '201 原子 · 3 步贝尔曼')}</text>
  <text x="576" y="168" text-anchor="middle" class="svg-s" fill="#4e5258">${t('s_priv + 4-frame CSH', '无噪状态 + 4 帧接触史')}</text>
  <path d="M 576 74 C 546 40, 424 40, 386 64" fill="none" stroke="#9c4d42" stroke-width="1.55" stroke-dasharray="4 3" marker-end="url(#ab-clay)"/>
  <rect x="424" y="38" width="132" height="21" rx="10.5" fill="#fbfbfa" stroke="#e4cdc9" stroke-width="0.9"/>
  <text x="490" y="52" text-anchor="middle" class="svg-tag" fill="#9c4d42">${t('Twin Min Q + CAPS', '策略梯度 −∇L_π')}</text>
  <line x1="658" y1="131" x2="678" y2="131" stroke="#9c4d42" stroke-width="1.45" marker-end="url(#ab-clay)"/>
  <rect x="684" y="46" width="218" height="196" rx="10" fill="#ffffff" stroke="#dad5d0" stroke-width="1.25"/>
  <text x="793" y="68" text-anchor="middle" class="svg-tag" fill="#121315" style="font-size:10.3px">${t('4-Ch. Routing · w = [0,1,0,0]', '四通道分解与定向熵路由')}</text>
  <rect x="698" y="80" width="190" height="32" rx="6" fill="#f6f6f4" stroke="#dbdcd8" stroke-width="1"/>
  <text x="793" y="100" text-anchor="middle" class="svg-s" fill="#121315">${t('Ch. 0 · Root pose & vel', '通道 0 · 根位姿与速度')}</text>
  <rect x="698" y="118" width="190" height="34" rx="6" fill="#e7e8e5" stroke="#181a1d" stroke-width="1.3"/>
  <text x="793" y="139" text-anchor="middle" class="svg-tag" fill="#121315">${t('Ch. 1 · Body/EE + αH(π)', '通道 1 · 躯干/末端 + 软熵')}</text>
  <rect x="698" y="158" width="190" height="32" rx="6" fill="#f6f6f4" stroke="#dbdcd8" stroke-width="1"/>
  <text x="793" y="178" text-anchor="middle" class="svg-s" fill="#121315">${t('Ch. 2 · Swing foot & clear', '通道 2 · 摆动足与净空')}</text>
  <rect x="698" y="196" width="190" height="32" rx="6" fill="#f6f6f4" stroke="#dbdcd8" stroke-width="1"/>
  <text x="793" y="216" text-anchor="middle" class="svg-s" fill="#121315">${t('Ch. 3 · Smooth / Late Δ²a', '通道 3 · 平滑与晚窗 Δ²a')}</text>
  <text x="695" y="264" text-anchor="middle" class="svg-cap" fill="#4e5258">${t('Sum Σ Q⁽ᵏ⁾ across channels at γ = 0.96 (0.50 s)', '四通道期望求和 · 固定有效视野 0.50 s')}</text>
</svg>`;

  const asymMobile = `<svg class="arch-svg arch-mobile" viewBox="0 0 420 478" role="img" aria-label="${t('Asymmetric actor-critic, cubic PD decoder, and four-channel Vector-C51 architecture', '非对称 Actor-Critic、三次残差 PD 解码与四通道 Vector-C51 架构')}">
  <defs>
    <marker id="abm-graphite" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 7 4 L 0 7 z" fill="#3f444c"/></marker>
    <marker id="abm-clay" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 7 4 L 0 7 z" fill="#9c4d42"/></marker>
  </defs>
  <rect x="4" y="4" width="412" height="190" rx="10" fill="#f4f4f2" stroke="#d9dbd7" stroke-width="1"/>
  <rect x="4" y="206" width="412" height="266" rx="10" fill="#faf5f4" stroke="#e7d9d6" stroke-width="1"/>
  <text x="16" y="24" class="svg-eyebrow" fill="#2b2e33">${t('DEPLOYED ONBOARD POLICY · 50 Hz · ZERO BN', '部署侧本体策略 · 50 Hz · 零批归一化')}</text>
  <rect x="14" y="34" width="170" height="72" rx="9" fill="#ffffff" stroke="#62666d" stroke-width="1.25"/>
  <text x="99" y="58" text-anchor="middle" class="svg-h" fill="#121315">${t('o_prop → Welford', '本体输入 → Welford')}</text>
  <text x="99" y="78" text-anchor="middle" class="svg-s" fill="#4e5258">${t('10-fr hist + 1.0 s look', '10 帧历史 + 1.0 s 前瞻')}</text>
  <text x="99" y="95" text-anchor="middle" class="svg-tag" fill="#2b2e33">${t('Eval-frozen norm', '评测冻结归一化')}</text>
  <line x1="184" y1="70" x2="206" y2="70" stroke="#3f444c" stroke-width="1.45" marker-end="url(#abm-graphite)"/>
  <rect x="214" y="34" width="192" height="72" rx="9" fill="#e9eae7" stroke="#181a1d" stroke-width="1.55"/>
  <text x="310" y="58" text-anchor="middle" class="svg-h" fill="#121315">${t('Zero-BN ResRMS', '零 BN ResRMS 策略')}</text>
  <text x="310" y="78" text-anchor="middle" class="svg-s" fill="#2b2e33">${t('Pre-RMSNorm + UnitLinear', '样本独立残差主干')}</text>
  <text x="310" y="96" text-anchor="middle" class="svg-tag" fill="#181a1d">${t('+ optional 11×11 scan', '+ 可选 11×11 地形扫描')}</text>
  <line x1="310" y1="106" x2="310" y2="124" stroke="#3f444c" stroke-width="1.45" marker-end="url(#abm-graphite)"/>
  <rect x="14" y="130" width="392" height="54" rx="9" fill="#ffffff" stroke="#3f444c" stroke-width="1.35"/>
  <text x="210" y="153" text-anchor="middle" class="svg-h" fill="#121315">${t('Cubic Residual + VFF → Implicit PD', '三次残差解码 + 速度前馈 → 隐式 PD')}</text>
  <text x="210" y="172" text-anchor="middle" class="svg-s" fill="#4e5258">${t('a_res = c₁u + c₃u³ · fine accuracy & high-impact torque', 'a_res = c₁u + c₃u³ · 兼顾微调分辨率与高动态力矩')}</text>
  <text x="16" y="228" class="svg-eyebrow" fill="#9c4d42">${t('TRAINING-ONLY PRIVILEGED CRITIC · γ = 0.96', '训练期特权评论器 · 固定短折扣 γ = 0.96')}</text>
  <rect x="14" y="240" width="392" height="62" rx="9" fill="#ffffff" stroke="#9c4d42" stroke-width="1.5"/>
  <text x="210" y="263" text-anchor="middle" class="svg-h" fill="#121315">${t('Minibatch-BN Twin Vector-C51', '小批量 BN 特权双 Vector-C51')}</text>
  <text x="210" y="284" text-anchor="middle" class="svg-s" fill="#4e5258">${t('s_priv + 4-fr CSH · N = 201 atoms · n = 3 Bellman', '无噪特权状态 + 4 帧接触史 · 201 原子 · 3 步投影')}</text>
  <line x1="210" y1="302" x2="210" y2="320" stroke="#9c4d42" stroke-width="1.45" marker-end="url(#abm-clay)"/>
  <rect x="14" y="326" width="392" height="114" rx="9" fill="#ffffff" stroke="#dad5d0" stroke-width="1.2"/>
  <text x="210" y="346" text-anchor="middle" class="svg-tag" fill="#121315">${t('Four Physical Channels (Entropy → Ch. 1)', '物理四通道价值分解（软熵定向路由至通道 1）')}</text>
  <rect x="24" y="356" width="180" height="34" rx="6" fill="#f6f6f4" stroke="#dbdcd8" stroke-width="1"/>
  <text x="114" y="377" text-anchor="middle" class="svg-s" fill="#121315">${t('Ch.0 · Root pose/vel', '通道 0 · 根位姿与速度')}</text>
  <rect x="216" y="356" width="180" height="34" rx="6" fill="#e7e8e5" stroke="#181a1d" stroke-width="1.3"/>
  <text x="306" y="377" text-anchor="middle" class="svg-tag" fill="#121315">${t('Ch.1 · Body/EE + αH', '通道 1 · 躯干 + 软熵')}</text>
  <rect x="24" y="398" width="180" height="34" rx="6" fill="#f6f6f4" stroke="#dbdcd8" stroke-width="1"/>
  <text x="114" y="419" text-anchor="middle" class="svg-s" fill="#121315">${t('Ch.2 · Swing clearance', '通道 2 · 摆动足净空')}</text>
  <rect x="216" y="398" width="180" height="34" rx="6" fill="#f6f6f4" stroke="#dbdcd8" stroke-width="1"/>
  <text x="306" y="419" text-anchor="middle" class="svg-s" fill="#121315">${t('Ch.3 · Smooth / Δ²a', '通道 3 · 晚窗平滑 Δ²a')}</text>
  <text x="210" y="460" text-anchor="middle" class="svg-cap" fill="#9c4d42">${t('↑ Actor updated by Twin Min Σ Q⁽ᵏ⁾ + CAPS smoothness', '↑ 由四通道双评委最小 Q 与 CAPS 平滑更新策略')}</text>
</svg>`;

  return `<div class="arch-stage">
  <figure class="arch-card"><figcaption class="arch-head"><span><b class="arch-idx">(a)</b>${t('Single-process dual-stream GPU engine', '单进程双流 GPU 驻留训练引擎')}</span><span class="arch-sub">${t('Zero host sync · CUDA graphs', '零主机同步 · 静态图并发')}</span></figcaption>${dualDesktop}${dualMobile}</figure>
  <figure class="arch-card"><figcaption class="arch-head"><span><b class="arch-idx">(b)</b>${t('Asymmetric actor–critic & four-channel Vector-C51', '非对称 Actor–Critic 与四通道物理 Vector-C51')}</span><span class="arch-sub">${t('Zero-BN deploy · Privileged critic', '部署零 BN · 特权评委')}</span></figcaption>${asymDesktop}${asymMobile}</figure>
</div>`;
}

function method() {
  const cards = [
    [
      'Asymmetric normalization decoupling|非对称归一化解耦',
      'Eval-frozen Welford + Zero-BN ResRMS keeps deployment sample-independent (< 5×10⁻⁶ export parity), while minibatch BN stays exclusively in the privileged critic.|部署侧采用冻结 Welford 与零 BN ResRMS（训推误差 < 5×10⁻⁶），小批量 BN 仅保留在特权双 Critic 预条件跨量纲状态。',
      'Zero-BN ResRMS　 /　 Minibatch-BN Critic|零 BN ResRMS　 /　 小批量 BN 评委',
    ],
    [
      'Four-channel physical Vector-C51|四通道物理分布式价值',
      'Isolates root pose, body/EE accuracy (with routed entropy), 3D swing clearance, and late Δ²a across four 201-atom distributions paired with dual-scale kernels.|将根轨迹、躯干末端（定向软熵）、摆动足净空与晚窗平滑拆为四路 201 原子分布，协同双尺度核压缩根漂移。',
      'Vector-C51 (K = 4, N = 201)　 /　 Dual-Scale Kernels|四通道 Vector-C51　 /　 双尺度误差核',
    ],
    [
      'Cubic PD decoding & short horizon|三次残差解码与短视野',
      'Cubic residuals (c₁u + c₃u³) with velocity feedforward balance fine micro-control and agile torque; fixed γ = 0.96 (0.50 s) curbs variance using 1.0 s preview.|三次残差叠加前馈兼顾微调精度与动态力矩，依托 1.0 s 前瞻固定短折扣 γ = 0.96（0.50 s）抑制方差。',
      'Cubic Residual + VFF　 /　 γ = 0.96|三次残差 + 前馈　 /　 γ = 0.96',
    ],
    [
      'Dual-stream GPU engine & UVA|双流静态图与 UVA 动作库',
      'BF16 inference precedes physics stepping to avoid parameter races, overlapping rollouts with static-graph learner updates; UVA cuts motion VRAM 99.8% (0.082 GiB).|先推理后步进消除读写竞争，设备事件令物理与静态学习器片上重叠；UVA 将动作库显存压降至 0.082 GiB。',
      'CUDA Graphs　 /　 UVA 0.082 GiB|静态图双流　 /　 UVA 0.082 GiB',
    ],
  ];
  return section(
    2,
    lead(
      2,
      'Algorithm–system co-design|算法与系统协同设计',
      'FlashMimic reaches 1.50 h single-GPU convergence by aligning off-policy stability, physical credit assignment, and zero-sync GPU execution.|FlashMimic 将离策略稳定性、物理通道信用分配与零同步双流执行协同对齐，在单张 GPU 上实现 1.50 小时收敛。',
    ) +
      archDiagram() +
      `<div class="cards">${cards.map(([h, p, k], i) => `<article><span class="pillar-idx">${num(i + 1)}</span><h3>${tr(h)}</h3><p>${tr(p)}</p><small>${tr(k)}</small></article>`).join('')}</div>`,
  );
}

function table(head, rows, focus = [], bands = {}, groups = []) {
  return `<div class="table-wrap"><span class="scroll-cue" aria-hidden="true">${t('Swipe table →', '左右滑动查看完整数据 →')}</span><div class="table" tabindex="0" role="region" aria-label="${t('Scrollable data table', '可横向滚动的数据表')}"><table><thead>${groups.length ? `<tr>${groups.map(([n, l]) => `<th colspan="${n}">${tr(l)}</th>`).join('')}</tr>` : ''}<tr>${head.map((h) => `<th scope="col">${tr(h)}</th>`).join('')}</tr></thead><tbody>${rows
    .map(
      (r, i) =>
        (bands[i] ? `<tr class="band"><th colspan="${head.length}">${tr(bands[i])}</th></tr>` : '') +
        `<tr class="${focus.includes(i) ? 'accent' : ''}"><th scope="row">${tr(r[0])}</th>${r
          .slice(1)
          .map((v) => `<td>${tr(String(v))}</td>`)
          .join('')}</tr>`,
    )
    .join('')}</tbody></table></div></div>`;
}

const levels = [
  'Strict (%) ↑|严格完成率 (%) ↑',
  'Local error (mm) ↓|局部误差 (mm) ↓',
  'Global Root Drift (mm) ↓|全局根漂移 (mm) ↓',
  'LAFAN1 Strict ↑|LAFAN1 严格完成数 ↑',
];
const box = (id, h, choices, index = 0) =>
  `<div class="plot" id="${id}"><div class="spread"><h3>${tr(h)}</h3>${options(h, choices, index)}</div><div class="chart"></div></div>`;

/* ── Section 01: Results, Inverted Pareto Frontier, Main Table, Optional Flip42 Block & Drawers ── */
function results() {
  const rows = mainRows();
  const hr = heroRow();
  const bands = {};
  const focus = [];
  rows.forEach((r, idx) => {
    if (r.band) bands[idx] = r.band;
    if (r.accent) focus.push(idx);
  });

  const flip = D.flip42_acrobatics;
  const flipBlock =
    flip && flip.enabled && Array.isArray(flip.rows) && flip.rows.length
      ? `<div class="supp-block"><h3>${t(flip.title_en, flip.title_zh)}</h3>${
          flip.summary_en || flip.summary_zh ? `<p>${t(flip.summary_en, flip.summary_zh)}</p>` : ''
        }${table(flip.headers, flip.rows, flip.accent_rows || [])}</div>`
      : '';

  const c8 = D.table8_consumer;

  return section(
    1,
    lead(
      1,
      'Accuracy–compute frontier|跟踪精度与算力前沿',
      `At a matched ${hr.hours} h single-${hr.gpu} budget, FlashMimic attains the lowest global root drift (${hr.drift} mm) and local error (${hr.local} mm) across ${D.table1_main.corpus_clips} motions.|同为单张 ${hr.gpu} ${hr.hours} 小时，FlashMimic 在 ${D.table1_main.corpus_clips} 段清洗库上取得最低全局根漂移（${hr.drift} mm）与局部误差（${hr.local} mm）。`,
    ) +
      box('frontier', 'Pareto frontier|帕累托前沿', levels, 2) +
      `<h3 class="sub">${tr('Main comparison|主对比表')}</h3>` +
      table(
        [
          'Method|方法',
          'GPU',
          'h',
          'n',
          'Pass ↑|无摔倒 ↑',
          'Strict ↑|严格 ↑',
          'L ↓',
          'Drift ↓|根漂移 ↓',
          'Jerk ↓|急动度 ↓',
          'Uni % ↑|无摔倒 % ↑',
          'Strict % ↑|严格 % ↑',
          'L ↓',
          'Drift ↓|根漂移 ↓',
        ],
        rows.map((r) => [
          rowName(r),
          r.gpu,
          r.hours,
          r.seeds,
          r.lafan_pass,
          r.lafan_strict,
          r.lafan_l,
          r.lafan_drift,
          r.lafan_jerk,
          r.uni,
          r.strict,
          r.local,
          r.drift,
        ]),
        focus,
        bands,
        [
          [4, 'Training|训练'],
          [5, 'LAFAN1 · 862'],
          [4, `Clean flat · ${D.table1_main.corpus_clips}|清洗平地库 · ${D.table1_main.corpus_clips}`],
        ],
      ) +
      note(
        'Means over n seeds (mm; jerk in m/s³). * SuperMimic (Official, Proprio/Priv.) trained for 1.50 h on the identical 129,430-clip corpus on 1×H200 and evaluated natively with matching tracking metrics. PartyMimic leads fall-free survival (99.98%); SONIC uses ~21k GPU-h across 128 L40s. Bottom rows list optional open-source Fast 10m presets (0.17 h, EMA; RTX 4090 24 GB peak 18.7 GiB; — marks unarchived metric; H200 10m LAFAN L body-local is 17.64 mm on seed 42, 3-seed mean pending).|取 n 颗种子均值（误差 mm，急动度 m/s³）。* SuperMimic（官方本体/特权）在完全一致的 129,430 段动作库与单张 H200 1.50 h 下复训并以同等指标原生评测；SONIC 使用 128 张 L40（约 21k 卡时）。底部两行为可选启用的开源 10 分钟极速预设（0.17 h，EMA；单卡 24 GB RTX 4090 峰值 18.7 GiB；— 表示未归档指标；H200 10m LAFAN 局部误差 seed 42 为 17.64 mm，三套种子均值待补齐）。',
      ) +
      flipBlock +
      `<details><summary><span class="sum-title">${t('Budget scaling, discount γ & nine ablations', '训练时长缩放、折扣 γ 与九组消融')}</span></summary><div class="drawer-body">
        <div class="duo">${box('scale', 'Training time · H200|训练时长 · H200', levels)}${box('discount', 'Discount γ · 5-point sweep|折扣 γ · 五点扫参', levels, 3)}</div>
        ${box('ablation', 'Nine interventions|九组消融', levels.slice(0, 3).concat(['Flips /42 ↑|空翻 /42 ↑', levels[3], 'Jerk ↓|急动度 ↓']), 3)}
        <div id="abTable"></div>
      </div></details>` +
      `<details><summary><span class="sum-title">${t('Consumer GPUs (RTX 5090 / 4090) & zero-trust CPU export', '消费级单卡（RTX 5090 / 4090）与 CPU 导出核验')}</span></summary><div class="drawer-body">
        <p>${t(c8.summary_en, c8.summary_zh)}</p>
        ${table(
          ['GPU', 'h', 'n', 'Uni %', 'Strict %|严格 %', 'L (mm)', 'Drift (mm)|漂移 (mm)', 'LAFAN1 %', 'L (mm)', 'Drift (mm)|漂移 (mm)', 'CPU (ms)'],
          c8.clean_gpu_rows,
        )}
        ${table(
          ['GPU', 'h', 'GiB', 'Dev Strict %|开发严格 %', 'Dev Uni %|开发通过 %', 'L (mm)', 'LAFAN1 %', 'Uni %', 'L (mm)'],
          c8.workstation_rows,
        )}
        ${note(`${c8.note_en}|${c8.note_zh}`)}
      </div></details>`,
  );
}

const acts = [
  'Full model|完整模型',
  'Dual-scale kernel|双尺度误差核',
  'Prototype sampling|原型重采样',
  'Multiscale lookahead|多尺度前瞻',
  'Vector-C51|四通道 Vector-C51',
  'Hyperspherical norm (UnitLinear)|超球面归一化 (UnitLinear)',
  'GPU-PER',
  'Late acceleration penalty (Δ²a)|晚窗加速度惩罚 (Δ²a)',
  'Friction / wrist DR + reg.|摩擦与腕部随机化及正则',
  'System optimizations|系统级优化',
];

function bars(labels, values, idx) {
  const peak = Math.max(...values.map(Number));
  return labels
    .map(
      (s, i) =>
        `<div class="measure ${i === idx ? 'chosen' : ''}"><span>${tr(s)}</span><div><i style="width:${(100 * values[i]) / peak}%"></i></div><b>${values[i]}</b></div>`,
    )
    .join('');
}

let activeMetric = 2;
let activePoint = D.table1_main.hero_row_index;
let activeSeries = null;

function chart(id, fn, index = 0) {
  const el = $('#' + id);
  if (!el) return;
  const out = $('.chart', el);
  const paint = (i) => {
    if (id === 'frontier') activeMetric = i;
    out.innerHTML = fn(i);
    if (id === 'frontier') bindFrontier(out, i);
  };
  bindOptions(el, paint);
  paint(index);
}

/* ── Interactive Pareto Frontier (Inverted Y-axis for ↓ Metrics, Unified ↖ Upper-Left Optimal) ── */
function frontierRows() {
  const base = mainRows().filter((r) => !r.is_fast_preset).map((r) => ({
    hours: r.hours,
    cost: r.pareto_cost || +r.hours,
    gpu: r.gpu,
    seeds: r.seeds,
    lafan_strict: r.lafan_strict,
    strict: r.strict,
    local: r.local,
    drift: r.drift,
    label: r.id === 'fm' ? `FlashMimic (${r.hours} h)` : rowName(r),
  }));
  const extraScale = [1, 2].map((k) => {
    const [hours, strict, local, drift, lafan] = D.scaling[k];
    return {
      hours,
      cost: +hours,
      gpu: 'H200',
      seeds: 2,
      lafan_strict: lafan,
      strict,
      local,
      drift,
      label: `FlashMimic · ${hours} h`,
    };
  });
  const [h5090, lafan5090, strict5090, local5090, drift5090] = D.table8_consumer.rtx5090_pareto;
  return [
    ...base,
    ...extraScale,
    {
      hours: h5090,
      cost: +h5090,
      gpu: 'RTX 5090',
      seeds: 2,
      lafan_strict: lafan5090,
      strict: strict5090,
      local: local5090,
      drift: drift5090,
      label: `FlashMimic · RTX 5090 (${h5090} h)`,
    },
  ];
}

const paretoSeries = [
  { id: 'fm-h200', label: 'FlashMimic (H200 · 0.25–3 h)|FlashMimic (H200 · 0.25–3 h)', color: '#181a1d', shape: 'star', points: [13, 15, 16, 12, 14], rep: 12 },
  { id: 'fm-dr', label: 'FlashMimic +Strong-DR|FlashMimic +Strong-DR', color: '#181a1d', shape: 'ring', points: [11], rep: 11 },
  { id: 'fm-5090', label: 'FlashMimic (RTX 5090 · 3.0 h)|FlashMimic (RTX 5090 · 3.0 h)', color: '#4a4f57', shape: 'hex', points: [17], rep: 17 },
  { id: 'party', label: 'PartyMimic (H200 · 1.5 h)|PartyMimic (H200 · 1.5 h)', color: '#766694', shape: 'diamond', points: [10], rep: 10 },
  { id: 'sonic', label: 'SONIC (128 × L40 · ~21k h)|SONIC (128 × L40 · ~21k 卡时)', color: '#495d70', shape: 'square', points: [0], rep: 0 },
  { id: 'mn-off', label: 'MimicNow (Official · 0.25 h)|MimicNow (官方 · 0.25 h)', color: '#547b94', shape: 'triUp', points: [1], rep: 1 },
  { id: 'mn-clean', label: 'MimicNow (Clean · 0.25 h)|MimicNow (清洗库 · 0.25 h)', color: '#547b94', shape: 'triUpOpen', points: [2], rep: 2 },
  { id: 'speedrun', label: 'SuperMimic-Speedrun (1.0 h)|SuperMimic-Speedrun (1.0 h)', color: '#6b7c59', shape: 'diamondOpen', points: [3], rep: 3 },
  { id: 'sm-prop', label: 'SuperMimic (Official, Proprio)|SuperMimic (官方本体)', color: '#2f6b5f', shape: 'squareOpen', points: [7], rep: 7 },
  { id: 'sm-priv', label: 'SuperMimic (Official, Priv.)|SuperMimic (官方特权)', color: '#2f6b5f', shape: 'square', points: [8], rep: 8 },
  { id: 'usm', label: 'Uni-SuperMimic (native / DR)|Uni-SuperMimic (原生 / DR)', color: '#a1544a', shape: 'triDown', points: [4, 9], rep: 9 },
  { id: 'ppo', label: 'Same-MDP PPO (1.5 h / 10 h)|Same-MDP PPO (1.5 h / 10 h)', color: '#867969', shape: 'cross', points: [6, 5], rep: 6 },
];

function pointMeta(j) {
  const s = paretoSeries.find((g) => g.points.includes(j));
  let shape = s.shape;
  if (s.id === 'fm-h200') shape = j === 12 ? 'star' : 'circle';
  else if (s.id === 'usm') shape = j === 4 ? 'triDownOpen' : 'triDown';
  return { series: s, color: s.color, shape };
}

function glyphPath(shape, cx, cy, r, color) {
  const halo = '#f8f7f3';
  if (shape === 'star') {
    const pts = [];
    for (let k = 0; k < 10; k++) {
      const ang = -Math.PI / 2 + (k * Math.PI) / 5;
      const rad = k % 2 ? r * 0.48 : r * 1.24;
      pts.push(`${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`);
    }
    return `<polygon class="glyph" points="${pts.join(' ')}" fill="${color}" stroke="${halo}" stroke-width="1.6" stroke-linejoin="round"/>`;
  }
  if (shape === 'circle')
    return `<circle class="glyph" cx="${cx}" cy="${cy}" r="${(r * 0.82).toFixed(1)}" fill="${color}" stroke="${halo}" stroke-width="1.5"/>`;
  if (shape === 'ring')
    return `<circle class="glyph" cx="${cx}" cy="${cy}" r="${(r * 0.78).toFixed(1)}" fill="${halo}" stroke="${color}" stroke-width="2.3"/>`;
  if (shape === 'hex') {
    const pts = [];
    for (let k = 0; k < 6; k++) {
      const ang = -Math.PI / 6 + (k * Math.PI) / 3;
      pts.push(`${(cx + Math.cos(ang) * r * 1.02).toFixed(1)},${(cy + Math.sin(ang) * r * 1.02).toFixed(1)}`);
    }
    return `<polygon class="glyph" points="${pts.join(' ')}" fill="#e4e5e3" stroke="${color}" stroke-width="2.1" stroke-linejoin="round"/>`;
  }
  if (shape === 'diamond' || shape === 'diamondOpen') {
    const d = r * 1.08;
    const pts = `${cx},${cy - d} ${cx + d},${cy} ${cx},${cy + d} ${cx - d},${cy}`;
    return shape === 'diamond'
      ? `<polygon class="glyph" points="${pts}" fill="${color}" stroke="${halo}" stroke-width="1.5" stroke-linejoin="round"/>`
      : `<polygon class="glyph" points="${pts}" fill="${halo}" stroke="${color}" stroke-width="2.2" stroke-linejoin="round"/>`;
  }
  if (shape === 'square' || shape === 'squareOpen') {
    const s = r * 0.86;
    return shape === 'square'
      ? `<rect class="glyph" x="${(cx - s).toFixed(1)}" y="${(cy - s).toFixed(1)}" width="${(2 * s).toFixed(1)}" height="${(2 * s).toFixed(1)}" rx="1.6" fill="${color}" stroke="${halo}" stroke-width="1.5"/>`
      : `<rect class="glyph" x="${(cx - s).toFixed(1)}" y="${(cy - s).toFixed(1)}" width="${(2 * s).toFixed(1)}" height="${(2 * s).toFixed(1)}" rx="1.6" fill="${halo}" stroke="${color}" stroke-width="2.2"/>`;
  }
  if (shape === 'triUp' || shape === 'triUpOpen') {
    const h = r * 1.06,
      w = r * 1.08;
    const pts = `${cx},${(cy - h).toFixed(1)} ${(cx + w).toFixed(1)},${(cy + h * 0.82).toFixed(1)} ${(cx - w).toFixed(1)},${(cy + h * 0.82).toFixed(1)}`;
    return shape === 'triUp'
      ? `<polygon class="glyph" points="${pts}" fill="${color}" stroke="${halo}" stroke-width="1.4" stroke-linejoin="round"/>`
      : `<polygon class="glyph" points="${pts}" fill="${halo}" stroke="${color}" stroke-width="2.3" stroke-linejoin="round"/>`;
  }
  if (shape === 'triDown' || shape === 'triDownOpen') {
    const h = r * 1.06,
      w = r * 1.08;
    const pts = `${cx},${(cy + h).toFixed(1)} ${(cx + w).toFixed(1)},${(cy - h * 0.82).toFixed(1)} ${(cx - w).toFixed(1)},${(cy - h * 0.82).toFixed(1)}`;
    return shape === 'triDown'
      ? `<polygon class="glyph" points="${pts}" fill="${color}" stroke="${halo}" stroke-width="1.4" stroke-linejoin="round"/>`
      : `<polygon class="glyph" points="${pts}" fill="${halo}" stroke="${color}" stroke-width="2.3" stroke-linejoin="round"/>`;
  }
  const d = r * 0.78;
  return `<path d="M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}" stroke="${halo}" stroke-width="5.2" stroke-linecap="round"/><path class="glyph" d="M${cx - d} ${cy - d}L${cx + d} ${cy + d}M${cx + d} ${cy - d}L${cx - d} ${cy + d}" stroke="${color}" stroke-width="2.7" stroke-linecap="round"/>`;
}

function legendIcon(s) {
  return `<svg class="lg-glyph" viewBox="0 0 22 22" aria-hidden="true">${
    s.id === 'fm-h200' ? `<line x1="1" y1="11" x2="21" y2="11" stroke="${s.color}" stroke-width="2"/>` : ''
  }${glyphPath(s.shape, 11, 11, 6.2, s.color)}</svg>`;
}

const metricKeys = ['strict', 'local', 'drift', 'lafan_strict'];

function dots(i) {
  const compact = window.innerWidth <= 680;
  const W = compact ? 470 : 720;
  const H = compact ? 350 : 408;
  const padL = compact ? 50 : 62;
  const padR = compact ? 14 : 24;
  const padT = compact ? 26 : 30;
  const padB = compact ? 44 : 50;
  const xMain0 = compact ? 66 : 82;
  const xMain1 = compact ? 356 : 562;
  const xBreak = compact ? 378 : 588;
  const xSonic = compact ? 424 : 652;
  const yTop = padT;
  const yBot = H - padB;
  const rBase = compact ? 6.4 : 6.8;

  const rows = frontierRows();
  const key = metricKeys[i];
  const pts = rows.map((r, j) => ({
    j,
    cost: r.cost,
    value: +r[key],
    raw: r[key],
    name: r.label,
    ...pointMeta(j),
  }));

  const x = (c) =>
    c === 21000
      ? xSonic
      : xMain0 + (Math.log(c / 0.2) / Math.log(13.5 / 0.2)) * (xMain1 - xMain0);

  let y,
    yTicks = [],
    yBreakBand = null;
  if (i === 2) {
    const yMainBot = yBot - (compact ? 56 : 64);
    const yOutTop = yMainBot + (compact ? 20 : 24);
    yBreakBand = [yMainBot + 4, yOutTop - 4];
    y = (v) =>
      v > 200
        ? yOutTop + ((v - 310) / (365 - 310)) * (yBot - yOutTop)
        : yTop + ((v - 35) / (155 - 35)) * (yMainBot - yTop);
    yTicks = [40, 70, 100, 130, 155, 344];
  } else if (i === 0) {
    const yMainBot = yBot - (compact ? 68 : 78);
    const yOutTop = yMainBot + (compact ? 20 : 24);
    yBreakBand = [yMainBot + 4, yOutTop - 4];
    y = (v) =>
      v < 75
        ? yBot - ((v - 26) / (68 - 26)) * (yBot - yOutTop)
        : yMainBot - ((v - 84) / (98.5 - 84)) * (yMainBot - yTop);
    yTicks = [35, 60, 86, 90, 94, 98];
  } else if (i === 1) {
    y = (v) => yTop + ((v - 5) / (36 - 5)) * (yBot - yTop);
    yTicks = [5, 10, 15, 20, 25, 30, 35];
  } else {
    y = (v) => yBot - (v / 620) * (yBot - yTop);
    yTicks = [0, 150, 300, 450, 600];
  }

  const high = i === 0 || i === 3;
  const best = pts
    .filter(
      (a) =>
        !pts.some(
          (b) =>
            b.cost <= a.cost &&
            ((high ? b.value > a.value : b.value < a.value) ||
              (b.cost < a.cost && b.value === a.value)),
        ),
    )
    .sort((a, b) => a.cost - b.cost);

  const fmCurve = [13, 15, 16, 12, 14].map((j) => pts[j]);
  const xTicks = [0.25, 0.5, 1, 1.5, 3, 6, 10, 21000];
  const xMatched = x(1.5);

  const callouts = [
    [
      { j: 12, text: compact ? 'FlashMimic 1.5h' : 'FlashMimic 1.50 h', dx: 0, dy: compact ? -15 : -17, anchor: 'middle', color: '#181a1d', bold: true },
      { j: 10, text: 'PartyMimic', dx: compact ? 15 : 18, dy: 18, anchor: 'start', color: '#766694', lead: true },
      { j: 1, text: 'MimicNow', dx: compact ? 2 : 0, dy: compact ? -15 : -16, anchor: 'start', color: '#547b94' },
      { j: 8, text: compact ? 'SuperMimic' : 'SuperMimic (Official)', dx: compact ? 12 : 15, dy: 4, anchor: 'start', color: '#2f6b5f' },
      { j: 3, text: 'Speedrun', dx: compact ? -10 : -12, dy: 4, anchor: 'end', color: '#6b7c59' },
      { j: 9, text: 'Uni-SuperMimic', dx: compact ? 12 : 14, dy: 8, anchor: 'start', color: '#a1544a' },
      { j: 0, text: 'SONIC', dx: 0, dy: -14, anchor: 'middle', color: '#495d70', bold: true },
      { j: 6, text: compact ? 'PPO 1.5h' : 'Same-MDP PPO (1.5 h)', dx: compact ? 11 : 14, dy: 4, anchor: 'start', color: '#867969' },
      { j: 5, text: compact ? '10h' : 'Same-MDP PPO (10 h)', dx: compact ? -10 : -12, dy: -11, anchor: 'end', color: '#867969' },
    ],
    [
      { j: 12, text: compact ? 'FlashMimic 1.5h' : 'FlashMimic 1.50 h', dx: 0, dy: compact ? -15 : -16, anchor: 'middle', color: '#181a1d', bold: true },
      { j: 10, text: 'PartyMimic', dx: compact ? 18 : 22, dy: 24, anchor: 'start', color: '#766694', lead: true },
      { j: 1, text: 'MimicNow', dx: compact ? 12 : 14, dy: 4, anchor: 'start', color: '#547b94' },
      { j: 8, text: compact ? 'SuperMimic' : 'SuperMimic (Official)', dx: compact ? 12 : 15, dy: 5, anchor: 'start', color: '#2f6b5f' },
      { j: 3, text: 'Speedrun', dx: compact ? -10 : -12, dy: 4, anchor: 'end', color: '#6b7c59' },
      { j: 9, text: 'Uni-SuperMimic', dx: compact ? 12 : 14, dy: -6, anchor: 'start', color: '#a1544a' },
      { j: 0, text: 'SONIC', dx: 0, dy: -14, anchor: 'middle', color: '#495d70', bold: true },
      { j: 6, text: compact ? 'PPO 1.5h' : 'Same-MDP PPO (1.5 h)', dx: compact ? 11 : 14, dy: 4, anchor: 'start', color: '#867969' },
      { j: 5, text: compact ? '10h' : 'Same-MDP PPO (10 h)', dx: compact ? -10 : -12, dy: compact ? -10 : -12, anchor: 'end', color: '#867969' },
    ],
    [
      { j: 12, text: compact ? 'FlashMimic 1.5h' : 'FlashMimic 1.50 h', dx: 0, dy: compact ? -19 : -22, anchor: 'middle', color: '#181a1d', bold: true },
      { j: 10, text: 'PartyMimic', dx: compact ? 12 : 14, dy: 4, anchor: 'start', color: '#766694' },
      { j: 1, text: 'MimicNow', dx: compact ? 4 : 8, dy: compact ? -32 : -34, anchor: 'start', color: '#547b94', lead: true },
      { j: 8, text: compact ? 'SuperMimic' : 'SuperMimic (Official)', dx: compact ? 12 : 15, dy: -4, anchor: 'start', color: '#2f6b5f' },
      { j: 3, text: 'Speedrun', dx: compact ? -10 : -12, dy: 4, anchor: 'end', color: '#6b7c59' },
      { j: 9, text: 'Uni-SuperMimic', dx: compact ? 12 : 14, dy: 8, anchor: 'start', color: '#a1544a' },
      { j: 0, text: 'SONIC', dx: 0, dy: -14, anchor: 'middle', color: '#495d70', bold: true },
      { j: 6, text: compact ? 'PPO 1.5h' : 'Same-MDP PPO (1.5 h)', dx: compact ? 11 : 14, dy: 4, anchor: 'start', color: '#867969' },
      { j: 5, text: compact ? 'PPO 10h' : 'Same-MDP PPO (10 h)', dx: 0, dy: 20, anchor: 'middle', color: '#867969' },
    ],
    [
      { j: 12, text: compact ? 'FlashMimic 1.5h' : 'FlashMimic 1.50 h', dx: 0, dy: compact ? -16 : -17, anchor: 'middle', color: '#181a1d', bold: true },
      { j: 10, text: 'PartyMimic', dx: compact ? 12 : 14, dy: 4, anchor: 'start', color: '#766694' },
      { j: 2, text: 'MimicNow', dx: compact ? 12 : 14, dy: 7, anchor: 'start', color: '#547b94' },
      { j: 8, text: compact ? 'SuperMimic' : 'SuperMimic (Official)', dx: compact ? 12 : 15, dy: -6, anchor: 'start', color: '#2f6b5f' },
      { j: 3, text: 'Speedrun', dx: compact ? -10 : -12, dy: 4, anchor: 'end', color: '#6b7c59' },
      { j: 9, text: 'Uni-SuperMimic', dx: compact ? 12 : 14, dy: 12, anchor: 'start', color: '#a1544a' },
      { j: 0, text: 'SONIC', dx: 0, dy: 21, anchor: 'middle', color: '#495d70', bold: true },
      { j: 6, text: compact ? 'PPO 1.5h' : 'Same-MDP PPO (1.5 h)', dx: compact ? 11 : 14, dy: 4, anchor: 'start', color: '#867969' },
      { j: 5, text: compact ? '10h' : 'Same-MDP PPO (10 h)', dx: compact ? -10 : -12, dy: -12, anchor: 'end', color: '#867969' },
    ],
  ][i];

  const drawOrder = [5, 6, 4, 9, 7, 8, 3, 0, 10, 1, 13, 2, 15, 16, 14, 17, 11, 12];
  const breakNote =
    i === 2
      ? t(' · inverted broken y-axis (lower drift higher up)', ' · 纵轴反转断轴（低漂移靠上）')
      : i === 1
        ? t(' · inverted y-axis (lower error higher up)', ' · 纵轴反转（低误差靠上）')
        : yBreakBand
          ? t(' · broken y-axis for outlier clarity', ' · 纵轴断轴展开核心区间')
          : '';

  return `<div class="scatter">
  <div class="scatter-canvas">
    <div class="pareto-dir">${t('↖ Better (lower compute · stronger performance)', '↖ 越左上越优（更少算力 · 更优性能）')}</div>
    <svg class="pareto-svg" viewBox="0 0 ${W} ${H}" role="group" aria-label="${tr(levels[i])}">
      <defs>
        <linearGradient id="mband-${i}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#181a1d" stop-opacity="0.09"/>
          <stop offset="100%" stop-color="#181a1d" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      <rect x="${xMatched - (compact ? 9 : 12)}" y="${yTop}" width="${compact ? 18 : 24}" height="${yBot - yTop}" fill="url(#mband-${i})" rx="3"/>
      <line x1="${xMatched}" y1="${yTop}" x2="${xMatched}" y2="${yBot}" stroke="#181a1d" stroke-width="1" stroke-dasharray="2 3" opacity="0.28"/>
      <text x="${xMatched}" y="${yTop - 8}" text-anchor="middle" class="axis-tag" fill="#181a1d">${t('1.50 h matched', '1.50 h 等预算')}</text>
      ${yTicks
        .map(
          (val) =>
            `<line class="grid" x1="${padL}" y1="${y(val).toFixed(1)}" x2="${W - padR}" y2="${y(val).toFixed(1)}"/><text class="tick" x="${padL - 8}" y="${(y(val) + 4).toFixed(1)}" text-anchor="end">${val}</text>`,
        )
        .join('')}
      ${
        yBreakBand
          ? `<rect x="${padL}" y="${yBreakBand[0].toFixed(1)}" width="${W - padR - padL}" height="${(yBreakBand[1] - yBreakBand[0]).toFixed(1)}" fill="#eaeae8" opacity="0.7"/>
             <path class="break-mark" d="M${padL - 5} ${(yBreakBand[0] + 4).toFixed(1)}l10 -6M${padL - 5} ${(yBreakBand[1] + 2).toFixed(1)}l10 -6"/>`
          : ''
      }
      <line class="axis" x1="${padL}" y1="${yBot}" x2="${xBreak - 5}" y2="${yBot}"/>
      <line class="axis" x1="${xBreak + 5}" y1="${yBot}" x2="${W - padR}" y2="${yBot}"/>
      <path class="break" d="M${xBreak - 4} ${yTop}v${yBot - yTop}M${xBreak + 4} ${yTop}v${yBot - yTop}"/>
      <path class="break-mark" d="M${xBreak - 7} ${yBot + 5}l5 -10M${xBreak + 1} ${yBot + 5}l5 -10"/>
      ${xTicks
        .map((c) => `<text class="tick" x="${x(c).toFixed(1)}" y="${yBot + 19}" text-anchor="middle">${c === 21000 ? '21k' : c}</text>`)
        .join('')}
      <text class="axis-label" x="${((xMain0 + xMain1) / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle">${t('GPU-hours (log scale)', '训练卡时（对数刻度）')}</text>
      <text class="axis-label" x="${xSonic}" y="${H - 6}" text-anchor="middle">${t('Cluster', '集群')}</text>
      <line class="link-ppo" x1="${x(pts[6].cost).toFixed(1)}" y1="${y(pts[6].value).toFixed(1)}" x2="${x(pts[5].cost).toFixed(1)}" y2="${y(pts[5].value).toFixed(1)}"/>
      <line class="link-usm" x1="${x(pts[4].cost).toFixed(1)}" y1="${y(pts[4].value).toFixed(1)}" x2="${x(pts[9].cost).toFixed(1)}" y2="${y(pts[9].value).toFixed(1)}"/>
      <polyline class="frontier-line" points="${best.map((p) => `${x(p.cost).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ')}"/>
      <polyline class="fm-curve" points="${fmCurve.map((p) => `${x(p.cost).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ')}"/>
      <circle class="focus-halo" cx="${x(pts[12].cost).toFixed(1)}" cy="${y(pts[12].value).toFixed(1)}" r="${compact ? 10.5 : 11.2}"/>
      ${drawOrder
        .map((j) => {
          const p = pts[j];
          const px = x(p.cost).toFixed(1);
          const py = y(p.value).toFixed(1);
          return `<g class="pt" tabindex="0" role="button" data-point="${p.j}" data-series="${p.series.id}" aria-label="${p.name}: ${p.raw}">
            <circle class="hit" cx="${px}" cy="${py}" r="14"/>
            ${glyphPath(p.shape, +px, +py, rBase, p.color)}
          </g>`;
        })
        .join('')}
      <g class="plabels">
        ${callouts
          .map((c) => {
            const p = pts[c.j];
            const px = x(p.cost);
            const py = y(p.value);
            const lx = px + c.dx;
            const ly = py + c.dy;
            const leader = c.lead
              ? `<line class="leader" x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${(lx - (c.anchor === 'start' ? 3 : 0)).toFixed(1)}" y2="${(ly - 4).toFixed(1)}" stroke="${c.color}"/>`
              : '';
            return `${leader}<text class="plabel ${c.bold ? 'bold' : ''}" data-series="${p.series.id}" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="${c.anchor}" fill="${c.color}">${c.text}</text>`;
          })
          .join('')}
      </g>
    </svg>
    <small class="axis-note">${t('Log x-axis with cluster break', '横轴对数刻度（右集群断轴）')}${breakNote}</small>
  </div>
  <aside class="inspector">
    <div class="insp-head"><span class="insp-glyph"></span><span class="insp-name"></span></div>
    <b class="insp-val"></b>
    <span class="insp-metric">${tr(levels[i])}</span>
    <p class="insp-meta"></p>
    <dl class="insp-grid"></dl>
    <label class="insp-select-label">${t(`Inspect any plotted run (${pts.length})`, `切换任意数据点 (${pts.length})`)}<select aria-label="${t('Method', '方法')}">${pts.map((p) => `<option value="${p.j}">${p.name}</option>`).join('')}</select></label>
  </aside>
</div>
<div class="pareto-legend" role="group" aria-label="${t('Method legend', '方法图例')}">${paretoSeries
    .map(
      (s) =>
        `<button type="button" class="lg-item" data-series="${s.id}" data-rep="${s.rep}" aria-pressed="false">${legendIcon(s)}<span>${tr(s.label)}</span></button>`,
    )
    .join('')}</div>`;
}

function bindFrontier(host, i) {
  const rows = frontierRows();
  const select = $('select', host);
  const halo = $('.focus-halo', host);
  const key = metricKeys[i];
  const unit = ['%', 'mm', 'mm', '/ 862'][i];

  function applyHighlight(seriesId) {
    all('.pt', host).forEach((el) => {
      el.classList.toggle('dimmed', !!seriesId && el.dataset.series !== seriesId);
    });
    all('.plabel', host).forEach((el) => {
      el.classList.toggle('dimmed', !!seriesId && el.dataset.series !== seriesId);
    });
    all('.lg-item', host).forEach((el) => {
      el.setAttribute('aria-pressed', el.dataset.series === seriesId);
      el.classList.toggle('active', el.dataset.series === seriesId);
    });
  }

  function show(j, pinSeries = false) {
    j = +j;
    activePoint = j;
    select.value = j;
    const row = rows[j];
    const meta = pointMeta(j);
    const ptEl = $(`.pt[data-point="${j}"]`, host);
    const hit = $('.hit', ptEl);
    halo.setAttribute('cx', hit.getAttribute('cx'));
    halo.setAttribute('cy', hit.getAttribute('cy'));
    halo.style.stroke = meta.color;
    $('.insp-glyph', host).innerHTML = `<svg viewBox="0 0 22 22" aria-hidden="true">${glyphPath(meta.shape, 11, 11, 6.4, meta.color)}</svg>`;
    $('.insp-name', host).textContent = row.label;
    $('.insp-val', host).textContent = row[key];
    $('.insp-val', host).style.color = meta.color;
    const hw = row.cost === 21000 ? `${row.gpu} · ~21k GPU-h` : `${row.gpu} · ${row.hours} h`;
    const seedTxt = ` · ${row.seeds} ${t(row.seeds === 1 ? 'seed' : 'seeds', '种子')}`;
    $('.insp-meta', host).textContent = `${hw}${seedTxt} (${unit})`;
    $('.insp-grid', host).innerHTML = [
      [t('Strict', '严格'), row.strict + '%'],
      [t('Local L', '局部 L'), row.local + ' mm'],
      [t('Drift', '根漂移'), row.drift + ' mm'],
      ['LAFAN1', row.lafan_strict],
    ]
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');
    applyHighlight(pinSeries ? meta.series.id : activeSeries);
  }

  all('.pt', host).forEach((el) => {
    const j = +el.dataset.point;
    el.onclick = () => {
      activeSeries = el.dataset.series;
      show(j, true);
    };
    el.onfocus = () => show(j, false);
    el.onmouseenter = () => {
      show(j, false);
      applyHighlight(el.dataset.series);
    };
    el.onmouseleave = () => applyHighlight(activeSeries);
    el.onkeydown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activeSeries = el.dataset.series;
        show(j, true);
      }
    };
  });
  all('.lg-item', host).forEach((btnEl) => {
    const sid = btnEl.dataset.series;
    const rep = +btnEl.dataset.rep;
    btnEl.onclick = () => {
      activeSeries = activeSeries === sid ? null : sid;
      show(rep, !!activeSeries);
    };
    btnEl.onmouseenter = () => {
      show(rep, false);
      applyHighlight(sid);
    };
    btnEl.onmouseleave = () => applyHighlight(activeSeries);
  });
  select.onchange = () => {
    activeSeries = null;
    show(select.value, false);
  };
  show(activePoint, !!activeSeries);
}

/* ── Section 04: Robustness & Generalization (Dynamic Stress + Terrain + T800 + OOD + Pre-wired Table IX) ── */
const conditions = [
  'C0 · Nominal|C0 · 标称',
  'C1a · Push|C1a · 单次侧推',
  'C1b · Repeated|C1b · 周期扰动',
  'C2 · Friction|C2 · 低摩擦',
  'C3 · Torso|C3 · 躯干增重',
  'C4 · Wrists|C4 · 腕部负载',
  'C5a · 0.8×',
  'C5b · 1.2×',
  'C6 · Delay|C6 · 延迟',
  'C7 · Combined|C7 · 复合',
];
const protocols = ['LAFAN1 · 40', 'MotionDecode · 228', 'Unseen actors|未见演员'];

function robustnessTabs() {
  const tabs = [
    'Disturbances · C0–C7|扰动压力 · C0–C7',
    D.table6_terrain.tab_label,
    'EngineAI T800 · 25 DoF|扩展至 T800 · 25 自由度',
    'OOD · Long & Unseen|长程与未见泛化',
  ];
  const t9 = D.table9_wm_moat;
  if (t9 && t9.enabled && Array.isArray(t9.rows) && t9.rows.length) {
    tabs.push(t9.tab_label || 'Dynamics Moat · 20 / 20|物理动力学边界 · 20 / 20');
  }
  return tabs;
}

function robustness() {
  return section(
    4,
    lead(
      4,
      'Robustness & generalization|鲁棒性与泛化扩展',
      'Across 10-condition disturbances, 11×11 analytical terrains (97.5% GRAIL-20), independent 25-DoF EngineAI T800 retraining, OOD protocols, and a 5-scenario symmetric-MDP dynamics moat vs. learned world models, the same single-GPU recipe transfers without cluster scaling.|在十项扰动压力、11×11 解析地形（GRAIL-20 97.5%）、25 自由度 EngineAI T800 独立复训、分布外协议及五场景对称 MDP 动力学边界对照下，同一单卡配方无需多卡集群即可直接扩展。',
    ) + box('rob-suite', 'Quantitative breakdown|量化对照', robustnessTabs()),
  );
}

function renderRobustnessTab(tabIdx) {
  if (tabIdx === 0) {
    const t2 = D.table2_stress;
    const accents = t2.rows.map((r, idx) => (r.accent ? idx : -1)).filter((x) => x >= 0);
    return `<div id="push-inner"><div class="spread" style="margin-bottom:0.85rem"><p style="margin:0;font-size:0.84rem">${t(t2.summary_en, t2.summary_zh)}</p>${options('Stress condition|压力条件', conditions, 1)}</div><div class="chart"></div></div>
    ${table(
      ['Method|方法', 'n', ...conditions.map((s) => s.split(' ')[0])],
      t2.rows.map((r) => [r.name, r.seeds, ...r.values]),
      accents,
    )}`;
  }
  if (tabIdx === 1) {
    const t6 = D.table6_terrain;
    return `<p style="font-size:0.85rem;margin-bottom:0.9rem">${t(t6.summary_en, t6.summary_zh)}</p>
    ${bars(t6.bar_labels, t6.bar_values, t6.bar_focus_index)}
    ${table(t6.headers, t6.rows, t6.accent_rows)}
    ${t6.note_en ? note(`${t6.note_en}|${t6.note_zh}`) : ''}`;
  }
  if (tabIdx === 2) {
    const t7 = D.table7_t800;
    return `<p style="font-size:0.85rem;margin-bottom:0.9rem">${t(t7.summary_en, t7.summary_zh)}</p>
    ${table(
      ['Robot|机型', 'Actor|输入维度', 'Scored|计分段数', 'Uni %', 'Strict %|严格 %', 'L (mm)', 'Drift (mm)|根漂移 (mm)', 'Ori (°)|朝向 (°)', 'Pass /862|通过 /862', 'Strict /862|严格 /862', 'L /509 (mm)'],
      t7.rows,
    )}
    ${note(`${t7.note_en}|${t7.note_zh}`)}`;
  }
  if (tabIdx === 3) {
    return `<div id="ood-inner"><div class="spread" style="margin-bottom:0.85rem">${options('OOD protocol|分布外协议', protocols, 0)}</div><div class="chart"></div></div>`;
  }
  const t9 = D.table9_wm_moat;
  return `${t9.summary_en || t9.summary_zh ? `<p style="font-size:0.85rem;margin-bottom:0.9rem">${t(t9.summary_en, t9.summary_zh)}</p>` : ''}${table(t9.headers, t9.rows, t9.accent_rows || [])}`;
}

function ood(i) {
  const labels = [D.ood.long_labels, D.ood.external_labels, D.ood.actor_labels][i];
  const headers = [
    ['Uni %', 'Strict %|严格 %', 'Progress %|进度 %', 'Time (s)|存活 (s)', 'L', 'Drift|根漂移', 'End|末端', 'Δ Drift|Δ 漂移', 'Δ Uni'],
    ['Locomotion|移动', 'Manipulation|操作', 'Dance|舞蹈', 'Ground|地面', 'Macro Uni|宏平均 Uni', 'Strict %|严格 %', 'L', 'Drift|根漂移', 'Δ Drift|Δ 漂移', 'Jerk|急动度'],
    ['Uni %', 'Strict %|严格 %', 'L', 'Drift|根漂移', 'Val Strict %|验证严格 %', 'Val drift|验证漂移', 'LAFAN1 %', 'LAFAN1 mm', 'Ground %|地面 %', 'MD mm'],
  ];
  const desc = [
    '40 unsegmented LAFAN1 sequences (102–273 s, no 10 s resets): FlashMimic EMA sustains 61.7% fall-free and 15.8% Strict (+Strong-DR reaches 68.8% fall-free).|40 条原长轨迹（102–273 秒，无 10 秒重置）：FlashMimic EMA 无摔倒完成率 61.7%，严格完成率 15.8%（+Strong-DR 无摔倒完成率达 68.8%）。',
    'Unseen external MotionDecode library (228 clips across 4 classes): FlashMimic EMA reaches 81.4% macro fall-free (16.64 mm L, 250.3 mm drift); ground motions remain the hardest regime.|未见外部 MotionDecode（四类 228 段）：FlashMimic EMA 宏平均无摔倒 81.4%（局部误差 16.64 mm、根漂移 250.3 mm），地面动作仍是共性难点。',
    'Strict actor-disjoint split: 110,042 clips (439 actors) train vs. 12,878 clips (52 unseen actors) test, zero family overlap — 3-seed FlashMimic EMA achieves 99.94% fall-free, 94.13% Strict, and 42.0 / 42 flips.|严格按演员划分：439 人 110,042 段训练，52 未见演员 12,878 段测试，零家族重叠——三套种子 FlashMimic EMA 实现 99.94% 无摔倒率、94.13% 严格完成率与 42.0 / 42 空翻满分。',
  ];
  const rows = [D.ood.long, D.ood.external, D.ood.actor][i];
  return (
    `<p style="font-size:0.84rem">${tr(desc[i])}</p>` +
    table(
      ['Method|方法', ...headers[i]],
      rows.map((r, j) => [labels[j], ...r]),
      [i === 2 ? 3 : 7],
    )
  );
}

const refs = [
  ['SONIC', 'https://doi.org/10.1126/scirobotics.aed4592'],
  ['MimicNow', 'https://arxiv.org/abs/2612.39768'],
  ['∇Mimic', 'https://arxiv.org/abs/2610.41654'],
  ['SuperMimic-Speedrun', 'https://github.com/MetaCircleAI/supermimic-speedrun'],
  ['Uni-SuperMimic', 'https://github.com/Motphys/Uni-SuperMimic'],
  ['PartyMimic', 'https://github.com/Roboparty/PartyMimic'],
];

function buildBibtex() {
  const authorStr = D.authors
    .map((a) => {
      const parts = a.name.trim().split(/\s+/);
      const last = parts.pop();
      return `${last}, ${parts.join(' ')}`;
    })
    .join(' and ');
  const arxivUrl = (D.meta.links.arxiv || '').trim();
  const m = arxivUrl.match(/(\d{4}\.\d{4,5})/);
  if (m) {
    return `@article{cao2026flashmimic,
  title         = {${D.meta.title}},
  author        = {${authorStr}},
  journal       = {arXiv preprint arXiv:${m[1]}},
  year          = {2026},
  eprint        = {${m[1]}},
  archivePrefix = {arXiv},
  primaryClass  = {cs.RO},
  url           = {https://arxiv.org/abs/${m[1]}}
}`;
  }
  const bibUrl = D.meta.canonical_url.replace(/\/$/, '');
  return `@article{cao2026flashmimic,
  title         = {${D.meta.title}},
  author        = {${authorStr}},
  journal       = {${D.meta.bibtex_journal || 'arXiv preprint'}},
  year          = {2026},
  url           = {${bibUrl}}
}`;
}

function cite() {
  return section(
    6,
    `<div class="duo resources"><div>${cap('06　 /　 Resources|06　 /　 研究资源')}<h2>${t('Paper & code', '论文与代码')}</h2>
<h3>${t(D.meta.title, D.meta.title_zh)}</h3>
<p style="margin-top:0.55rem">${t('Paper (arXiv:2612.45543), training code, and evaluation scripts are publicly available; the verified Unitree G1 H200 1.5h EMA simulation checkpoint (actor_ema.pt, policy.onnx, and params/deploy.yaml for Sim2Sim/Viser) is hosted on HuggingFace. If you find FlashMimic useful, please cite the paper below.', '论文（arXiv:2612.45543）、训练代码与评测脚本均已公开；经核验的 Unitree G1 H200 1.5h EMA 仿真权重（actor_ema.pt、policy.onnx 与 params/deploy.yaml，适用于 Sim2Sim/Viser）已发布至 HuggingFace。若 FlashMimic 对您的研究有所帮助，欢迎引用下方 BibTeX 条目。')}</p>
<div class="res-actions">${actionButtonsHTML(false)}</div>
<div class="links">${refs.map(([name, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a>`).join('')}</div>
</div><article id="bib"><div class="spread"><h3>BibTeX</h3>${btn('Copy|复制', 'copy')}</div><pre>${buildBibtex()}</pre></article></div>`,
  );
}

/* ── Scroll-Spy for Left Sticky TOC + rAF Video Reconciler ── */
let lastCompact = window.innerWidth <= 680;
let resizeTimer;
let scrollRaf = 0;

function updateTocSpy() {
  const secs = all('main section[id]');
  if (!secs.length) return;
  let currentId = secs[0].id;
  for (const s of secs) {
    if (s.getBoundingClientRect().top <= 145) currentId = s.id;
  }
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 16) {
    currentId = secs[secs.length - 1].id;
  }
  all('#toc .toc-nav a').forEach((a) => {
    const on = a.getAttribute('href') === '#' + currentId;
    a.classList.toggle('active', on);
    if (on) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}

window.addEventListener(
  'scroll',
  () => {
    if (scrollRaf) return;
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      updateTocSpy();
      if (dialog.open || document.hidden) return;
      all('.auto').forEach((box) => {
        const vis = isElementVisible2D(box);
        const v = $('video', box);
        if (vis && !box.hold && !box.hover && (!box.onScreen || (v && v.paused && !v._wantPlay))) {
          box.onScreen = true;
          box.sync?.();
        } else if (!vis && box.onScreen) {
          box.onScreen = false;
          box.sync?.();
        }
      });
      managedVideos.forEach((v) => {
        if (!v.isConnected) return;
        const host = v.closest('details');
        if (host && !host.open) return;
        const vis = isElementVisible2D(v);
        if (vis && !v._userPaused && (!v._onScreen || (v.paused && !v._wantPlay))) {
          v._onScreen = true;
          v._sync?.();
        } else if (!vis && v._onScreen) {
          v._onScreen = false;
          v._sync?.();
        }
      });
    });
  },
  { passive: true },
);

function draw() {
  document.documentElement.lang = zh ? 'zh-CN' : 'en';
  document.title = t(D.meta.title, D.meta.title_zh);
  const topPaperUrl = (D.meta.links.paper || D.meta.links.arxiv || '').trim();
  const topArxivUrl = (D.meta.links.arxiv || '').trim();
  const topCodeUrl = (D.meta.links.code || '').trim();
  const topLinks = `<nav class="top-links" aria-label="${t('Quick links', '快捷链接')}">${
    topPaperUrl
      ? `<a class="top-link top-link-paper" href="${topPaperUrl}" target="_blank" rel="noopener noreferrer">${paperIcon}<span>${t(D.meta.links.paper_label_en, D.meta.links.paper_label_zh)}</span></a>`
      : ''
  }${
    topArxivUrl
      ? `<a class="top-link" href="${topArxivUrl}" target="_blank" rel="noopener noreferrer">${arxivIcon}<span>${t(D.meta.links.arxiv_label_en || 'arXiv', D.meta.links.arxiv_label_zh || 'arXiv 论文')}</span></a>`
      : ''
  }${
    topCodeUrl
      ? `<a class="top-link top-link-code" href="${topCodeUrl}" target="_blank" rel="noopener noreferrer">${githubIcon}<span>${t(D.meta.links.code_label_en, D.meta.links.code_label_zh)}</span></a>`
      : `<span class="top-link top-link-code top-link-disabled" aria-disabled="true" title="${t('Code will be released soon.', '代码将在不久后发布。')}">${githubIcon}<span>${t(D.meta.links.code_label_en, D.meta.links.code_label_zh)}</span></span>`
  }</nav>`;
  $('header.topbar').innerHTML = `<div class="shell-bar spread">${mark}<div class="bar">${topLinks}<button type="button" class="lang" aria-label="${t('Switch to Chinese', '切换为英文')}">${t('中文', 'EN')}</button><button type="button" class="toc-trigger" aria-expanded="false" aria-controls="toc" aria-label="${t('Contents', '目录')}">☰ ${t('Contents', '目录')}</button></div></div>`;

  $('#toc').innerHTML = `<span class="toc-label">${t('Contents', '目录')}</span><nav class="toc-nav" aria-label="${t('Page sections', '页面目录')}">${views
    .map(([id, label], i) => `<a href="#${id}"${i === 0 ? ' class="active" aria-current="location"' : ''}><span>${num(i)}</span>${tr(label)}</a>`)
    .join('')}</nav>`;
  let backdrop = $('.toc-backdrop');
  if (!backdrop) {
    backdrop = document.createElement('div');
    backdrop.className = 'toc-backdrop';
    document.body.appendChild(backdrop);
  }
  const closeToc = () => {
    $('#toc').classList.remove('open');
    backdrop.classList.remove('open');
    $('.toc-trigger')?.setAttribute('aria-expanded', 'false');
  };
  $('.toc-trigger').onclick = () => {
    const open = $('#toc').classList.toggle('open');
    backdrop.classList.toggle('open', open);
    $('.toc-trigger').setAttribute('aria-expanded', String(open));
  };
  backdrop.onclick = closeToc;
  all('#toc a').forEach((a) => (a.onclick = closeToc));
  document.onkeydown = (e) => {
    if (e.key === 'Escape') closeToc();
  };

  $('main').innerHTML = hero() + results() + method() + gallery() + robustness() + realWorld() + cite();
  $('footer').innerHTML = `<div class="shell-bar spread">${mark}<span class="colophon">${t(D.meta.subtitle_en, D.meta.subtitle_zh)}</span><a href="#overview">${t('Back to top', '回到顶部')} ↑</a></div>`;

  $('.lang').onclick = () => {
    const sec = all('section').find((e) => e.getBoundingClientRect().bottom > 90);
    const before = sec?.getBoundingClientRect().top;
    zh = !zh;
    try {
      const u = new URL(location.href);
      u.searchParams.set('lang', zh ? 'zh-CN' : 'en');
      history.replaceState({}, '', u);
    } catch {}
    draw();
    if (sec && before < 100)
      scrollBy({ top: $('#' + sec.id).getBoundingClientRect().top - before, behavior: 'instant' });
  };

  managedVideos.clear();
  hydrating.clear();
  pendingHydrate.clear();
  watcher?.disconnect();
  watcher = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
        const visible = isIntersecting && intersectionRatio >= 0.05;
        if (target.sync) {
          target.onScreen = visible && isElementVisible2D(target);
          target.sync();
        } else if (target._sync) {
          target._onScreen = visible;
          target._sync();
        }
      }),
    { threshold: [0, 0.05, 0.15] },
  );

  all('.auto').forEach(autoplay);
  setupRealGallery();
  setupGallery();

  /* Bind Seamless Custom Hero Video Player (Click-to-Fullscreen + Buffered/Chapter Scrubber + Audio UX) */
  const feature = $('#feature');
  attachControlledVideo(feature);
  const heroPlayer = $('#hero-player');
  const heroHit = $('.hero-video-hit', heroPlayer);
  const heroCtl = bindCustomPlayer(feature, $('.fm-controls-wrap', heroPlayer), {
    chapters: filmChapters,
    playerContainer: heroPlayer,
    fallbackDuration: MEDIA_CONFIG.filmDurationSec,
    hasAudio: MEDIA_CONFIG.filmHasAudio,
    onFullscreenFallback: ({ unmuted } = {}) =>
      openLightbox({
        heading: t('FlashMimic · 77 s Flagship Film', 'FlashMimic · 77 秒旗舰短片'),
        sub: '1080p 60 fps',
        base: MEDIA_CONFIG.filmBase,
        poster: MEDIA_CONFIG.filmPoster,
        wide: true,
        chapters: filmChapters,
        startTime: feature.currentTime || 0,
        durationLabel: MEDIA_CONFIG.filmDuration,
        hasAudio: MEDIA_CONFIG.filmHasAudio,
        startUnmuted: !!unmuted,
        onClose: ({ muted, currentTime }) => {
          feature.muted = muted;
          if (!muted) feature.volume = 1.0;
          if (Number.isFinite(currentTime) && currentTime > 0) feature.currentTime = currentTime;
          heroCtl.markMuteTouched();
        },
      }),
  });
  heroHit.onclick = () => heroCtl.toggleFullscreen();
  heroHit.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      heroCtl.toggleFullscreen();
    }
  };

  /* Bind Charts & Robustness Tab Suite */
  chart('frontier', dots, activeMetric);
  chart(
    'scale',
    (i) =>
      bars(
        D.scaling.map((r) => r[0] + ' h'),
        D.scaling.map((r) => r[i + 1]),
        3,
      ),
    0,
  );
  chart(
    'discount',
    (i) =>
      bars(
        D.discount_labels || D.discount.map((_, j) => '0.9' + (j + 5)),
        D.discount.map((r) => r[i]),
        1,
      ),
    3,
  );
  chart('ablation', (i) => bars(acts, D.ablation.map((r) => r[[0, 1, 2, 3, 5, 6][i]]), 0), 3);
  $('#abTable').innerHTML = table(
    ['Intervention|消融项', 'Strict %|严格 %', 'L (mm)', 'Drift (mm)|漂移 (mm)', 'Flips /42|空翻 /42', 'Pass|通过', 'Strict|严格', 'Jerk|急动度'],
    D.ablation.map((r, j) => [acts[j], ...r]),
    [0],
  );

  const robEl = $('#rob-suite');
  const robOut = $('.chart', robEl);
  const paintRob = (idx) => {
    robOut.innerHTML = renderRobustnessTab(idx);
    if (idx === 0) {
      const t2 = D.table2_stress;
      chart(
        'push-inner',
        (k) =>
          bars(
            t2.rows.map((r) => r.name),
            t2.rows.map((r) => r.values[k]),
            t2.default_bar_focus_index,
          ),
        1,
      );
    }
    if (idx === 3) chart('ood-inner', ood, 0);
  };
  bindOptions(robEl, paintRob);
  paintRob(0);

  $('.copy').onclick = async (e) => {
    const b = e.target;
    try {
      await navigator.clipboard.writeText($('pre').textContent);
      b.textContent = t('Copied', '已复制');
    } catch {
      const r = document.createRange();
      r.selectNodeContents($('pre'));
      getSelection().removeAllRanges();
      getSelection().addRange(r);
      b.textContent = t('Selected', '已选中');
    }
  };

  if (zh) {
    const walk = document.createTreeWalker($('main'), NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walk.nextNode())
      if (walk.currentNode.parentElement.closest('h2,h3,p,figcaption,.cap,summary,strong'))
        nodes.push(walk.currentNode);
    const keepRe =
      /([0-9]+(?:[.,][0-9]+)?\s?(?:小时|分钟|mm|ms|Hz|GiB|GB|kg|fps|%|s(?![a-zA-Z]))|单张\s?H200|无摔倒|零摔倒|格斗步法|世界模型|策略网络|关节误差|根漂移|机器人|控制器|动作库|平地库|清洗库|完成率|通过率|单进程|四通道|双尺度|分布式|批归一化|经验回放|动力学|强化学习|非对称|核心区间|保护绳|后空翻|无剪辑|刚体球|画廊|动作|真机|小时|分钟|策略|同一|全身|侧推|起身|单卡|双流|地形|机型|标称|扰动|延迟|归档|冻结|原生|微调|复训|收敛|权衡|折损|完成|表现|基准|源头|抑抖|插值|外扰|实拍|串联|挥杆|部署|原速|等待|静候|压轴|双机|呈现|撞击|侧倾|站立|稳健|越优|性能|反转|靠上|算力|扩展|集群|独立|公开|补全|保留|复算|实录)/g;
    for (const node of nodes) {
      const frag = document.createDocumentFragment();
      for (const part of node.data.split(keepRe).entries()) {
        if (part[0] % 2) {
          const span = document.createElement('span');
          span.className = 'keep';
          span.textContent = part[1];
          frag.append(span);
        } else frag.append(part[1]);
      }
      node.replaceWith(frag);
    }
  }
  updateTocSpy();
}

window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    all('.rail').forEach((r) => r.dispatchEvent(new Event('scroll')));
    const nowCompact = window.innerWidth <= 680;
    if (nowCompact !== lastCompact) {
      lastCompact = nowCompact;
      const out = $('#frontier .chart');
      if (out) {
        out.innerHTML = dots(activeMetric);
        bindFrontier(out, activeMetric);
      }
    }
  }, 120);
});

draw();
