const PAGE_SIZE = 48;
let allTracks = [];
let filtered = [];
let currentPage = 1;
let selectedCueId = null;
let playingCueId = null;
let lastNonM00CueId = null;

const audioEl = document.getElementById('audioEl');
const trackGrid = document.getElementById('trackGrid');
const detailPane = document.getElementById('detailPane');
const statsPill = document.getElementById('statsPill');
const resultCount = document.getElementById('resultCount');

const searchInput = document.getElementById('searchInput');
const typeFilter = document.getElementById('typeFilter');
const phaseFilter = document.getElementById('phaseFilter');
const familyFilter = document.getElementById('familyFilter');
const identityFilter = document.getElementById('identityFilter');
const variantFilter = document.getElementById('variantFilter');
const intensityFilter = document.getElementById('intensityFilter');
const playableOnly = document.getElementById('playableOnly');

const playerCueId = document.getElementById('playerCueId');
const playerTitle = document.getElementById('playerTitle');
const playerSub = document.getElementById('playerSub');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const loopBtn = document.getElementById('loopBtn');
const seekBar = document.getElementById('seekBar');
const timeCurrent = document.getElementById('timeCurrent');
const timeDuration = document.getElementById('timeDuration');
const volBar = document.getElementById('volBar');
const playerDlBtn = document.getElementById('playerDlBtn');

function fmtTime(sec) {
  if (!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

async function init() {
  const res = await fetch('data/catalog_1000.json?v=1000');
  allTracks = await res.json();

  const readyCount = allTracks.filter(t => t.audio_url).length;
  statsPill.textContent = `${readyCount.toLocaleString()} / ${allTracks.length.toLocaleString()} Tracks Live`;

  // Populate dynamic filters
  const families = [...new Set(allTracks.map(t => t.family_id))].sort();
  families.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f; opt.textContent = f;
    familyFilter.appendChild(opt);
  });

  const variants = [...new Set(allTracks.map(t => t.variant))].sort();
  variants.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v; opt.textContent = v;
    variantFilter.appendChild(opt);
  });

  applyFilters();
  if (allTracks[0]) selectTrack(allTracks[0].cue_id);
}

