const DEFAULT_API_BASE = 'https://code-for-movies-studio-api.1099893269.workers.dev';
const STORAGE_API_KEY = 'cfm_studio_api_base';
const STORAGE_HISTORY_KEY = 'cfm_studio_history_v1';

const EXAMPLES = [
  {
    id: 'example-horse-village',
    label: 'Horseback Across the Village',
    prompt: '村口阳光下，骑手阿禾牵着栗色马缓缓前行并轻抚马颈，随后切至横向跟拍她策马沿土路、草坡、浅溪涉水而过，最后驰过古石桥。',
    duration: 18,
    ratio: '16:9',
    videoSrc: 'static/studio-examples/horse-village.mp4',
    downloadName: 'horseback-village-cuts.mp4',
    storyboard: {
      title: '古村策马 · 跨景跟拍',
      style: 'Natural Sunlight · 35mm Film Realism',
      shots: [
        {
          shot_number: 1,
          start_sec: 0,
          end_sec: 8,
          shot_type: 'Wide Establishing',
          camera_move: 'Static locked-off',
          visual_summary: '村口土路阳光下，阿禾在草车旁轻抚额带月牙白斑的栗色马颈部。',
        },
        {
          shot_number: 2,
          start_sec: 8,
          end_sec: 11,
          shot_type: 'Medium Lateral Track',
          camera_move: 'Smooth right track',
          visual_summary: '切至胸口高度横向跟拍，她骑上马沿石墙土路稳步前行。',
        },
        {
          shot_number: 3,
          start_sec: 11,
          end_sec: 13,
          shot_type: 'Medium Tracking',
          camera_move: 'Breezy pan follow',
          visual_summary: '马匹踏过晴朗微风中的草坡土道，鞍具与鬃毛随动作起伏。',
        },
        {
          shot_number: 4,
          start_sec: 13,
          end_sec: 16,
          shot_type: 'Water-Level Track',
          camera_move: 'Low glide',
          visual_summary: '涉水穿过清浅阳光溪流，马蹄激起水花并维持稳定构图。',
        },
        {
          shot_number: 5,
          start_sec: 16,
          end_sec: 18,
          shot_type: 'Wide High Follow',
          camera_move: 'Arc tracking shot',
          visual_summary: '午后暖光下策马穿过古老石板桥面，完成跨场景连贯跟拍。',
        },
      ],
    },
  },
  {
    id: 'example-rainy-bus',
    label: 'Rainy Avenue & City Bus',
    prompt: '阴雨天的老邮局门口，穿酒红风衣的女子撑伞等待，快递员从前景遮挡穿行后切至门厅过肩视角看向雨街，再切对街远景视角：一辆城市公交车轰鸣驶过画面遮挡后重现她的身影。',
    duration: 20,
    ratio: '16:9',
    videoSrc: 'static/studio-examples/rainy-bus.mp4',
    downloadName: 'rainy-avenue-bus-cuts.mp4',
    storyboard: {
      title: '雨街邮局 · 遮挡切镜',
      style: 'Overcast Rain · Cool Atmospheric Cinema',
      shots: [
        {
          shot_number: 1,
          start_sec: 0,
          end_sec: 8,
          shot_type: 'Medium Foreground Pass',
          camera_move: 'Locked-off eye-level',
          visual_summary: '细雨斜落邮局门口，邮政人员从前景横向穿行完全遮挡后再次露出身穿酒红风衣的女主。',
        },
        {
          shot_number: 2,
          start_sec: 8,
          end_sec: 12,
          shot_type: 'Over-the-Shoulder',
          camera_move: 'Locked-off interior',
          visual_summary: '硬切至邮局玻璃门厅内过肩机位，女主握折叠伞面向雨中街道与红色邮筒。',
        },
        {
          shot_number: 3,
          start_sec: 12,
          end_sec: 20,
          shot_type: 'Wide Street Reverse',
          camera_move: 'Locked-off across street',
          visual_summary: '切至对街远景，一辆蓝白城市公交车从前景高速横穿全遮挡画面后，站牌下女主身影稳定重现。',
        },
      ],
    },
  },
  {
    id: 'example-bus-commute',
    label: 'Bus Window Commute',
    prompt: '正午阳光下的城市公交站，穿米色风衣的女子站在站牌旁翻看折叠地图，切至公交车内靠窗视角望向窗外掠过的站牌与街道，再切回站台近景她收起地图准备乘车。',
    duration: 10,
    ratio: '16:9',
    videoSrc: 'static/studio-examples/bus-commute.mp4',
    downloadName: 'bus-window-commute-cuts.mp4',
    storyboard: {
      title: '正午站台 · 车窗内外切镜',
      style: 'Bright Midday · Urban Naturalism',
      shots: [
        {
          shot_number: 1,
          start_sec: 0,
          end_sec: 3,
          shot_type: 'Medium Front',
          camera_move: 'Locked-off street shot',
          visual_summary: '正午阳光下，穿米色风衣斜挎黑包的女子站在公交站牌下展开地图查看。',
        },
        {
          shot_number: 2,
          start_sec: 3,
          end_sec: 7,
          shot_type: 'Interior Window POV',
          camera_move: 'Moving bus pass',
          visual_summary: '硬切进入公交车厢靠窗座位视角，车外阳光街道与金属站牌依次掠过车窗。',
        },
        {
          shot_number: 3,
          start_sec: 7,
          end_sec: 10,
          shot_type: 'Medium Return',
          camera_move: 'Locked-off curb view',
          visual_summary: '车流驶过后切回站台原机位，她依旧站在阳光下的站台台阶旁浏览地图。',
        },
      ],
    },
  },
  {
    id: 'example-misty-ferry',
    label: 'Misty Harbor Ferry',
    prompt: '薄雾清晨的江边渡口码头，旅人俯身站在湿滑木栈道上回望江面，白绿涂装的渡轮缓缓靠岸后，切至甲板正反打，男孩与旅人在白色栏杆旁交接红手套并点头告别。',
    duration: 13,
    ratio: '16:9',
    videoSrc: 'static/studio-examples/misty-ferry.mp4',
    downloadName: 'misty-harbor-ferry-cuts.mp4',
    storyboard: {
      title: '晨雾渡口 · 甲板告别',
      style: 'Misty Dawn · Natural 35mm Cinema',
      shots: [
        {
          shot_number: 1,
          start_sec: 0,
          end_sec: 3,
          shot_type: 'Low Three-Quarter',
          camera_move: 'Handheld knee-height',
          visual_summary: '湿润木栈道上，背帆布袋的林舟回头望向雾气弥漫的江面。',
        },
        {
          shot_number: 2,
          start_sec: 3,
          end_sec: 7,
          shot_type: 'Long-Lens Side',
          camera_move: 'Water-level pan',
          visual_summary: '切至水面长焦侧拍，白绿相间的老式渡轮缓缓滑入码头靠岸。',
        },
        {
          shot_number: 3,
          start_sec: 7,
          end_sec: 11,
          shot_type: 'Deck 180° Reverse',
          camera_move: 'Steady chest-level',
          visual_summary: '切至渡轮甲板白色栏杆旁，红领巾男孩接过红色手套隔栏对话。',
        },
        {
          shot_number: 4,
          start_sec: 11,
          end_sec: 13,
          shot_type: 'Tight Over-Shoulder',
          camera_move: '85mm close portrait',
          visual_summary: '切至近景特写，男孩握紧红手套坚定点头告别。',
        },
      ],
    },
  },
];

