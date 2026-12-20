import {
  PLATFORM_META,
  BUILD_DEPTHS,
  CATEGORIES,
  MOCKUP_STYLES,
  estimateBuildTime,
  getSubCategoryLabel,
  analyzeSeed,
  pickIdea,
  remixPalette,
  generateLiveAiIdea
} from './ideas.js';
import { compileScript, roadmapToMarkdown, slugify } from './scriptBuilder.js';
import {
  renderSelectedMockupOptions,
  startHeroMotion,
  setHeroMotionScene,
  startWorkspaceMotion,
  stopWorkspaceMotion
} from './mockupRenderer.js';
import { buildZipBlob } from './zipBuilder.js';

const STORAGE_VAULT = 'forgekit_vault_v2';
const STORAGE_LIVE_AI = 'forgekit_live_ai_v2';

const state = {
  selectedPlatforms: new Set(['web']),
  depth: 'mid-range',
  mainCategory: 'autonomous',
  subCategory: '',
  selectedStyles: new Set(['editorial', 'bento', 'swiss', 'immersive']),
  preferredStyle: 'editorial',
  seed: '',

  currentIdea: null,
  currentPlatforms: [],
  currentDepth: 'mid-range',
  currentStyles: [],
  currentCompiled: null,
  currentMockups: [],

  compression: 'terse',
  agentPreset: 'generic',
  includeImageRefs: true,
  includeSelfVerify: true,
  roadmapChecks: {},
  recentNames: new Set(),
  vault: [],
  activeLightboxItem: null,
  heroSceneIdx: 0,

  liveAi: { enabled: false, provider: 'gemini', apiKey: '', model: 'gemini-2.5-flash' }
};

const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_VAULT);
    if (raw) state.vault = JSON.parse(raw);
  } catch { /* ignore */ }
  try {
    const ai = localStorage.getItem(STORAGE_LIVE_AI);
    if (ai) state.liveAi = { ...state.liveAi, ...JSON.parse(ai) };
  } catch { /* ignore */ }
  $('vaultCount').textContent = String(state.vault.length);
  updateLiveAiDot();
}

function saveVault() {
  try { localStorage.setItem(STORAGE_VAULT, JSON.stringify(state.vault.slice(0, 30))); } catch { /* ignore */ }
  $('vaultCount').textContent = String(state.vault.length);
}

function updateLiveAiDot() {
  const on = state.liveAi.enabled && (state.liveAi.provider === 'ollama' || Boolean(state.liveAi.apiKey));
  $('liveAiDot').classList.toggle('on', on);
}

function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  $('toastStack').appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transition = 'opacity 0.22s ease';
    setTimeout(() => el.remove(), 240);
  }, 2500);
}

async function copyText(text, msg = 'Copied to clipboard') {
  try {
    await navigator.clipboard.writeText(text);
    toast(msg);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    toast(msg);
  }
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function copyPngBlob(blob) {
  try {
    if (navigator.clipboard && window.ClipboardItem) {
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      toast('PNG copied to clipboard!');
      return;
    }
    throw new Error('unsupported');
  } catch {
    toast('Use Download PNG or Export Kit (.zip) to save this image.');
  }
}

// === ANIMATED TAB SLIDER ===
function positionTabIndicator() {
  const active = document.querySelector('.tab.active');
  const ind = $('tabIndicator');
  if (!active || !ind) return;
  ind.style.width = `${active.offsetWidth}px`;
  ind.style.transform = `translateX(${active.offsetLeft - 5}px)`;
}

function switchTab(tabId) {
  document.querySelectorAll('.tab').forEach((btn) => {
    const on = btn.dataset.tab === tabId;
    btn.classList.toggle('active', on);
    btn.setAttribute('aria-selected', String(on));
  });
  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('active', panel.id === `tab-${tabId}`);
  });
  requestAnimationFrame(positionTabIndicator);
}

// === HERO LIVE MOTION ===
function initHeroShowcase() {
  startHeroMotion($('heroMotionCanvas'));
  const chips = document.querySelectorAll('[data-hero-scene]');
  const setScene = (idx) => {
    state.heroSceneIdx = idx;
    setHeroMotionScene(idx);
    chips.forEach((c) => c.classList.toggle('active', Number(c.dataset.heroScene) === idx));
  };
  chips.forEach((c) => c.addEventListener('click', () => setScene(Number(c.dataset.heroScene))));
  setInterval(() => {
    if (!$('heroSection').classList.contains('hidden')) {
      setScene((state.heroSceneIdx + 1) % 3);
    }
  }, 4600);
}

