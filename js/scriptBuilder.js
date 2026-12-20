import {
  PLATFORM_META,
  BUILD_DEPTHS,
  MOCKUP_STYLES,
  estimateBuildTime,
  getSubCategoryLabel
} from './ideas.js';

export function estimateTokens(text) {
  if (!text) return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const symCount = (trimmed.match(/[{}[\]<>|=#`]/g) || []).length;
  return Math.max(1, Math.round(trimmed.length / 4.05 + symCount * 0.18));
}

export function slugify(name) {
  return (name || 'forge-app').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'forge-app';
}

function fmtPhaseTime(mins) {
  if (mins < 60) return `~${Math.max(2, Math.round(mins))} min`;
  return `~${(mins / 60).toFixed(1)} hrs`;
}

export function buildRoadmap(idea, platforms, depthId = 'mid-range') {
  const depth = BUILD_DEPTHS[depthId] || BUILD_DEPTHS['mid-range'];
  const est = estimateBuildTime(depthId, platforms.length, idea.mainCategory);
  const avgMins = (est.minMins + est.maxMins) / 2;
  const isGame = idea.mainCategory === 'games';
  const pfShort = platforms.map((p) => PLATFORM_META[p].short).join(' + ');

  if (depthId === 'single-html') {
    return [
      {
        phase: 'P0',
        title: 'Single-File Shell & Brand Tokens',
        estTime: fmtPhaseTime(avgMins * 0.25),
        tokenBudget: '~260 tok',
        tasks: [
          'Create ONE self-contained index.html with semantic HTML5 and inline <style> variables',
          `Apply chosen palette (${idea.palette.slice(0, 4).join(', ')}) and clean typography`
        ]
      },
      {
        phase: 'P1',
        title: isGame ? 'Game Loop, Controls & Canvas' : 'Core Interactive Logic & State',
        estTime: fmtPhaseTime(avgMins * 0.5),
        tokenBudget: '~420 tok',
        tasks: isGame
          ? [
              'Implement requestAnimationFrame loop, keyboard/touch input, and collision/scoring',
              'Add start overlay, pause toggle, instant restart (R), and localStorage best score'
            ]
          : [
              `Implement core actions for ${idea.features.slice(0, 3).map((f) => f.title).join(', ')}`,
              'Persist data cleanly in localStorage with instant reset/export button'
            ]
      },
      {
        phase: 'P2',
        title: 'Polish & Quick Browser Check',
        estTime: fmtPhaseTime(avgMins * 0.25),
        tokenBudget: '~180 tok',
        tasks: [
          'Verify responsive layout on desktop & mobile widths with zero console errors',
          'Test offline opening directly in browser via double-click'
        ]
      }
    ];
  }

  if (depthId === 'html-css') {
    return [
      {
        phase: 'P0',
        title: 'Static Multi-File Scaffold',
        estTime: fmtPhaseTime(avgMins * 0.25),
        tokenBudget: '~350 tok',
        tasks: [
          `Create index.html, styles.css, and app.js (${pfShort}) with zero bundler bloat`,
          `Define CSS design tokens matching preferred UI mockup style (${idea.styleName})`
        ]
      },
      {
        phase: 'P1',
        title: isGame ? 'Core Gameplay & Visual Juice' : 'Core Features & Persistence',
        estTime: fmtPhaseTime(avgMins * 0.5),
        tokenBudget: '~620 tok',
        tasks: isGame
          ? [
              `Build gameplay mechanics: ${idea.features.slice(0, 4).map((f) => f.title).join(', ')}`,
              'Add procedural Web Audio chimes (with mute toggle), particle bursts & HUD overlay'
            ]
          : [
              `Implement features: ${idea.features.slice(0, 4).map((f) => f.title).join(', ')}`,
              `Wire ${idea.storage} with sample starter records and clean empty states`
            ]
      },
      {
        phase: 'P2',
        title: 'Responsive QA & Handoff',
        estTime: fmtPhaseTime(avgMins * 0.25),
        tokenBudget: '~240 tok',
        tasks: [
          'Test responsive breakpoints, hover/focus states, keyboard controls, and color contrast',
          'Confirm zero console errors and clean reload persistence'
        ]
      }
    ];
  }

  if (depthId === 'mid-range') {
    return [
      {
        phase: 'P0',
        title: 'Modular Scaffold & Theme Tokens',
        estTime: fmtPhaseTime(avgMins * 0.18),
        tokenBudget: '~550 tok',
        tasks: [
          `Scaffold ${pfShort} project using depth-matched stack`,
          `Define brand tokens (${idea.palette.slice(0, 4).join(', ')}) and shared layout shell`
        ]
      },
      {
        phase: 'P1',
        title: isGame ? 'Engine, Simulation & Input' : 'State Store & Local Persistence',
        estTime: fmtPhaseTime(avgMins * 0.30),
        tokenBudget: '~900 tok',
        tasks: isGame
          ? [
              `Implement core modules: ${idea.modules.slice(0, 3).join(', ')}`,
              'Add fixed-timestep update loop, touch/keyboard input buffering, and score save'
            ]
          : [
              `Implement core modules: ${idea.modules.slice(0, 3).join(', ')}`,
              `Wire ${idea.storage} with JSON export/import and realistic seed data`
            ]
      },
      {
        phase: 'P2',
        title: 'UI Screens, Motion & Feedback',
        estTime: fmtPhaseTime(avgMins * 0.34),
        tokenBudget: '~1,100 tok',
        tasks: [
          `Build screens matching chosen UI mockup options: ${idea.screens.join(', ')}`,
          `Implement signature hook: ${idea.hook.split(':')[0]}`,
          'Add smooth CSS/spring transitions, reduced-motion support & clear error states'
        ]
      },
      {
        phase: 'P3',
        title: 'Verification & Build Output',
        estTime: fmtPhaseTime(avgMins * 0.18),
        tokenBudget: '~450 tok',
        tasks: [
          'Run clean production build and verify zero runtime/console warnings',
          'Smoke-test core user flows across desktop and narrow mobile viewports'
        ]
      }
    ];
  }

  // Industry-Standard Robust (5 phases)
  return [
    {
      phase: 'P0',
      title: 'Architecture, Types & Design System',
      estTime: fmtPhaseTime(avgMins * 0.14),
      tokenBudget: '~850 tok',
      tasks: [
        `Establish clean multi-target architecture (${pfShort}) with typed contracts & linting`,
        `Create documented design token layer matching chosen UI direction (${idea.styleName})`,
        'Configure build, test runner, and error-boundary scaffolding'
      ]
    },
    {
      phase: 'P1',
      title: isGame ? 'Deterministic Simulation & State Machine' : 'Core Domain Layer & Versioned Storage',
      estTime: fmtPhaseTime(avgMins * 0.24),
      tokenBudget: '~1,350 tok',
      tasks: isGame
        ? [
            `Build decoupled modules: ${idea.modules.join(', ')}`,
            'Enforce deterministic fixed-timestep loop, scene state machine, pause/resume & save slots'
          ]
        : [
            `Build decoupled domain modules: ${idea.modules.join(', ')}`,
            `Implement versioned ${idea.storage} with schema validation, migrations & backup/restore`
          ]
    },
    {
      phase: 'P2',
      title: 'Smart Logic / Engine Hardening',
      estTime: fmtPhaseTime(avgMins * 0.20),
      tokenBudget: '~1,150 tok',
      tasks: [
        `Implement ${idea.aiCore} behind a clean swappable interface with offline fallback`,
        `Deliver core signature hook: ${idea.hook}`,
        'Handle malformed input, storage quota failures, and graceful recovery banners'
      ]
    },
    {
      phase: 'P3',
      title: 'UI Polish, Motion & WCAG AA Accessibility',
      estTime: fmtPhaseTime(avgMins * 0.26),
      tokenBudget: '~1,450 tok',
      tasks: [
        `Implement all ${idea.screens.length} screens matching selected UI mockup PNGs`,
        'Add crisp 60fps micro-animations with prefers-reduced-motion fallback',
        'Audit keyboard navigation, focus traps, ARIA semantics, and AA color contrast'
      ]
    },
    {
      phase: 'P4',
      title: 'Automated Tests, Security & Release Build',
      estTime: fmtPhaseTime(avgMins * 0.16),
      tokenBudget: '~900 tok',
      tasks: [
        'Write unit tests for core logic + smoke test covering end-to-end flows',
        'Audit XSS/injection safety, bundle size, and offline reload durability',
        `Generate clean release build artifacts and runbook for ${pfShort}`
      ]
    }
  ];
}

export function roadmapToMarkdown(idea, platforms, depthId, roadmap) {
  const depth = BUILD_DEPTHS[depthId] || BUILD_DEPTHS['mid-range'];
  const est = estimateBuildTime(depthId, platforms.length, idea.mainCategory);
  const subLabel = getSubCategoryLabel(idea.mainCategory, idea.subCategory);
  const lines = [
    `# ${idea.name} — Build Roadmap`,
    `> ${idea.tagline}`,
    `- Category: ${idea.mainCategory === 'games' ? 'Game' : 'Application'} / ${subLabel}`,
    `- Depth Tier: ${depth.label}`,
    `- Platforms: ${platforms.map((p) => PLATFORM_META[p].label).join(', ')}`,
    `- Estimated AI Build Time: ${est.label}`,
    ''
  ];
  for (const p of roadmap) {
    lines.push(`## ${p.phase}: ${p.title} (${p.estTime} • ${p.tokenBudget})`);
    for (const t of p.tasks) lines.push(`- [ ] ${t}`);
    lines.push('');
  }
  return lines.join('\n').trim();
}

function buildFileTree(idea, platforms, depthId, compact = false) {
  const slug = slugify(idea.name);
  if (depthId === 'single-html') {
    return `${slug}/index.html (single self-contained file: HTML + inline CSS + inline JS)`;
  }
  if (depthId === 'html-css') {
    const base = `${slug}/ -> index.html, styles.css, app.js`;
    return platforms.length > 1 ? `${base} + platform notes (${platforms.join(', ')})` : base;
  }
  if (compact) {
    const parts = [];
    if (platforms.length > 1) parts.push('spec/schema.json');
    if (platforms.includes('web')) parts.push(depthId === 'industry' ? 'web/{src/{core,ui,store},public,tests}' : 'web/{src/core,src/ui}');
    if (platforms.includes('android')) parts.push('android/app/src/main/{data,ui,vm}');
    if (platforms.includes('linux')) parts.push('linux/{src/core,src/app,data/*.desktop}');
    if (depthId === 'industry') parts.push('tests/', 'README.md');
    return `${slug}/ -> ${parts.join(', ')}`;
  }

  const lines = [`${slug}/`];
  if (platforms.length > 1) lines.push('  spec/schema.json         # shared state & interchange contract');
  if (platforms.includes('web')) {
    lines.push(
      '  web/',
      '    src/core/              # pure engine, state reducer, persistence',
      '    src/ui/                # screens, reusable components, motion CSS',
      ...(depthId === 'industry' ? ['    public/manifest.json   # offline PWA config', '    tests/                 # unit + smoke tests'] : [])
    );
  }
  if (platforms.includes('android')) {
    lines.push(
      '  android/app/src/main/',
      '    data/                  # Room / DataStore + export helpers',
      '    ui/                    # Jetpack Compose M3 screens & theme',
      '    vm/                    # StateFlow ViewModels'
    );
  }
  if (platforms.includes('linux')) {
    lines.push(
      '  linux/',
      '    src/core/              # local engine & XDG SQLite persistence',
      '    src/app/               # GTK4/Libadwaita or Tauri window + tray',
      '    data/*.desktop         # native launcher entry'
    );
  }
  if (depthId === 'industry') lines.push('  README.md                # build, test & release commands');
  return lines.join('\n');
}

function buildAgentDirective(preset, level) {
  const short = level === 'terse';
  switch (preset) {
    case 'antigravity':
      return short
        ? 'AGENT: Build end-to-end autonomously. Scaffold, run & verify visually.'
        : 'AGENT MODE (Antigravity / Cursor): Execute autonomously end-to-end. Create complete files, run build/tests, fix errors, and visually inspect rendered output.';
    case 'claude':
      return short
        ? 'AGENT: Brief plan (<6 lines), write complete files, test, concise diff summary.'
        : 'AGENT MODE (Claude Code): Keep planning concise, output complete runnable code with zero TODO stubs, run tests/build, and report outcomes briefly.';
    case 'codex':
      return short
        ? 'AGENT: Write runnable code + checks, verify in shell, return run cmd only.'
        : 'AGENT MODE (Codex CLI): Create runnable files and focused checks immediately, run verification commands, and avoid verbose commentary.';
    default:
      return short
        ? 'AGENT: Output complete runnable code. Zero TODOs/stubs. Keep replies terse.'
        : 'AGENT DIRECTIVE: Build the complete, runnable product specified below. No placeholders or dead controls. Keep prose minimal to save tokens.';
  }
}

function buildNaiveVerbosePrompt(idea, platforms, depthId, styleIds) {
  const depth = BUILD_DEPTHS[depthId] || BUILD_DEPTHS['mid-range'];
  const isGame = idea.mainCategory === 'games';
  const pf = platforms.map((p) => PLATFORM_META[p].label).join(' and ');
  const subLabel = getSubCategoryLabel(idea.mainCategory, idea.subCategory);
  const featCount = Math.min(idea.features.length, depth.featureCount);
  const feats = idea.features
    .slice(0, featCount)
    .map((f, i) => `${i + 1}. Please carefully implement a polished, smooth, bug-free "${f.title}" feature: ${f.desc} Make sure it has nice animations, clear feedback, accessible controls, empty states, and clean error handling across every viewport size.`)
    .join('\n\n');
  const styleDesc = styleIds.map((s) => MOCKUP_STYLES[s]?.label || s).join(', ');

  return `Hello! Please act as an expert senior engineer, UI designer, and architect. I want you to build a complete ${depth.label} ${isGame ? `(${subLabel} game)` : `(${subLabel} application)`} called "${idea.name}".

Overall vision: ${idea.pitch}
Tagline: "${idea.tagline}".
Key hook: ${idea.hook}
Target platforms: ${pf}.
Build depth requirement: ${depth.desc} ${depth.fileRule}
Brand color palette: background ${idea.palette[0]}, surface ${idea.palette[1]}, primary accent ${idea.palette[2]}, secondary accent ${idea.palette[3]}, text ink ${idea.palette[4]} (${idea.styleName}).
UI Mockup options provided as visual references: ${styleDesc}. Please craft an industry-owned, crisp, non-generic aesthetic with smooth motion transitions and respectful reduced-motion support.

Required features:
${feats}

Screens/views to build: ${idea.screens.join(', ')}.
Core modules: ${idea.modules.join(', ')}.
Engine & persistence: ${idea.aiCore} with ${idea.storage}.

Please build step-by-step following a clean roadmap, write complete working code with zero TODO stubs, test all core interactions thoroughly, make sure there are zero console errors, and explain clearly how to run and verify the finished build. Thank you!`;
}

export function compileScript(idea, platforms, options = {}) {
  const {
    depth = idea.depth || 'mid-range',
    level = 'terse',
    preset = 'generic',
    styleIds = ['editorial', 'bento', 'swiss', 'immersive'],
    preferredStyle = styleIds[0],
    includeImageRefs = true,
    includeSelfVerify = true
  } = options;

  const depthInfo = BUILD_DEPTHS[depth] || BUILD_DEPTHS['mid-range'];
  const est = estimateBuildTime(depth, platforms.length, idea.mainCategory);
  const isGame = idea.mainCategory === 'games';
  const subLabel = getSubCategoryLabel(idea.mainCategory, idea.subCategory);
  const roadmap = buildRoadmap(idea, platforms, depth);
  const featSlice = idea.features.slice(0, depthInfo.featureCount);
  const directive = buildAgentDirective(preset, level);
  const pfStacks = platforms.map((p) => `${p}:${PLATFORM_META[p].stackShort[depth]}`).join(' | ');
  const chosenStyle = MOCKUP_STYLES[preferredStyle] || MOCKUP_STYLES.editorial;
  const refFiles = styleIds.map((s) => MOCKUP_STYLES[s]?.file).filter(Boolean);

  let script = '';

  const seedText = (idea.seed || '').trim();
  const seedTerse = seedText ? `USER_SEED (STRICT): Build specifically for "${seedText}". Do NOT substitute a different concept.\n` : '';
  const seedMd = seedText ? `\n> **Mandatory Custom Seed:** Build strictly around **"${seedText}"**. Do not pivot to an unrelated concept.\n` : '';

  if (level === 'terse') {
    const feats = featSlice.map((f, i) => `${i + 1}.${f.title}: ${f.desc}`).join('\n');
    const rmLine = roadmap.map((p) => `${p.phase}:${p.title}(${p.estTime})`).join(' -> ');
    const imgLine = includeImageRefs
      ? `UI_REFS: [${refFiles.join(', ')}] | PREFERRED: ${chosenStyle.file} (${chosenStyle.label})\n`
      : '';
    const extraGame = isGame
      ? `GAME_SPEC: 60fps fixed loop | instant restart(R) | procedural SFX+mute | juice(particles+hitstop) | best-score save\n`
      : '';
    const verify = includeSelfVerify
      ? `\nVERIFY: runs clean; 0 console errs; responsive; ${depth === 'industry' ? 'unit+smoke tests pass; WCAG AA;' : 'reload saves state;'} no overflow.`
      : '';

    script = `${directive}

${seedTerse}TYPE: ${isGame ? 'GAME' : 'APP'} / ${subLabel} | DEPTH: ${depthInfo.short} (${est.label} est)
NAME: ${idea.name} — ${idea.tagline}
HOOK: ${idea.hook}
TARGETS: ${pfStacks}
STACK_RULE: ${depthInfo.fileRule}
PALETTE: bg=${idea.palette[0]} card=${idea.palette[1]} acc1=${idea.palette[2]} acc2=${idea.palette[3]} ink=${idea.palette[4]} ("${idea.styleName}")
${imgLine}${extraGame}ENGINE: ${idea.aiCore} | STORE: ${idea.storage}
SCREENS: ${idea.screens.join(' | ')}
FEATURES:
${feats}
TREE: ${buildFileTree(idea, platforms, depth, true)}
PLAN: ${rmLine}
MOTION: crisp spring transitions (cubic-bezier(.22,1,.36,1)), respect prefers-reduced-motion.${verify}`;
  } else if (level === 'balanced') {
    const stackLines = platforms.map((p) => `- **${PLATFORM_META[p].label}**: ${PLATFORM_META[p].stacksByDepth[depth]}`).join('\n');
    const featList = featSlice.map((f, i) => `- **F${i + 1} ${f.title}** — ${f.desc}`).join('\n');
    const rmLines = roadmap.map((p) => `### ${p.phase} · ${p.title} (${p.estTime})\n${p.tasks.map((t) => `- ${t}`).join('\n')}`).join('\n\n');
    const imgBlock = includeImageRefs
      ? `\n## Visual Mockup Options\n- Preferred direction: **${chosenStyle.label}** (\`ui-mockups/${chosenStyle.file}\`)\n- Additional reference options: ${refFiles.map((f) => `\`${f}\``).join(', ')}\n- Match hierarchy, spacing, typography, and unique brand palette (avoid dark neon cliché).\n`
      : '';
    const gameBlock = isGame
      ? `\n## Game Feel & Loop\n- Fixed-timestep 60 FPS update loop with clean Title / Play / Pause / Game Over states.\n- Input buffering & responsive touch + keyboard controls; instant retry.\n- Synthesized Web Audio / native SFX with mute toggle, particles, and local best score.\n`
      : '';

    script = `# BUILD SPEC: ${idea.name}
> ${idea.tagline}
${seedMd}
${directive}

- **Category**: ${isGame ? 'Game' : 'Application'} → ${subLabel}
- **Build Depth**: ${depthInfo.label} (\`${depthInfo.fileRule}\`)
- **Estimated AI Build Time**: ${est.label}

## 1. Concept & Signature Hook
${idea.pitch}
- **Hook**: ${idea.hook}
- **Interaction**: ${idea.interaction}
- **Engine**: ${idea.aiCore}
- **Persistence**: ${idea.storage}

## 2. Target Platforms
${stackLines}

## 3. Brand Palette & Motion
- \`bg ${idea.palette[0]}\` · \`surface ${idea.palette[1]}\` · \`accent1 ${idea.palette[2]}\` · \`accent2 ${idea.palette[3]}\` · \`ink ${idea.palette[4]}\` (\`${idea.styleName}\`)
- Screens: ${idea.screens.join(', ')}
- Motion: Smooth spring transitions & purposeful hover/state animations (with \`prefers-reduced-motion\`).
${imgBlock}${gameBlock}
## 4. Required Features (${depthInfo.short})
${featList}

## 5. File Structure
\`\`\`text
${buildFileTree(idea, platforms, depth, false)}
\`\`\`

${rmLines}
${includeSelfVerify ? `\n## Verification\n- [ ] Build/launch succeeds with zero console or runtime errors\n- [ ] Core flows & persistence verified after reload\n- [ ] Responsive desktop/mobile layout with crisp contrast` : ''}`;
  } else {
    // Deep-dive master engineering script
    const stackSpecs = platforms.map((p) => `- **${PLATFORM_META[p].label}**: ${PLATFORM_META[p].stacksByDepth[depth]}`).join('\n');
    const featSpecs = featSlice.map((f, i) => `### F${i + 1}: ${f.title}\n- Requirement: ${f.desc}\n- Quality bar: Complete working interaction, clean empty/error states, zero dead buttons.`).join('\n\n');
    const rmFull = roadmap.map((p) => `### ${p.phase}: ${p.title} (${p.estTime} • budget ${p.tokenBudget})\n${p.tasks.map((t) => `- [ ] ${t}`).join('\n')}`).join('\n\n');
    const gameDetail = isGame
      ? `\n## Game Architecture & Juice\n- Decoupled fixed-timestep simulation loop (\`dt <= 0.05s\` clamped).\n- Scene state machine: \`TITLE -> PLAYING -> PAUSED -> GAMEOVER -> PLAYING\`.\n- Responsive keyboard + pointer/touch controls with instant restart hotkey (\`R\`).\n- Lightweight procedural audio synthesizer (unlock on first gesture + persistent mute flag).\n- Visual juice: easing tweens, subtle hitstop/shake, particle bursts, floating score deltas.\n`
      : '';

    script = `# MASTER ENGINEERING SCRIPT — ${idea.name}
> ${idea.tagline}
${seedMd}
${directive}

| Field | Value |
| --- | --- |
| Category | ${isGame ? 'Game' : 'Application'} / ${subLabel} |
| Depth Tier | ${depthInfo.label} |
| Est. AI Build Time | ${est.label} |
| Targets | ${platforms.map((p) => PLATFORM_META[p].short).join(', ')} |
| Palette Style | ${idea.styleName} |

## 1. Depth Constraint (Critical)
${depthInfo.fileRule}

## 2. Product Vision & Hook
- **Summary**: ${idea.pitch}
- **Why It Matters**: ${idea.whyNow}
- **Signature Hook**: ${idea.hook}
- **Primary Interaction**: ${idea.interaction}

## 3. Target Platform Stacks
${stackSpecs}

## 4. Visual Identity & Motion System
- Brand tokens:
  - \`--bg: ${idea.palette[0]}\`
  - \`--surface: ${idea.palette[1]}\`
  - \`--accent-primary: ${idea.palette[2]}\`
  - \`--accent-secondary: ${idea.palette[3]}\`
  - \`--ink: ${idea.palette[4]}\`
- Screens: ${idea.screens.join(' → ')}
- Motion: Use smooth spring easing (\`cubic-bezier(0.22, 1, 0.36, 1)\`), staggered panel entry, subtle micro-feedback, and \`@media (prefers-reduced-motion: reduce)\`.
${includeImageRefs ? `- Attached UI options: ${refFiles.map((f) => `\`ui-mockups/${f}\``).join(', ')} (Preferred: **${chosenStyle.label}** — \`${chosenStyle.file}\`).` : ''}
${gameDetail}
## 5. Module & Persistence Contracts
- **Engine / Logic**: ${idea.aiCore}
- **Storage**: ${idea.storage} (with safe parsing, default seed data, and export/reset flow)
- **Modules**: ${idea.modules.map((m) => `\`${m}\``).join(', ')}

## 6. Feature Specifications
${featSpecs}

## 7. File Tree
\`\`\`text
${buildFileTree(idea, platforms, depth, false)}
\`\`\`

## 8. Phased Roadmap
${rmFull}

${includeSelfVerify ? `## 9. Verification Checklist\n1. Clean launch/build succeeds across all selected targets.\n2. Every feature works end-to-end with zero console or runtime errors.\n3. Persistence survives reload and invalid input recovers gracefully.\n4. UI faithfully reflects the preferred mockup style, palette, and motion polish.\n5. ${depth === 'industry' ? 'Automated unit & smoke tests pass; keyboard nav & WCAG AA contrast verified.' : 'Responsive desktop and mobile layouts checked with zero overflow.'}` : ''}`;
  }

  const verbosePrompt = buildNaiveVerbosePrompt(idea, platforms, depth, styleIds);
  const activeTokens = estimateTokens(script);
  const verboseTokens = estimateTokens(verbosePrompt);
  const deltaPct = Math.round(((verboseTokens - activeTokens) / Math.max(1, verboseTokens)) * 100);

  return {
    script: script.trim(),
    activeTokens,
    verboseTokens,
    deltaPct,
    chars: script.trim().length,
    lines: script.trim().split('\n').length,
    estTime: est,
    roadmap
  };
}