const form = document.getElementById('studio-form');
const promptInput = document.getElementById('studio-prompt');
const promptCount = document.getElementById('studio-prompt-count');
const audioToggle = document.getElementById('studio-audio');
const generateBtn = document.getElementById('studio-generate-btn');
const errorBox = document.getElementById('studio-error');

const statusBadge = document.getElementById('studio-api-badge');
const statusText = document.getElementById('studio-api-text');
const endpointInput = document.getElementById('studio-api-input');
const endpointSaveBtn = document.getElementById('studio-api-save');

const stepPlanPill = document.getElementById('studio-step-plan');
const stepRenderPill = document.getElementById('studio-step-render');
const videoFrame = document.getElementById('studio-video-frame');
const videoPlayer = document.getElementById('studio-video-player');
const placeholder = document.getElementById('studio-placeholder');
const placeholderTitle = document.getElementById('studio-placeholder-title');
const placeholderDesc = document.getElementById('studio-placeholder-desc');
const spinner = document.getElementById('studio-spinner');
const videoMeta = document.getElementById('studio-video-meta');
const downloadBtn = document.getElementById('studio-download-btn');

const storyboardWrap = document.getElementById('studio-storyboard-wrap');
const storyboardTitle = document.getElementById('studio-storyboard-title');
const storyboardStyle = document.getElementById('studio-storyboard-style');
const shotsList = document.getElementById('studio-shots-list');

const historySection = document.getElementById('studio-history-section');
const historyGrid = document.getElementById('studio-history-grid');
const examplesHost = document.getElementById('studio-examples');