// === CONFIGURE MODAL ===
function openModal(presetCategory = null) {
  if (presetCategory) {
    state.mainCategory = presetCategory;
    state.subCategory = '';
  }
  $('platformError').classList.add('hidden');
  syncModalUI();
  $('platformModal').classList.remove('hidden');
}

function closeModal() {
  $('platformModal').classList.add('hidden');
}

function renderSubCategories() {
  const wrap = $('subCatWrap');
  const grid = $('subCatGrid');
  if (state.mainCategory === 'autonomous') {
    wrap.classList.add('hidden');
    return;
  }
  wrap.classList.remove('hidden');
  const catObj = CATEGORIES[state.mainCategory];
  $('subCatHeading').textContent = `${catObj.label} Subcategory (optional — leave blank for AI pick)`;
  const pills = [
    `<button type="button" class="subcat-pill ${state.subCategory === '' ? 'active' : ''}" data-subcat="">Any ${catObj.label.slice(0, -1)}</button>`,
    ...catObj.subcategories.map(
      (s) => `<button type="button" class="subcat-pill ${state.subCategory === s.id ? 'active' : ''}" data-subcat="${s.id}">${escapeHtml(s.label)}</button>`
    )
  ];
  grid.innerHTML = pills.join('');
}

function syncModalUI() {
  // Platforms
  document.querySelectorAll('.platform-card').forEach((card) => {
    const on = state.selectedPlatforms.has(card.dataset.platform);
    card.classList.toggle('selected', on);
    card.setAttribute('aria-pressed', String(on));
  });

  // Depth
  document.querySelectorAll('.depth-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.depth === state.depth);
  });

  // Main Category
  document.querySelectorAll('#mainCatGroup .seg-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.maincat === state.mainCategory);
  });
  renderSubCategories();

  // Mockup styles
  document.querySelectorAll('#mockupStyleGroup .style-opt').forEach((btn) => {
    btn.classList.toggle('selected', state.selectedStyles.has(btn.dataset.style));
  });
  const styleCount = state.selectedStyles.size;
  $('optCountHint').textContent = `${styleCount} option${styleCount === 1 ? '' : 's'} selected (2–4 recommended)`;

  // Live Build Time Estimate (respects custom seed intent when in Full Autonomous AI mode!)
  const pfCount = Math.max(1, state.selectedPlatforms.size);
  const typedSeed = ($('seedInput')?.value || '').trim();
  const analyzedSeed = typedSeed ? analyzeSeed(typedSeed, state.mainCategory, state.subCategory) : null;
  const estCat = analyzedSeed ? analyzedSeed.mainCategory : (state.mainCategory === 'games' ? 'games' : 'applications');
  const est = estimateBuildTime(state.depth, pfCount, estCat);
  $('modalTimePreview').textContent = `Est. AI Build: ${est.label}`;
  $('modalFootEstimate').textContent = est.label;

  const hintEl = $('seedDetectHint');
  if (hintEl) {
    if (analyzedSeed) {
      const catTag = analyzedSeed.mainCategory === 'games' ? 'Game' : 'App';
      hintEl.textContent = `Locked to seed → ${catTag} · ${analyzedSeed.subLabel}`;
      hintEl.classList.remove('hidden');
    } else {
      hintEl.classList.add('hidden');
    }
  }

  $('confirmBtnText').textContent = `Generate Script & ${styleCount} UI Option${styleCount === 1 ? '' : 's'}`;
}