function applyFilters() {
  const q = searchInput.value.trim().toLowerCase();
  const tp = typeFilter.value;
  const ph = phaseFilter.value;
  const fam = familyFilter.value;
  const idl = identityFilter.value;
  const vr = variantFilter.value;
  const intv = intensityFilter.value;
  const onlyPlayable = playableOnly.checked;

  filtered = allTracks.filter(t => {
    if (onlyPlayable && !t.audio_url) return false;
    if (tp !== 'ALL' && t.type !== tp) return false;
    if (ph !== 'ALL' && t.phase !== ph) return false;
    if (fam !== 'ALL' && t.family_id !== fam) return false;
    if (idl !== 'ALL' && t.identity_level !== idl) return false;
    if (vr !== 'ALL' && t.variant !== vr) return false;
    if (intv !== 'ALL' && String(t.intensity) !== intv) return false;
    if (q) {
      const hay = `${t.cue_id} ${t.name_ko} ${t.name_en} ${t.family_id} ${t.variant} ${t.scene_use} ${t.prompt_en}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  currentPage = 1;
  renderList();
}

function renderPagination(el, totalPages) {
  el.innerHTML = '';
  if (totalPages <= 1) return;
  const addBtn = (label, page, disabled = false, active = false) => {
    const b = document.createElement('button');
    b.className = 'page-btn' + (active ? ' active' : '');
    b.textContent = label;
    b.disabled = disabled;
    b.onclick = () => { currentPage = page; renderList(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    el.appendChild(b);
  };
  addBtn('‹', currentPage - 1, currentPage === 1);
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);
  if (start > 1) addBtn('1', 1);
  for (let p = start; p <= end; p++) addBtn(String(p), p, false, p === currentPage);
  if (end < totalPages) addBtn(String(totalPages), totalPages);
  addBtn('›', currentPage + 1, currentPage === totalPages);
}

function renderList() {
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const slice = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  resultCount.textContent = `Showing ${slice.length} of ${filtered.length.toLocaleString()} matching cues`;
  renderPagination(document.getElementById('paginationTop'), totalPages);
  renderPagination(document.getElementById('paginationBottom'), totalPages);

  trackGrid.innerHTML = '';
  for (const t of slice) {
    const card = document.createElement('div');
    card.className = 'track-card' +
      (t.cue_id === selectedCueId ? ' selected' : '') +
      (t.cue_id === playingCueId ? ' playing' : '');
    card.onclick = () => selectTrack(t.cue_id);

    const isReady = Boolean(t.audio_url);
    card.innerHTML = `
      <div class="card-top">
        <span class="cue-id">${t.cue_id} · ${t.variant}</span>
        <div class="badges">
          <span class="badge">${t.phase}</span>
          <span class="badge ${t.identity_level}">${t.identity_level}</span>
          <span class="badge">L${t.intensity}</span>
          <span class="badge ${isReady ? 'ready' : 'planned'}">${isReady ? 'READY' : 'PLANNED'}</span>
        </div>
      </div>
      <div class="card-title-ko">${t.name_ko}</div>
      <div class="card-title-en">${t.name_en}</div>
      <div class="card-scene">${t.scene_use}</div>
      <div class="card-bottom">
        <span class="family-tag">${t.family_id}</span>
        <button class="card-play-btn" ${isReady ? '' : 'disabled'} title="${isReady ? 'Play' : 'Not yet generated'}">
          ${t.cue_id === playingCueId && !audioEl.paused ? '⏸' : '▶'}
        </button>
      </div>
    `;
    const playBtn = card.querySelector('.card-play-btn');
    playBtn.onclick = (e) => {
      e.stopPropagation();
      if (!isReady) return;
      if (playingCueId === t.cue_id && !audioEl.paused) {
        audioEl.pause();
      } else {
        playTrack(t.cue_id);
      }
      selectTrack(t.cue_id);
    };
    trackGrid.appendChild(card);
  }
}

function selectTrack(cueId) {
  selectedCueId = cueId;
  const t = allTracks.find(x => x.cue_id === cueId);
  if (!t) return;

  detailPane.innerHTML = `
    <div class="detail-header">
      <div class="badges">
        <span class="cue-id">${t.cue_id}</span>
        <span class="badge">${t.phase}</span>
        <span class="badge">${t.type}</span>
        <span class="badge ${t.identity_level}">${t.identity_level}</span>
        <span class="badge">${t.variant}</span>
        <span class="badge">Intensity ${t.intensity}/5</span>
      </div>
      <h2>${t.name_ko}</h2>
      <div class="card-title-en">${t.name_en}</div>
    </div>

    <div class="detail-meta-grid">
      <div class="meta-box"><div class="meta-label">Family</div><div class="meta-val">${t.family_id}</div></div>
      <div class="meta-box"><div class="meta-label">Target Duration</div><div class="meta-val">${t.target_duration}</div></div>
      <div class="meta-box"><div class="meta-label">Master Version</div><div class="meta-val">${t.master_version}</div></div>
      <div class="meta-box"><div class="meta-label">Rights Path</div><div class="meta-val">${t.rights_status}</div></div>
    </div>

    <div class="detail-section">
      <h4>Scene Use & Narrative Role</h4>
      <p class="detail-text">${t.scene_use}</p>
    </div>

    <div class="detail-section">
      <h4>Emotional Arc</h4>
      <p class="detail-text">${t.emotional_arc}</p>
    </div>

    <div class="detail-section">
      <h4>Avoid Use</h4>
      <p class="detail-text">${t.avoid_use}</p>
    </div>

    <div class="detail-section">
      <h4>Generation Prompt (Emotion-Only, Masterplan Compliant)</h4>
      <div class="prompt-box">${t.prompt_en}</div>
    </div>

    <div class="detail-actions">
      ${t.audio_url ? `<button class="btn btn-gold" id="detailPlayBtn">▶ Play Track</button>` : ''}
      ${t.audio_url ? `<a class="btn" href="${t.audio_url}" download="${t.cue_id}_${t.variant}.m4a" target="_blank" rel="noopener">⬇ Download M4A</a>` : ''}
      ${t.song_url ? `<a class="btn btn-ghost" href="${t.song_url}" target="_blank" rel="noopener">↗ Flow Music</a>` : ''}
      <button class="btn btn-ghost" id="copyPromptBtn">📋 Copy Prompt</button>
    </div>
  `;

  const dp = document.getElementById('detailPlayBtn');
  if (dp) dp.onclick = () => playTrack(t.cue_id);
  document.getElementById('copyPromptBtn').onclick = async () => {
    await navigator.clipboard.writeText(t.prompt_en);
    const btn = document.getElementById('copyPromptBtn');
    btn.textContent = '✓ Copied';
    setTimeout(() => btn.textContent = '📋 Copy Prompt', 1500);
  };
  renderList();
}

function playTrack(cueId) {
  const t = allTracks.find(x => x.cue_id === cueId);
  if (!t || !t.audio_url) return;
  if (cueId !== 'C001') lastNonM00CueId = cueId;
  playingCueId = cueId;
  playerCueId.textContent = t.cue_id;
  playerTitle.textContent = `${t.name_ko} (${t.name_en})`;
  playerSub.textContent = `${t.family_id} · ${t.variant} · ${t.identity_level} · Intensity ${t.intensity}`;
  playerDlBtn.href = t.audio_url;
  playerDlBtn.download = `HDG_${t.cue_id}_${t.variant}_${t.identity_level}_L${t.intensity}.m4a`;

  if (audioEl.src !== t.audio_url) {
    audioEl.src = t.audio_url;
  }
  audioEl.play();
  playPauseBtn.textContent = '⏸';
  renderList();
}

audioEl.addEventListener('timeupdate', () => {
  timeCurrent.textContent = fmtTime(audioEl.currentTime);
  if (audioEl.duration) {
    seekBar.value = (audioEl.currentTime / audioEl.duration) * 100;
  }
});
audioEl.addEventListener('loadedmetadata', () => {
  timeDuration.textContent = fmtTime(audioEl.duration);
});
audioEl.addEventListener('play', () => { playPauseBtn.textContent = '⏸'; renderList(); });
audioEl.addEventListener('pause', () => { playPauseBtn.textContent = '▶'; renderList(); });
audioEl.addEventListener('ended', () => {
  if (!audioEl.loop) stepTrack(1);
});

seekBar.oninput = () => {
  if (audioEl.duration) audioEl.currentTime = (seekBar.value / 100) * audioEl.duration;
};
volBar.oninput = () => { audioEl.volume = Number(volBar.value); };
audioEl.volume = 0.85;

playPauseBtn.onclick = () => {
  if (!audioEl.src && filtered.length) {
    const firstPlayable = filtered.find(x => x.audio_url);
    if (firstPlayable) playTrack(firstPlayable.cue_id);
    return;
  }
  if (audioEl.paused) audioEl.play(); else audioEl.pause();
};

loopBtn.onclick = () => {
  audioEl.loop = !audioEl.loop;
  loopBtn.classList.toggle('active', audioEl.loop);
};

function stepTrack(delta) {
  const playable = filtered.filter(x => x.audio_url);
  if (!playable.length) return;
  const idx = playable.findIndex(x => x.cue_id === playingCueId);
  const next = playable[(idx + delta + playable.length) % playable.length];
  if (next) { playTrack(next.cue_id); selectTrack(next.cue_id); }
}
prevBtn.onclick = () => stepTrack(-1);
nextBtn.onclick = () => stepTrack(1);

document.getElementById('playM00Btn').onclick = () => { playTrack('C001'); selectTrack('C001'); };
document.getElementById('abM00Btn').onclick = () => {
  if (playingCueId === 'C001' && lastNonM00CueId) {
    playTrack(lastNonM00CueId);
  } else {
    playTrack('C001');
  }
};

[searchInput, typeFilter, phaseFilter, familyFilter, identityFilter, variantFilter, intensityFilter, playableOnly].forEach(el => {
  el.addEventListener('input', applyFilters);
  el.addEventListener('change', applyFilters);
});

document.getElementById('resetFiltersBtn').onclick = () => {
  searchInput.value = '';
  typeFilter.value = 'ALL';
  phaseFilter.value = 'ALL';
  familyFilter.value = 'ALL';
  identityFilter.value = 'ALL';
  variantFilter.value = 'ALL';
  intensityFilter.value = 'ALL';
  playableOnly.checked = true;
  applyFilters();
};

init();