let apiBase = resolveApiBase();
let activeRatio = '16:9';
let activeShots = [];
let activeAbortController = null;
let elapsedTimer = null;

function normalizeBaseUrl(raw) {
  return String(raw || '').trim().replace(/\/+$/, '');
}

function normalizePromptText(raw) {
  return String(raw || '').trim().replace(/\s+/g, ' ');
}

function resolveApiBase() {
  const params = new URLSearchParams(window.location.search);
  const fromQuery = normalizeBaseUrl(params.get('api'));
  if (fromQuery) {
    localStorage.setItem(STORAGE_API_KEY, fromQuery);
    return fromQuery;
  }
  const fromStorage = normalizeBaseUrl(localStorage.getItem(STORAGE_API_KEY));
  if (fromStorage) return fromStorage;
  return DEFAULT_API_BASE;
}

function showError(msg) {
  if (!msg) {
    errorBox.hidden = true;
    errorBox.textContent = '';
    return;
  }
  errorBox.textContent = msg;
  errorBox.hidden = false;
}

function setSteps(planState, renderState) {
  stepPlanPill.dataset.state = planState;
  stepRenderPill.dataset.state = renderState;
}

function syncRatioUI(ratio) {
  activeRatio = ratio;
  document.querySelectorAll('[data-ratio-choice]').forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.dataset.ratioChoice === ratio ? 'true' : 'false');
  });
}

async function checkHealth() {
  statusBadge.dataset.state = 'checking';
  statusText.textContent = 'Checking service…';
  try {
    const res = await fetch(`${apiBase}/api/health`);
    const data = await res.json();
    if (res.ok && data?.ok) {
      statusBadge.dataset.state = 'ok';
      statusText.textContent = 'Service Connected · ≤ 30s';
      return true;
    }
    statusBadge.dataset.state = 'error';
    statusText.textContent = 'Service Unavailable';
    return false;
  } catch {
    statusBadge.dataset.state = 'error';
    statusText.textContent = 'Service Unreachable';
    return false;
  }
}

function renderStoryboard(storyboard) {
  if (!storyboard || !Array.isArray(storyboard.shots)) {
    storyboardWrap.hidden = true;
    activeShots = [];
    shotsList.replaceChildren();
    return;
  }
  activeShots = storyboard.shots;
  storyboardTitle.textContent = storyboard.title || 'Shot Cut Plan';
  storyboardStyle.textContent = storyboard.style || '';
  shotsList.replaceChildren();

  storyboard.shots.forEach((shot) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'studio-shot-card';
    btn.dataset.startSec = String(shot.start_sec ?? 0);
    btn.dataset.endSec = String(shot.end_sec ?? 0);

    const top = document.createElement('div');
    top.className = 'studio-shot-top';

    const time = document.createElement('span');
    time.className = 'studio-shot-time';
    time.textContent = `${shot.start_sec}s – ${shot.end_sec}s`;

    const kind = document.createElement('span');
    kind.className = 'studio-shot-type';
    kind.textContent = `Shot ${shot.shot_number} · ${shot.shot_type || 'Cut'}`;

    const move = document.createElement('span');
    move.className = 'studio-shot-move';
    move.textContent = shot.camera_move ? `· ${shot.camera_move}` : '';

    top.append(time, kind, move);

    const desc = document.createElement('p');
    desc.className = 'studio-shot-desc';
    desc.textContent = shot.visual_summary || '';

    btn.append(top, desc);
    btn.addEventListener('click', () => {
      if (!videoPlayer.hidden && Number.isFinite(Number(shot.start_sec))) {
        videoPlayer.currentTime = Number(shot.start_sec);
        videoPlayer.play().catch(() => {});
      }
    });
    shotsList.append(btn);
  });
  storyboardWrap.hidden = false;
}

function highlightActiveShot() {
  if (videoPlayer.hidden || !activeShots.length) return;
  const t = videoPlayer.currentTime;
  const cards = shotsList.querySelectorAll('.studio-shot-card');
  cards.forEach((card) => {
    const s = Number(card.dataset.startSec);
    const e = Number(card.dataset.endSec);
    const active = t >= s && (t < e || e === activeShots.at(-1).end_sec && t >= s);
    card.classList.toggle('is-active', active);
  });
}