// === GENERATE PIPELINE ===
async function runGeneration() {
  const platforms = Array.from(state.selectedPlatforms);
  if (platforms.length === 0) {
    $('platformError').textContent = 'Select at least one target platform (Web, Android, or Linux Native).';
    $('platformError').classList.remove('hidden');
    return;
  }
  const styleIds = Array.from(state.selectedStyles);
  if (styleIds.length < 2) {
    $('platformError').textContent = 'Select at least 2 UI mockup options so you can compare distinct design directions.';
    $('platformError').classList.remove('hidden');
    return;
  }

  state.seed = $('seedInput').value.trim();
  closeModal();

  $('heroSection').classList.add('hidden');
  $('workspace').classList.add('hidden');
  $('synthState').classList.remove('hidden');

  const progress = (pct, msg) => {
    $('synthBarFill').style.width = `${pct}%`;
    $('synthStep').textContent = msg;
  };

  progress(20, state.mainCategory === 'games' ? 'Designing game loop & brand palette…' : 'Designing product architecture & brand palette…');

  let idea;
  const useLive = state.liveAi.enabled && (state.liveAi.provider === 'ollama' || Boolean(state.liveAi.apiKey));
  if (useLive) {
    try {
      idea = await generateLiveAiIdea(state.liveAi, {
        platforms,
        mainCategory: state.mainCategory,
        subCategory: state.subCategory,
        depth: state.depth,
        seed: state.seed
      });
    } catch (err) {
      toast(`Live AI fallback (${err.message}) — using built-in engine.`);
      idea = pickIdea({ mainCategory: state.mainCategory, subCategory: state.subCategory, depth: state.depth, seed: state.seed }, state.recentNames);
    }
  } else {
    idea = pickIdea({ mainCategory: state.mainCategory, subCategory: state.subCategory, depth: state.depth, seed: state.seed }, state.recentNames);
    await new Promise((r) => setTimeout(r, 150));
  }

  state.recentNames.add(idea.name);
  if (state.recentNames.size > 12) {
    state.recentNames.delete(state.recentNames.values().next().value);
  }

  progress(54, `Building ${BUILD_DEPTHS[state.depth].short} roadmap & time estimates…`);
  await new Promise((r) => setTimeout(r, 120));

  state.currentIdea = idea;
  state.currentPlatforms = platforms;
  state.currentDepth = state.depth;
  state.currentStyles = styleIds;
  state.preferredStyle = styleIds.includes(state.preferredStyle) ? state.preferredStyle : styleIds[0];
  state.roadmapChecks = {};

  progress(76, 'Compiling low-token AI build script…');
  state.currentCompiled = compileScript(idea, platforms, {
    depth: state.currentDepth,
    level: state.compression,
    preset: state.agentPreset,
    styleIds: state.currentStyles,
    preferredStyle: state.preferredStyle,
    includeImageRefs: state.includeImageRefs,
    includeSelfVerify: state.includeSelfVerify
  });

  progress(94, `Rendering ${styleIds.length} distinct UI mockup PNG options…`);
  state.currentMockups = await renderSelectedMockupOptions(idea, platforms, styleIds);

  renderWorkspace();
  $('synthState').classList.add('hidden');
  $('workspace').classList.remove('hidden');
  switchTab('overview');
  startWorkspaceMotion($('workspaceMotionCanvas'), idea);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  toast(`Ready: ${idea.name} • ${state.currentCompiled.estTime.label} est. build`);
}

