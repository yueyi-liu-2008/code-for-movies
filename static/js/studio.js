const DEFAULT_API_BASE = 'https://code-for-movies-studio-api.1099893269.workers.dev';
const STORAGE_API_KEY = 'cfm_studio_api_base';
const STORAGE_HISTORY_KEY = 'cfm_studio_history_v1';

const EXAMPLES = [
  {
    label: 'Neon Rain Alley',
    prompt: '黄昏雨后的霓虹小巷，一只橘猫跃上湿漉漉的木箱回头凝视镜头，镜头切换至地面积水倒映五彩霓虹与缓缓走过的行人剪影。',
    duration: 8,
    ratio: '16:9',
  },
  {
    label: 'Alpine Espresso Bar',
    prompt: 'Morning sunlight streams into a quiet wooden alpine cafe. Wide shot as steam rises from a copper espresso machine, cutting to a close-up of latte art poured beside frost-rimmed windows overlooking snowy peaks.',
    duration: 12,
    ratio: '16:9',
  },
  {
    label: 'Ocean Lighthouse Dusk',
    prompt: '暴风雨前夕的海岸悬崖，灯塔光束划破蓝调暮色，远景海浪拍打礁石后切镜进入暖黄色值班室内，老守塔人擦拭望远镜镜片。',
    duration: 16,
    ratio: '16:9',
  },
  {
    label: 'Paper Lantern Courtyard',
    prompt: '秋夜古宅庭院落叶轻飘，镜头从红灯笼摇下切至石桌茶壶热气袅袅，再切远景檐角明月升起。',
    duration: 12,
    ratio: '16:9',
  },
];

const form = document.getElementById('studio-form');
const promptInput = document.getElementById('studio-prompt');
const promptCount = document.getElementById('studio-prompt-count');
const durationRange = document.getElementById('studio-duration');
const durationValue = document.getElementById('studio-duration-value');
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
let pollController = null;
let elapsedTimer = null;

function normalizeBaseUrl(raw) {
  return String(raw || '').trim().replace(/\/+$/, '');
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

function clampDuration(val) {
  const n = Math.round(Number(val) || 12);
  return Math.max(4, Math.min(30, n));
}

function syncDurationUI(val) {
  const sec = clampDuration(val);
  durationRange.value = String(sec);
  durationValue.textContent = `${sec}s`;
  document.querySelectorAll('[data-duration-preset]').forEach((btn) => {
    btn.setAttribute('aria-pressed', Number(btn.dataset.durationPreset) === sec ? 'true' : 'false');
  });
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

function showVideoResult(task) {
  const fullVideoUrl = `${apiBase}/api/tasks/${encodeURIComponent(task.task_id)}/video`;
  videoFrame.dataset.ratio = task.ratio || '16:9';
  spinner.hidden = true;
  placeholder.hidden = true;
  videoPlayer.hidden = false;
  videoPlayer.src = fullVideoUrl;
  videoPlayer.load();
  downloadBtn.href = `${fullVideoUrl}?download=1`;
  downloadBtn.hidden = false;
  const shotsCount = task.storyboard?.shots?.length || 1;
  videoMeta.textContent = `${task.duration || 12}s · ${task.ratio || '16:9'} · ${shotsCount} cuts · Ready`;
  renderStoryboard(task.storyboard);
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
  const list = loadHistory().filter((item) => item.task_id !== entry.task_id);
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
    title.textContent = item.storyboard?.title || item.prompt || item.task_id;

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

function stopActivePolling() {
  if (pollController) {
    pollController.abort();
    pollController = null;
  }
  if (elapsedTimer) {
    clearInterval(elapsedTimer);
    elapsedTimer = null;
  }
}

async function pollTaskUntilDone(taskData) {
  stopActivePolling();
  pollController = new AbortController();
  const { signal } = pollController;
  const startTime = Date.now();

  const updateWaitText = () => {
    const sec = Math.floor((Date.now() - startTime) / 1000);
    videoMeta.textContent = `${taskData.duration}s · ${taskData.ratio} · Rendering scene (${sec}s elapsed)`;
  };
  updateWaitText();
  elapsedTimer = setInterval(updateWaitText, 1000);

  try {
    while (!signal.aborted) {
      await new Promise((resolve, reject) => {
        const timer = setTimeout(resolve, 3000);
        signal.addEventListener('abort', () => {
          clearTimeout(timer);
          reject(new DOMException('Aborted', 'AbortError'));
        }, { once: true });
      });

      const res = await fetch(`${apiBase}/api/tasks/${encodeURIComponent(taskData.task_id)}`, { signal });
      const statusJson = await res.json();
      if (!res.ok) {
        throw new Error(statusJson?.error || `Status check failed (${res.status})`);
      }

      if (statusJson.status === 'succeeded') {
        stopActivePolling();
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
  const duration = clampDuration(durationRange.value);
  syncDurationUI(duration);

  stopActivePolling();
  generateBtn.disabled = true;
  generateBtn.textContent = 'Planning Shot Cuts…';

  videoPlayer.hidden = true;
  videoPlayer.removeAttribute('src');
  downloadBtn.hidden = true;
  placeholder.hidden = false;
  spinner.hidden = false;
  videoFrame.dataset.ratio = activeRatio;
  placeholderTitle.textContent = 'Planning Cinematic Cuts';
  placeholderDesc.textContent = 'Our language model director is structuring shot transitions and continuity cues…';
  videoMeta.textContent = `${duration}s · ${activeRatio} · Planning cuts`;
  setSteps('active', 'pending');
  storyboardWrap.hidden = true;

  try {
    const res = await fetch(`${apiBase}/api/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt,
        duration,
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
    placeholderDesc.textContent = 'Synthesizing the planned shots cleanly in one pass. You can inspect each cut below.';

    await pollTaskUntilDone({
      task_id: data.task_id,
      prompt,
      duration: data.duration || duration,
      ratio: data.ratio || activeRatio,
      storyboard: data.storyboard,
    });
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
  syncDurationUI(durationRange.value);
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
      syncDurationUI(ex.duration);
      syncRatioUI(ex.ratio);
    });
    examplesHost.append(chip);
  });

  promptInput.addEventListener('input', () => {
    promptCount.textContent = `${promptInput.value.length} / 2000`;
  });

  durationRange.addEventListener('input', () => syncDurationUI(durationRange.value));

  document.querySelectorAll('[data-duration-preset]').forEach((btn) => {
    btn.addEventListener('click', () => syncDurationUI(btn.dataset.durationPreset));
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