function showVideoResult(entry) {
  const fullVideoUrl = entry.videoSrc
    ? entry.videoSrc
    : `${apiBase}/api/tasks/${encodeURIComponent(entry.task_id)}/video`;
  const downloadHref = entry.videoSrc
    ? entry.videoSrc
    : `${fullVideoUrl}?download=1`;

  videoFrame.dataset.ratio = entry.ratio || '16:9';
  spinner.hidden = true;
  placeholder.hidden = true;
  videoPlayer.hidden = false;
  videoPlayer.src = fullVideoUrl;
  videoPlayer.load();
  downloadBtn.href = downloadHref;
  downloadBtn.download = entry.downloadName || `code-for-movies-${entry.task_id || 'clip'}.mp4`;
  downloadBtn.hidden = false;
  const shotsCount = entry.storyboard?.shots?.length || 1;
  videoMeta.textContent = `${entry.duration || 12}s · ${entry.ratio || '16:9'} · ${shotsCount} cuts · Ready`;
  renderStoryboard(entry.storyboard);
  setSteps('done', 'done');
}

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_HISTORY_KEY);
    const parsed = JSON.parse(raw || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveToHistory(entry) {
  const key = entry.videoSrc ? entry.id : entry.task_id;
  const list = loadHistory().filter((item) => (item.videoSrc ? item.id : item.task_id) !== key);
  list.unshift(entry);
  localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(list.slice(0, 12)));
  renderHistory();
}

function renderHistory() {
  const items = loadHistory();
  if (!items.length) {
    historySection.hidden = true;
    historyGrid.replaceChildren();
    return;
  }
  historyGrid.replaceChildren();
  items.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'studio-history-item';

    const title = document.createElement('strong');
    title.textContent = item.storyboard?.title || item.prompt || item.task_id || item.label;

    const meta = document.createElement('span');
    meta.textContent = `${item.duration}s · ${item.ratio} · ${item.storyboard?.shots?.length || 0} cuts`;

    btn.append(title, meta);
    btn.addEventListener('click', () => {
      showError('');
      showVideoResult(item);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    historyGrid.append(btn);
  });
  historySection.hidden = false;
}

function stopActiveTask() {
  if (activeAbortController) {
    activeAbortController.abort();
    activeAbortController = null;
  }
  if (elapsedTimer) {
    clearInterval(elapsedTimer);
    elapsedTimer = null;
  }
}

function abortableSleep(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new DOMException('Aborted', 'AbortError'));
      },
      { once: true }
    );
  });
}

async function runExamplePreview(example, signal) {
  await abortableSleep(1500, signal);
  renderStoryboard(example.storyboard);
  setSteps('done', 'active');
  generateBtn.textContent = 'Generating Video…';
  placeholderTitle.textContent = 'Generating Multi-Shot Video';

  const countdown = [
    { waitMs: 900, text: 'About 10s left' },
    { waitMs: 900, text: 'About 9s left' },
    { waitMs: 900, text: 'About 8s left' },
    { waitMs: 900, text: 'About 7s left' },
    { waitMs: 900, text: 'About 6s left' },
    { waitMs: 900, text: 'About 5s left' },
    { waitMs: 900, text: 'About 4s left' },
    { waitMs: 650, text: 'About 3s left' },
    { waitMs: 550, text: 'Finalizing video…' },
  ];

  for (const tick of countdown) {
    placeholderDesc.textContent = `${tick.text} · Synthesizing ${example.storyboard.shots.length} cuts (${example.duration}s)…`;
    videoMeta.textContent = `${example.duration}s · ${example.ratio} · ${tick.text}`;
    await abortableSleep(tick.waitMs, signal);
  }

  const completed = {
    id: example.id,
    label: example.label,
    prompt: example.prompt,
    duration: example.duration,
    ratio: example.ratio,
    videoSrc: example.videoSrc,
    downloadName: example.downloadName,
    storyboard: example.storyboard,
    status: 'succeeded',
  };
  saveToHistory(completed);
  showVideoResult(completed);
}

async function pollTaskUntilDone(taskData, signal) {
  const startTime = Date.now();
  const updateWaitText = () => {
    const sec = Math.floor((Date.now() - startTime) / 1000);
    const estTotal = Math.max(45, (taskData.duration || 12) * 5 + 30);
    const rem = Math.max(5, Math.ceil((estTotal - sec) / 5) * 5);
    const label = sec < 15 ? `About ${rem}s left` : `${sec}s elapsed`;
    videoMeta.textContent = `${taskData.duration}s · ${taskData.ratio} · ${label}`;
    placeholderDesc.textContent = `${label} · Synthesizing planned multi-shot clip (${taskData.duration}s)…`;
  };
  updateWaitText();
  elapsedTimer = setInterval(updateWaitText, 1000);

  try {
    while (!signal.aborted) {
      await abortableSleep(3000, signal);
      const res = await fetch(`${apiBase}/api/tasks/${encodeURIComponent(taskData.task_id)}`, { signal });
      const statusJson = await res.json();
      if (!res.ok) {
        throw new Error(statusJson?.error || `Status check failed (${res.status})`);
      }

      if (statusJson.status === 'succeeded') {
        if (elapsedTimer) {
          clearInterval(elapsedTimer);
          elapsedTimer = null;
        }
        const completed = {
          ...taskData,
          status: 'succeeded',
        };
        saveToHistory(completed);
        showVideoResult(completed);
        return;
      }

      if (statusJson.status === 'failed' || statusJson.status === 'cancelled') {
        throw new Error(statusJson.error || 'Video generation did not succeed.');
      }
    }
  } finally {
    if (elapsedTimer) {
      clearInterval(elapsedTimer);
      elapsedTimer = null;
    }
  }
}