function renderWorkspace() {
  const idea = state.currentIdea;
  const platforms = state.currentPlatforms;
  const depthInfo = BUILD_DEPTHS[state.currentDepth] || BUILD_DEPTHS['mid-range'];
  const subLabel = getSubCategoryLabel(idea.mainCategory, idea.subCategory);
  const est = state.currentCompiled.estTime;

  // Header badges
  const badges = [
    `<span class="badge badge-ink">${idea.mainCategory === 'games' ? 'Game' : 'Application'} &middot; ${escapeHtml(subLabel)}</span>`,
    `<span class="badge badge-amber">${depthInfo.short}</span>`,
    ...platforms.map((p) => `<span class="badge ${PLATFORM_META[p].badgeClass}">${PLATFORM_META[p].label}</span>`),
    idea.liveGenerated ? `<span class="badge badge-green">Live AI</span>` : ''
  ].join('');
  $('bpBadges').innerHTML = badges;
  $('bpTitle').textContent = idea.name;
  $('bpTagline').textContent = idea.tagline;

  $('btnSaveIdeaLabel').textContent = state.vault.some((v) => v.idea.id === idea.id) ? 'Saved' : 'Save';

  // KPIs
  $('kpiTime').textContent = est.label;
  $('kpiDepthLabel').textContent = depthInfo.label;
  $('kpiPlatforms').textContent = String(platforms.length);
  $('kpiPlatformNames').textContent = platforms.map((p) => PLATFORM_META[p].short).join(' + ');
  $('kpiImages').textContent = String(state.currentMockups.length);
  $('kpiStyleNames').textContent = `${state.currentMockups.length} distinct design options`;
  $('tabImgPill').textContent = `${state.currentMockups.length} PNG`;

  // Overview Tab
  $('ovCategoryLine').textContent = `${idea.mainCategory === 'games' ? 'Game' : 'Application'} / ${subLabel} · ${depthInfo.label}`;
  $('ovModeBadge').textContent = state.mainCategory === 'autonomous' ? 'Full Autonomous AI' : idea.mainCategory === 'games' ? 'Game Blueprint' : 'App Blueprint';
  $('ovPitch').textContent = idea.pitch;
  $('ovWhyNow').textContent = idea.whyNow;
  $('ovHookLabel').textContent = idea.mainCategory === 'games' ? 'Core Fun & Replay Hook' : 'Core Product Hook';
  $('ovHook').textContent = idea.hook;
  $('ovMotionCaption').textContent = idea.mainCategory === 'games'
    ? `Live motion sketch simulating ${idea.name}'s core loop and palette.`
    : `Live motion preview simulating ${idea.name}'s clean interactive layout.`;

  $('ovFeaturesHeading').textContent = idea.mainCategory === 'games' ? 'Core Mechanics & Game Feel' : 'Key Features & Deliverables';
  $('ovTierChip').textContent = `Showing ${Math.min(idea.features.length, depthInfo.featureCount)} for ${depthInfo.short}`;

  $('ovFeatures').innerHTML = idea.features
    .slice(0, depthInfo.featureCount)
    .map((f) => `<div class="feat-item"><strong>${escapeHtml(f.title)}</strong><span>${escapeHtml(f.desc)}</span></div>`)
    .join('');

  $('ovStyleName').textContent = idea.styleName;
  $('ovSwatches').innerHTML = idea.palette
    .slice(0, 4)
    .map((hex) => `<div class="swatch"><div class="swatch-color" style="background:${hex}"></div><div class="swatch-code">${hex}</div></div>`)
    .join('');
  $('ovInteraction').textContent = idea.interaction;
  $('ovAiCore').textContent = idea.aiCore;
  $('ovStorage').textContent = idea.storage;
  $('ovBuildTime').textContent = est.label;

  $('ovStacks').innerHTML = platforms
    .map((p) => {
      const pm = PLATFORM_META[p];
      return `
        <div class="stack-item">
          <div class="stack-item-head">
            <span>${pm.label}</span>
            <span class="badge ${pm.badgeClass}">${pm.stackShort[state.currentDepth]}</span>
          </div>
          <p>${escapeHtml(pm.stacksByDepth[state.currentDepth])}</p>
        </div>`;
    })
    .join('');

  renderRoadmap();
  renderScript();
  renderMockupGallery();
}

function renderRoadmap() {
  const roadmap = state.currentCompiled.roadmap;
  const est = state.currentCompiled.estTime;
  $('rmTotalTimeChip').textContent = `Est. Total: ${est.label}`;
  $('rmSummarySub').textContent = `${BUILD_DEPTHS[state.currentDepth].label} roadmap tailored for ${state.currentPlatforms.map((p) => PLATFORM_META[p].short).join(' + ')}.`;

  let total = 0, done = 0;
  $('rmTimeline').innerHTML = roadmap
    .map((phase, pi) => {
      const list = phase.tasks
        .map((t, ti) => {
          const key = `${pi}-${ti}`;
          const checked = Boolean(state.roadmapChecks[key]);
          total++;
          if (checked) done++;
          return `<li><label class="phase-task ${checked ? 'done' : ''}"><input type="checkbox" data-rm-key="${key}" ${checked ? 'checked' : ''} /><span>${escapeHtml(t)}</span></label></li>`;
        })
        .join('');
      return `
        <div class="phase-card">
          <div class="phase-head">
            <div class="phase-title-wrap">
              <span class="phase-num">${phase.phase}</span>
              <h4>${escapeHtml(phase.title)}</h4>
            </div>
            <div class="row-gap">
              <span class="badge badge-amber">${phase.estTime}</span>
              <span class="badge badge-blue">${phase.tokenBudget}</span>
            </div>
          </div>
          <ul class="phase-tasks">${list}</ul>
        </div>`;
    })
    .join('');

  const pct = total ? Math.round((done / total) * 100) : 0;
  $('rmProgressBar').style.width = `${pct}%`;
  $('rmProgressLabel').textContent = `${pct}% (${done}/${total})`;
}

function renderScript() {
  if (!state.currentIdea) return;
  const compiled = compileScript(state.currentIdea, state.currentPlatforms, {
    depth: state.currentDepth,
    level: state.compression,
    preset: state.agentPreset,
    styleIds: state.currentStyles,
    preferredStyle: state.preferredStyle,
    includeImageRefs: state.includeImageRefs,
    includeSelfVerify: state.includeSelfVerify
  });
  state.currentCompiled = compiled;

  const fileNames = { terse: 'PROMPT.min.md', balanced: 'PROMPT.spec.md', deep: 'PROMPT.master.md' };
  $('scriptFileName').textContent = fileNames[state.compression] || 'PROMPT.md';
  $('scriptOutput').textContent = compiled.script;
  $('scriptCharCount').textContent = `${compiled.chars.toLocaleString()} chars · ${compiled.lines} lines`;

  $('kpiTokens').textContent = compiled.activeTokens.toLocaleString();
  $('kpiVsVerbose').textContent = `vs ${compiled.verboseTokens.toLocaleString()} verbose tok`;
  $('tabTokenPill').textContent = `~${compiled.activeTokens} tok`;
  $('tmActiveTokens').textContent = `${compiled.activeTokens.toLocaleString()} tokens`;

  if (compiled.deltaPct >= 0) {
    $('kpiSavings').textContent = `-${compiled.deltaPct}%`;
    $('kpiSavings').className = 'kpi-badge green';
    $('tmSavedPct').textContent = `${compiled.deltaPct}% fewer tokens`;
    $('tmSavedPct').className = 'badge badge-green';
  } else {
    $('kpiSavings').textContent = `+${Math.abs(compiled.deltaPct)}%`;
    $('kpiSavings').className = 'kpi-badge amber';
    $('tmSavedPct').textContent = `+${Math.abs(compiled.deltaPct)}% deep spec`;
    $('tmSavedPct').className = 'badge badge-amber';
  }

  const maxTok = Math.max(compiled.activeTokens, compiled.verboseTokens, 1);
  $('tmBarActive').style.width = `${Math.max(8, Math.round((compiled.activeTokens / maxTok) * 100))}%`;
  $('tmBarVerbose').style.width = `${Math.max(8, Math.round((compiled.verboseTokens / maxTok) * 100))}%`;
  $('tmValActive').textContent = compiled.activeTokens.toLocaleString();
  $('tmValVerbose').textContent = compiled.verboseTokens.toLocaleString();
}

function renderMockupGallery() {
  $('mockupGallery').innerHTML = state.currentMockups
    .map((m, idx) => {
      const isPref = m.id === state.preferredStyle;
      return `
        <article class="mockup-card ${isPref ? 'preferred' : ''}">
          <div class="mockup-preview" data-lb-idx="${idx}" title="Click to view full size">
            <img src="${m.dataUrl}" alt="${escapeHtml(m.title)}" />
          </div>
          <div class="mockup-info">
            <div>
              <h4>
                ${escapeHtml(m.title)}
                ${isPref ? '<span class="badge badge-blue">Preferred</span>' : ''}
              </h4>
              <span class="meta-line">${escapeHtml(m.filename)} · ${escapeHtml(m.meta)}</span>
            </div>
            <div class="mockup-btns">
              <button type="button" class="btn ${isPref ? 'btn-quiet' : 'btn-outline'} btn-sm" data-pref-id="${m.id}">
                ${isPref ? 'Selected' : 'Use in Script'}
              </button>
              <button type="button" class="btn btn-outline btn-sm" data-copy-img="${idx}">Copy</button>
              <button type="button" class="btn btn-primary btn-sm" data-dl-img="${idx}">PNG</button>
            </div>
          </div>
        </article>`;
    })
    .join('');
}

async function handleRemixPalette() {
  if (!state.currentIdea) return;
  const fresh = remixPalette(state.currentIdea.styleName);
  state.currentIdea.styleName = fresh.styleName;
  state.currentIdea.palette = fresh.palette;
  state.currentMockups = await renderSelectedMockupOptions(state.currentIdea, state.currentPlatforms, state.currentStyles);
  renderWorkspace();
  startWorkspaceMotion($('workspaceMotionCanvas'), state.currentIdea);
  toast(`Remixed palette to ${fresh.styleName}`);
}