async function handleSubmit(event) {
  event.preventDefault();
  showError('');

  const prompt = promptInput.value.trim();
  if (!prompt) {
    showError('Please enter a prompt before generating.');
    promptInput.focus();
    return;
  }

  stopActiveTask();
  activeAbortController = new AbortController();
  const { signal } = activeAbortController;

  generateBtn.disabled = true;
  generateBtn.textContent = 'Planning Shot Cuts…';

  videoPlayer.hidden = true;
  videoPlayer.removeAttribute('src');
  downloadBtn.hidden = true;
  placeholder.hidden = false;
  spinner.hidden = false;
  videoFrame.dataset.ratio = activeRatio;
  placeholderTitle.textContent = 'Planning Cinematic Cuts';
  placeholderDesc.textContent = 'Our director is planning shot transitions, timing (≤ 30s), and continuity cues…';
  videoMeta.textContent = `${activeRatio} · Planning cuts & duration…`;
  setSteps('active', 'pending');
  storyboardWrap.hidden = true;

  const normPrompt = normalizePromptText(prompt);
  const matchedExample = activeRatio === '16:9'
    ? EXAMPLES.find((ex) => normalizePromptText(ex.prompt) === normPrompt)
    : null;

  try {
    if (matchedExample) {
      await runExamplePreview(matchedExample, signal);
      return;
    }

    const res = await fetch(`${apiBase}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal,
      body: JSON.stringify({
        prompt,
        ratio: activeRatio,
        generate_audio: Boolean(audioToggle.checked),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data?.error || `Generation request failed (${res.status})`);
    }

    renderStoryboard(data.storyboard);
    setSteps('done', 'active');
    generateBtn.textContent = 'Generating Video…';
    placeholderTitle.textContent = 'Generating Multi-Shot Video';

    await pollTaskUntilDone(
      {
        task_id: data.task_id,
        prompt,
        duration: data.duration,
        ratio: data.ratio || activeRatio,
        storyboard: data.storyboard,
      },
      signal
    );
  } catch (err) {
    if (err?.name !== 'AbortError') {
      spinner.hidden = true;
      placeholder.hidden = false;
      placeholderTitle.textContent = 'Generation Interrupted';
      placeholderDesc.textContent = err?.message || 'Unable to complete generation.';
      setSteps('idle', 'idle');
      showError(err?.message || 'Unable to generate video.');
    }
  } finally {
    generateBtn.disabled = false;
    generateBtn.textContent = 'Generate Video';
  }
}

function init() {
  endpointInput.value = apiBase;
  syncRatioUI(activeRatio);
  promptCount.textContent = `${promptInput.value.length} / 2000`;

  EXAMPLES.forEach((ex) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'studio-example-chip';
    chip.textContent = ex.label;
    chip.addEventListener('click', () => {
      promptInput.value = ex.prompt;
      promptCount.textContent = `${promptInput.value.length} / 2000`;
      syncRatioUI(ex.ratio);
      showError('');
    });
    examplesHost.append(chip);
  });

  promptInput.addEventListener('input', () => {
    promptCount.textContent = `${promptInput.value.length} / 2000`;
  });

  document.querySelectorAll('[data-ratio-choice]').forEach((btn) => {
    btn.addEventListener('click', () => syncRatioUI(btn.dataset.ratioChoice));
  });

  endpointSaveBtn.addEventListener('click', () => {
    const next = normalizeBaseUrl(endpointInput.value) || DEFAULT_API_BASE;
    apiBase = next;
    endpointInput.value = next;
    localStorage.setItem(STORAGE_API_KEY, next);
    checkHealth();
  });

  videoPlayer.addEventListener('timeupdate', highlightActiveShot);
  form.addEventListener('submit', handleSubmit);

  renderHistory();
  checkHealth();
}

init();