async function exportKitZip() {
  if (!state.currentIdea || !state.currentCompiled) return;
  const idea = state.currentIdea;
  const slug = slugify(idea.name);
  const rmMd = roadmapToMarkdown(idea, state.currentPlatforms, state.currentDepth, state.currentCompiled.roadmap);

  const handoff = `FORGEKIT STUDIO — AI CODING AGENT HANDOFF
=========================================
Project: ${idea.name} (${idea.mainCategory === 'games' ? 'Game' : 'Application'} / ${getSubCategoryLabel(idea.mainCategory, idea.subCategory)})
Depth: ${BUILD_DEPTHS[state.currentDepth].label}
Estimated AI Build Time: ${state.currentCompiled.estTime.label}
Preferred UI Mockup: ${MOCKUP_STYLES[state.preferredStyle]?.file || state.currentStyles[0]}

HOW TO USE:
1. Open your AI coding agent (Antigravity, Cursor, Claude Code, Codex, Windsurf).
2. Attach the PNG mockup(s) from ui-mockups/ (prioritize your preferred option).
3. Paste or attach PROMPT.md and ask the agent to build the complete project cleanly.
`;

  const entries = [
    { name: `${slug}/PROMPT.md`, data: state.currentCompiled.script },
    { name: `${slug}/ROADMAP.md`, data: rmMd },
    { name: `${slug}/IDEA.json`, data: JSON.stringify({ idea, platforms: state.currentPlatforms, depth: state.currentDepth, preferredStyle: state.preferredStyle }, null, 2) },
    { name: `${slug}/HANDOFF_INSTRUCTIONS.txt`, data: handoff }
  ];

  for (const m of state.currentMockups) {
    if (m.blob) entries.push({ name: `${slug}/ui-mockups/${m.filename}`, data: m.blob });
  }

  const zipBlob = await buildZipBlob(entries);
  downloadBlob(zipBlob, `${slug}-forgekit.zip`);
  toast(`Exported ${slug}-forgekit.zip (${entries.length} files)`);
}

function saveCurrentToVault() {
  if (!state.currentIdea) return;
  if (state.vault.some((v) => v.idea.id === state.currentIdea.id)) {
    toast('Already saved in Library');
    return;
  }
  state.vault.unshift({
    idea: state.currentIdea,
    platforms: [...state.currentPlatforms],
    depth: state.currentDepth,
    styles: [...state.currentStyles],
    preferredStyle: state.preferredStyle,
    savedAt: new Date().toISOString()
  });
  saveVault();
  $('btnSaveIdeaLabel').textContent = 'Saved';
  toast(`Saved "${state.currentIdea.name}" to Library`);
  renderVaultList();
}

function renderVaultList() {
  if (state.vault.length === 0) {
    $('vaultList').innerHTML = `<p class="card-sub" style="padding:10px;">No saved blueprints yet. Generate one and click Save.</p>`;
    return;
  }
  $('vaultList').innerHTML = state.vault
    .map((item, idx) => `
      <div class="vault-item" data-vault-idx="${idx}">
        <h4>${escapeHtml(item.idea.name)}</h4>
        <p>${escapeHtml(item.idea.tagline)}</p>
        <div class="vault-meta">
          <span class="badge badge-ink">${item.idea.mainCategory === 'games' ? 'Game' : 'App'}</span>
          <span class="badge badge-amber">${BUILD_DEPTHS[item.depth || 'mid-range'].short}</span>
          ${item.platforms.map((p) => `<span class="badge ${PLATFORM_META[p].badgeClass}">${PLATFORM_META[p].short}</span>`).join('')}
        </div>
      </div>`)
    .join('');
}

async function openVaultItem(idx) {
  const entry = state.vault[idx];
  if (!entry) return;
  state.currentIdea = entry.idea;
  state.currentPlatforms = entry.platforms;
  state.currentDepth = entry.depth || 'mid-range';
  state.currentStyles = entry.styles || ['editorial', 'bento', 'swiss', 'immersive'];
  state.preferredStyle = entry.preferredStyle || state.currentStyles[0];
  state.roadmapChecks = {};
  state.currentCompiled = compileScript(entry.idea, entry.platforms, {
    depth: state.currentDepth,
    level: state.compression,
    preset: state.agentPreset,
    styleIds: state.currentStyles,
    preferredStyle: state.preferredStyle,
    includeImageRefs: state.includeImageRefs,
    includeSelfVerify: state.includeSelfVerify
  });
  state.currentMockups = await renderSelectedMockupOptions(entry.idea, entry.platforms, state.currentStyles);
  $('vaultDrawer').classList.add('hidden');
  $('heroSection').classList.add('hidden');
  $('workspace').classList.remove('hidden');
  renderWorkspace();
  switchTab('overview');
  startWorkspaceMotion($('workspaceMotionCanvas'), entry.idea);
  toast(`Loaded "${entry.idea.name}"`);
}

// === EVENT BINDINGS ===
function bindEvents() {
  $('btnGenerateTop').addEventListener('click', () => openModal());
  $('btnGenerateHero').addEventListener('click', () => openModal());
  $('btnQuickGameHero').addEventListener('click', () => openModal('games'));

  $('btnCloseModal').addEventListener('click', closeModal);
  $('btnCancelModal').addEventListener('click', closeModal);
  $('platformModal').addEventListener('click', (e) => { if (e.target === $('platformModal')) closeModal(); });

  // Platforms
  document.querySelectorAll('.platform-card').forEach((card) => {
    card.addEventListener('click', () => {
      const pf = card.dataset.platform;
      if (state.selectedPlatforms.has(pf)) state.selectedPlatforms.delete(pf);
      else state.selectedPlatforms.add(pf);
      $('platformError').classList.add('hidden');
      syncModalUI();
    });
  });

  $('btnSelectAllPf').addEventListener('click', () => {
    state.selectedPlatforms = new Set(['web', 'android', 'linux']);
    $('platformError').classList.add('hidden');
    syncModalUI();
  });

  // Depth tier
  document.querySelectorAll('.depth-card').forEach((card) => {
    card.addEventListener('click', () => {
      state.depth = card.dataset.depth;
      syncModalUI();
    });
  });

  // Main category
  document.querySelectorAll('#mainCatGroup .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mainCategory = btn.dataset.maincat;
      state.subCategory = '';
      syncModalUI();
    });
  });

  // Subcategories (delegated)
  $('subCatGrid').addEventListener('click', (e) => {
    const pill = e.target.closest('[data-subcat]');
    if (!pill) return;
    state.subCategory = pill.dataset.subcat;
    renderSubCategories();
  });

  // UI mockup style options (2–4)
  document.querySelectorAll('#mockupStyleGroup .style-opt').forEach((btn) => {
    btn.addEventListener('click', () => {
      const st = btn.dataset.style;
      if (state.selectedStyles.has(st)) state.selectedStyles.delete(st);
      else state.selectedStyles.add(st);
      $('platformError').classList.add('hidden');
      syncModalUI();
    });
  });

  $('btnConfirmGenerate').addEventListener('click', runGeneration);
  $('seedInput').addEventListener('input', syncModalUI);
  $('seedInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') runGeneration(); });

  // Tabs
  document.querySelectorAll('.tab').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));
  document.querySelectorAll('[data-jump]').forEach((btn) => btn.addEventListener('click', () => switchTab(btn.dataset.jump)));
  window.addEventListener('resize', positionTabIndicator);

  // Roadmap checkboxes
  $('rmTimeline').addEventListener('change', (e) => {
    if (e.target.matches('input[data-rm-key]')) {
      state.roadmapChecks[e.target.dataset.rmKey] = e.target.checked;
      renderRoadmap();
    }
  });
  $('btnCopyRoadmap').addEventListener('click', () => {
    if (state.currentIdea) copyText(roadmapToMarkdown(state.currentIdea, state.currentPlatforms, state.currentDepth, state.currentCompiled.roadmap), 'ROADMAP.md copied!');
  });

  // Script controls
  document.querySelectorAll('#compressionSwitch .seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#compressionSwitch .seg-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.compression = btn.dataset.level;
      renderScript();
    });
  });
  $('agentPreset').addEventListener('change', (e) => { state.agentPreset = e.target.value; renderScript(); });
  $('chkIncludeImagesRef').addEventListener('change', (e) => { state.includeImageRefs = e.target.checked; renderScript(); });
  $('chkIncludeSelfVerify').addEventListener('change', (e) => { state.includeSelfVerify = e.target.checked; renderScript(); });

  $('btnCopyScript').addEventListener('click', () => state.currentCompiled && copyText(state.currentCompiled.script, 'AI build script copied!'));
  $('btnCopyQuickScript').addEventListener('click', () => state.currentCompiled && copyText(state.currentCompiled.script, 'AI build script copied!'));
  $('btnDownloadScript').addEventListener('click', () => {
    if (!state.currentIdea || !state.currentCompiled) return;
    downloadBlob(new Blob([state.currentCompiled.script], { type: 'text/markdown' }), `${slugify(state.currentIdea.name)}-PROMPT.md`);
    toast('Downloaded PROMPT.md');
  });
  $('btnDownloadZip').addEventListener('click', exportKitZip);
  $('btnSaveIdea').addEventListener('click', saveCurrentToVault);
  $('btnShufflePalette').addEventListener('click', handleRemixPalette);

  // Mockup Gallery
  $('mockupGallery').addEventListener('click', (e) => {
    const prefBtn = e.target.closest('[data-pref-id]');
    if (prefBtn) {
      state.preferredStyle = prefBtn.dataset.prefId;
      renderMockupGallery();
      renderScript();
      toast(`Set ${MOCKUP_STYLES[state.preferredStyle].label} as preferred in script`);
      return;
    }
    const cpBtn = e.target.closest('[data-copy-img]');
    if (cpBtn) {
      const m = state.currentMockups[Number(cpBtn.dataset.copyImg)];
      if (m?.blob) copyPngBlob(m.blob);
      return;
    }
    const dlBtn = e.target.closest('[data-dl-img]');
    if (dlBtn) {
      const m = state.currentMockups[Number(dlBtn.dataset.dlImg)];
      if (m?.blob) downloadBlob(m.blob, `${slugify(state.currentIdea.name)}-${m.filename}`);
      return;
    }
    const prev = e.target.closest('[data-lb-idx]');
    if (prev) {
      const m = state.currentMockups[Number(prev.dataset.lbIdx)];
      if (m) {
        state.activeLightboxItem = m;
        $('lbTitle').textContent = m.title;
        $('lbMeta').textContent = `${m.filename} · ${m.meta}`;
        $('lbImage').src = m.dataUrl;
        $('lightbox').classList.remove('hidden');
      }
    }
  });

  // Lightbox
  $('lbClose').addEventListener('click', () => $('lightbox').classList.add('hidden'));
  $('lightbox').addEventListener('click', (e) => { if (e.target === $('lightbox')) $('lightbox').classList.add('hidden'); });
  $('lbDownload').addEventListener('click', () => state.activeLightboxItem?.blob && downloadBlob(state.activeLightboxItem.blob, `${slugify(state.currentIdea.name)}-${state.activeLightboxItem.filename}`));
  $('lbCopy').addEventListener('click', () => state.activeLightboxItem?.blob && copyPngBlob(state.activeLightboxItem.blob));

  // Vault Drawer
  $('btnOpenVault').addEventListener('click', () => { renderVaultList(); $('vaultDrawer').classList.remove('hidden'); });
  $('btnCloseVault').addEventListener('click', () => $('vaultDrawer').classList.add('hidden'));
  $('btnClearVault').addEventListener('click', () => { state.vault = []; saveVault(); renderVaultList(); toast('Library cleared'); });
  $('vaultList').addEventListener('click', (e) => {
    const item = e.target.closest('[data-vault-idx]');
    if (item) openVaultItem(Number(item.dataset.vaultIdx));
  });

  // Live AI modal
  $('btnOpenLiveAI').addEventListener('click', () => {
    $('liveAiEnabled').checked = state.liveAi.enabled;
    $('liveAiProvider').value = state.liveAi.provider;
    $('liveAiKey').value = state.liveAi.apiKey;
    $('liveAiModel').value = state.liveAi.model;
    $('liveAiKeyWrap').classList.toggle('hidden', state.liveAi.provider === 'ollama');
    $('liveAiModal').classList.remove('hidden');
  });
  $('btnCloseLiveAi').addEventListener('click', () => $('liveAiModal').classList.add('hidden'));
  $('liveAiModal').addEventListener('click', (e) => { if (e.target === $('liveAiModal')) $('liveAiModal').classList.add('hidden'); });
  $('liveAiProvider').addEventListener('change', () => {
    const p = $('liveAiProvider').value;
    $('liveAiModel').value = p === 'gemini' ? 'gemini-2.5-flash' : p === 'openai' ? 'gpt-4o-mini' : 'http://localhost:11434';
    $('liveAiKeyWrap').classList.toggle('hidden', p === 'ollama');
  });
  $('btnSaveLiveAi').addEventListener('click', () => {
    state.liveAi = {
      enabled: $('liveAiEnabled').checked,
      provider: $('liveAiProvider').value,
      apiKey: $('liveAiKey').value.trim(),
      model: $('liveAiModel').value.trim()
    };
    localStorage.setItem(STORAGE_LIVE_AI, JSON.stringify(state.liveAi));
    updateLiveAiDot();
    $('liveAiModal').classList.add('hidden');
    toast(state.liveAi.enabled ? 'Live AI settings saved' : 'Using offline engine');
  });
  $('btnResetLiveAi').addEventListener('click', () => {
    state.liveAi.enabled = false;
    state.liveAi.apiKey = '';
    localStorage.setItem(STORAGE_LIVE_AI, JSON.stringify(state.liveAi));
    updateLiveAiDot();
    $('liveAiModal').classList.add('hidden');
    toast('Switched back to offline engine');
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      $('vaultDrawer').classList.add('hidden');
      $('liveAiModal').classList.add('hidden');
      $('lightbox').classList.add('hidden');
    }
  });
}

loadState();
bindEvents();
initHeroShowcase();
window.addEventListener('beforeunload', stopWorkspaceMotion);
