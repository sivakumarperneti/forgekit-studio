// ForgeKit Studio Visual Engine:
// 4 genuinely distinct, non-SparkScript UI Mockup Option PNG renderers + live 60fps Canvas Motion Previews.

function rr(ctx, x, y, w, h, r = 10) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function box(ctx, x, y, w, h, r, fill, stroke = null, lw = 1) {
  rr(ctx, x, y, w, h, r);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}

function clipText(ctx, text, maxW) {
  if (!text) return '';
  if (ctx.measureText(text).width <= maxW) return text;
  let s = String(text);
  while (s.length > 1 && ctx.measureText(s + '…').width > maxW) s = s.slice(0, -1);
  return s + '…';
}

function hexA(hex, a = 1) {
  const c = (hex || '#1d4ed8').replace('#', '');
  const full = c.length === 3 ? c.split('').map((x) => x + x).join('') : c.padEnd(6, '0').slice(0, 6);
  const n = parseInt(full, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

function isDarkHex(hex) {
  const c = (hex || '#ffffff').replace('#', '');
  const n = parseInt(c.padEnd(6, '0').slice(0, 6), 16);
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum < 0.45;
}

function toArtifact(canvas, id, filename, title, meta) {
  return new Promise((resolve) => {
    const dataUrl = canvas.toDataURL('image/png');
    canvas.toBlob((blob) => resolve({ id, filename, title, meta, dataUrl, blob, width: canvas.width, height: canvas.height }), 'image/png');
  });
}

// ===== OPTION 1: EDITORIAL LIGHT SAAS (Warm Alabaster, Notion / Stripe / Apple feel) =====
async function renderEditorialOption(idea, platforms) {
  const W = 1200, H = 760;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');

  const pal = idea.palette || ['#FAF7F2', '#FFFFFF', '#C2410C', '#1E293B', '#18181B'];
  const bg = isDarkHex(pal[0]) ? '#FAF8F5' : pal[0];
  const acc1 = pal[2];
  const acc2 = pal[3];
  const ink = '#18181B';
  const muted = '#57534E';
  const line = 'rgba(24,24,27,0.10)';
  const font = 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif';
  const serif = 'Georgia, Cambria, "Times New Roman", serif';
  const mono = 'JetBrains Mono, ui-monospace, monospace';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle top editorial header bar
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, 62);
  ctx.strokeStyle = line;
  ctx.beginPath(); ctx.moveTo(0, 62); ctx.lineTo(W, 62); ctx.stroke();

  // Brand mark + nav
  box(ctx, 44, 18, 28, 28, 7, acc1);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 14px ${font}`;
  ctx.fillText(idea.name.charAt(0).toUpperCase(), 53, 37);
  ctx.fillStyle = ink;
  ctx.font = `700 16px ${font}`;
  ctx.fillText(clipText(ctx, idea.name, 180), 82, 38);

  idea.screens.slice(0, 4).forEach((sc, i) => {
    ctx.fillStyle = i === 0 ? ink : muted;
    ctx.font = `${i === 0 ? '700' : '500'} 13.5px ${font}`;
    ctx.fillText(clipText(ctx, sc, 110), 310 + i * 118, 37);
    if (i === 0) {
      ctx.fillStyle = acc1;
      ctx.fillRect(310, 58, 56, 3);
    }
  });

  box(ctx, W - 186, 15, 142, 33, 8, ink);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `600 12.5px ${font}`;
  ctx.fillText(idea.mainCategory === 'games' ? 'Play Demo' : 'New Entry', W - 146, 36);

  // Hero editorial block
  ctx.fillStyle = acc1;
  ctx.font = `700 11.5px ${mono}`;
  ctx.fillText(`OPTION 01  /  EDITORIAL LIGHT  •  ${platforms.join(' + ').toUpperCase()}`, 48, 108);

  ctx.fillStyle = ink;
  ctx.font = `700 44px ${serif}`;
  ctx.fillText(clipText(ctx, idea.name, 680), 48, 162);

  ctx.fillStyle = muted;
  ctx.font = `400 17px ${font}`;
  ctx.fillText(clipText(ctx, idea.tagline, 720), 48, 196);

  // Two-column magazine content cards
  // Left primary white card (list / table / stage)
  box(ctx, 48, 228, 692, 480, 16, '#FFFFFF', line, 1.2);
  ctx.fillStyle = ink;
  ctx.font = `700 16px ${font}`;
  ctx.fillText(idea.mainCategory === 'games' ? 'Featured Mode & Progression' : 'Active Workspace Queue', 76, 266);
  ctx.fillStyle = muted;
  ctx.font = `500 12.5px ${font}`;
  ctx.fillText('Clean typographic density with generous whitespace', 76, 287);

  // Clean horizontal rows
  idea.features.slice(0, 5).forEach((f, i) => {
    const ry = 312 + i * 74;
    if (i > 0) {
      ctx.strokeStyle = line;
      ctx.beginPath(); ctx.moveTo(76, ry - 10); ctx.lineTo(712, ry - 10); ctx.stroke();
    }
    box(ctx, 76, ry + 4, 34, 34, 9, hexA(i % 2 === 0 ? acc1 : acc2, 0.12));
    ctx.fillStyle = i % 2 === 0 ? acc1 : acc2;
    ctx.font = `700 12px ${mono}`;
    ctx.fillText(`0${i + 1}`, 85, ry + 25);

    ctx.fillStyle = ink;
    ctx.font = `700 14.5px ${font}`;
    ctx.fillText(clipText(ctx, f.title, 480), 126, ry + 19);
    ctx.fillStyle = muted;
    ctx.font = `400 12.5px ${font}`;
    ctx.fillText(clipText(ctx, f.desc, 480), 126, ry + 39);

    box(ctx, 636, ry + 10, 72, 24, 999, i === 0 ? hexA(acc1, 0.14) : '#F5F5F4');
    ctx.fillStyle = i === 0 ? acc1 : muted;
    ctx.font = `700 10.5px ${mono}`;
    ctx.fillText(i === 0 ? 'ACTIVE' : 'READY', 651, ry + 26);
  });

  // Right editorial summary rail
  box(ctx, 764, 228, 388, 220, 16, acc1);
  ctx.fillStyle = 'rgba(255,255,255,0.78)';
  ctx.font = `700 11px ${mono}`;
  ctx.fillText((idea.metrics[0]?.label || 'PRIMARY KPI').toUpperCase(), 792, 266);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 54px ${serif}`;
  ctx.fillText(clipText(ctx, idea.metrics[0]?.value || '94%', 330), 792, 336);
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = `500 14px ${font}`;
  ctx.fillText(clipText(ctx, idea.metrics[0]?.delta || 'On track', 330), 792, 370);
  // Crisp thin progress bar
  box(ctx, 792, 400, 332, 8, 4, 'rgba(255,255,255,0.28)');
  box(ctx, 792, 400, 248, 8, 4, '#FFFFFF');

  // Bottom right editorial card with warm chart bars
  box(ctx, 764, 470, 388, 238, 16, '#FFFFFF', line, 1.2);
  ctx.fillStyle = ink;
  ctx.font = `700 15px ${font}`;
  ctx.fillText('Weekly Momentum', 792, 506);
  const bars = [0.42, 0.65, 0.52, 0.78, 0.69, 0.92, 0.8];
  bars.forEach((v, i) => {
    const bx = 796 + i * 48;
    const bh = v * 126;
    box(ctx, bx, 660 - bh, 28, bh, 6, i === 5 ? acc1 : hexA(acc2, 0.22));
    ctx.fillStyle = muted;
    ctx.font = `600 10.5px ${mono}`;
    ctx.fillText(['M', 'T', 'W', 'T', 'F', 'S', 'S'][i], bx + 9, 682);
  });

  // Footer token stamp
  ctx.fillStyle = muted;
  ctx.font = `600 10.5px ${mono}`;
  ctx.fillText(`STYLE: ${idea.styleName.toUpperCase()}  •  ${bg} / #FFFFFF / ${acc1} / ${acc2}`, 48, 738);

  return toArtifact(cv, 'editorial', 'option-1-editorial.png', 'Option 1: Editorial Light', `${W}×${H} PNG • Warm SaaS layout`);
}

// ===== OPTION 2: MODERN BENTO GRID (Asymmetric bold color tiles, Apple / Raycast / Linear vibe) =====
async function renderBentoOption(idea, platforms) {
  const W = 1200, H = 760;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');

  const pal = idea.palette || ['#F4F6FA', '#FFFFFF', '#1D4ED8', '#0F766E', '#0F172A'];
  const bg = '#EFECE6';
  const acc1 = pal[2];
  const acc2 = isDarkHex(pal[3]) ? '#0F766E' : pal[3];
  const dark = '#14171F';
  const font = 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif';
  const mono = 'JetBrains Mono, ui-monospace, monospace';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Clean header pill row
  box(ctx, 40, 26, 260, 44, 999, '#FFFFFF', 'rgba(20,23,31,0.08)', 1);
  box(ctx, 50, 34, 28, 28, 999, dark);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 13px ${font}`;
  ctx.fillText(idea.name.charAt(0).toUpperCase(), 59, 53);
  ctx.fillStyle = dark;
  ctx.font = `750 15px ${font}`;
  ctx.fillText(clipText(ctx, idea.name, 190), 88, 53);

  ctx.fillStyle = '#52525B';
  ctx.font = `700 11px ${mono}`;
  ctx.fillText(`OPTION 02 / BENTO GRID  •  ${platforms.map((p) => p.toUpperCase()).join(' + ')}`, W - 410, 53);

  // Row 1 Bento (3 asymmetric tiles)
  // Tile A: Big Brand Hero Tile (dark charcoal contrast)
  box(ctx, 40, 92, 540, 300, 28, dark);
  box(ctx, 72, 122, 118, 26, 999, hexA('#FFFFFF', 0.14));
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 10.5px ${mono}`;
  ctx.fillText(idea.mainCategory === 'games' ? 'GAME STUDIO' : 'APP WORKSPACE', 88, 139);
  ctx.font = `800 42px ${font}`;
  ctx.fillText(clipText(ctx, idea.name, 460), 72, 206);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `400 16px ${font}`;
  ctx.fillText(clipText(ctx, idea.tagline, 460), 72, 244);
  box(ctx, 72, 310, 178, 48, 14, acc1);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 14.5px ${font}`;
  ctx.fillText(idea.mainCategory === 'games' ? 'Launch Game  →' : 'Open Workspace →', 94, 340);

  // Tile B: Vivid Primary Accent Metric Tile
  box(ctx, 602, 92, 280, 300, 28, acc1);
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  ctx.font = `700 11.5px ${mono}`;
  ctx.fillText((idea.metrics[1]?.label || 'MOMENTUM').toUpperCase(), 630, 132);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 58px ${font}`;
  ctx.fillText(clipText(ctx, idea.metrics[1]?.value || '98%', 224), 630, 224);
  // Decorative rising circles
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(652 + i * 54, 326 - i * 14, 10 + i * 5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${0.22 + i * 0.16})`;
    ctx.fill();
  }

  // Tile C: Crisp White Module Stack Tile
  box(ctx, 904, 92, 256, 300, 28, '#FFFFFF', 'rgba(20,23,31,0.08)', 1);
  ctx.fillStyle = dark;
  ctx.font = `800 15px ${font}`;
  ctx.fillText('Quick Actions', 930, 130);
  idea.screens.slice(0, 4).forEach((s, i) => {
    box(ctx, 926, 152 + i * 54, 212, 44, 13, i === 0 ? hexA(acc2, 0.14) : '#F4F4F5');
    ctx.fillStyle = i === 0 ? acc2 : dark;
    ctx.font = `700 13px ${font}`;
    ctx.fillText(clipText(ctx, s, 160), 946, 179 + i * 54);
    ctx.fillText('↗', 1110, 179 + i * 54);
  });

  // Row 2 Bento (4 colorful tiles)
  // Tile D: Soft Tint Feature Highlight
  box(ctx, 40, 414, 340, 304, 28, '#FFFFFF', 'rgba(20,23,31,0.08)', 1);
  ctx.fillStyle = acc1;
  ctx.font = `700 11px ${mono}`;
  ctx.fillText('SIGNATURE HOOK', 68, 452);
  ctx.fillStyle = dark;
  ctx.font = `750 20px ${font}`;
  ctx.fillText(clipText(ctx, idea.features[0]?.title || 'Instant Clarity', 284), 68, 488);
  ctx.fillStyle = '#52525B';
  ctx.font = `400 13.5px ${font}`;
  ctx.fillText(clipText(ctx, idea.features[0]?.desc || idea.tagline, 284), 68, 520);
  // Pill badges
  idea.modules.slice(0, 3).forEach((m, i) => {
    box(ctx, 68, 560 + i * 42, 280, 32, 10, '#F4F4F5');
    ctx.fillStyle = acc2;
    ctx.beginPath(); ctx.arc(88, 576 + i * 42, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = dark;
    ctx.font = `600 12.5px ${font}`;
    ctx.fillText(clipText(ctx, m, 230), 104, 581 + i * 42);
  });

  // Tile E: Secondary Accent Visual Chart / Grid Tile
  box(ctx, 402, 414, 460, 304, 28, acc2);
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.font = `700 11px ${mono}`;
  ctx.fillText(idea.mainCategory === 'games' ? 'LEVEL & COMBO CURVE' : 'ACTIVITY DISTRIBUTION', 432, 452);
  const wavePts = [0.35, 0.52, 0.44, 0.72, 0.64, 0.88, 0.76, 0.94, 0.82];
  ctx.beginPath();
  wavePts.forEach((v, i) => {
    const px = 432 + i * 50;
    const py = 656 - v * 150;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.stroke();
  wavePts.forEach((v, i) => {
    const px = 432 + i * 50;
    const py = 656 - v * 150;
    ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF'; ctx.fill();
  });

  // Tile F: Warm Cream Compact KPIs
  box(ctx, 884, 414, 276, 142, 26, '#FEF3C7');
  ctx.fillStyle = '#92400E';
  ctx.font = `700 11px ${mono}`;
  ctx.fillText((idea.metrics[2]?.label || 'SPEED').toUpperCase(), 912, 450);
  ctx.font = `800 38px ${font}`;
  ctx.fillText(clipText(ctx, idea.metrics[2]?.value || '60 FPS', 220), 912, 502);
  ctx.font = `600 12.5px ${font}`;
  ctx.fillText(clipText(ctx, idea.metrics[2]?.delta || 'Smooth', 220), 912, 530);

  box(ctx, 884, 576, 276, 142, 26, '#FFFFFF', 'rgba(20,23,31,0.08)', 1);
  ctx.fillStyle = '#52525B';
  ctx.font = `700 11px ${mono}`;
  ctx.fillText((idea.metrics[3]?.label || 'STORAGE').toUpperCase(), 912, 612);
  ctx.fillStyle = dark;
  ctx.font = `800 34px ${font}`;
  ctx.fillText(clipText(ctx, idea.metrics[3]?.value || 'Local', 220), 912, 662);
  ctx.fillStyle = acc1;
  ctx.font = `700 12.5px ${font}`;
  ctx.fillText(clipText(ctx, idea.metrics[3]?.delta || 'Private', 220), 912, 690);

  return toArtifact(cv, 'bento', 'option-2-bento.png', 'Option 2: Modern Bento Grid', `${W}×${H} PNG • Bold asymmetric tiles`);
}

// ===== OPTION 3: SWISS HIGH-CONTRAST STUDIO (Crisp white, bold ink rules, single vivid accent) =====
async function renderSwissOption(idea, platforms) {
  const W = 1200, H = 760;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');

  const pal = idea.palette || ['#FFFFFF', '#FFFFFF', '#DC2626', '#111111', '#111111'];
  const acc = pal[2];
  const ink = '#111111';
  const muted = '#525252';
  const font = 'Helvetica Neue, Inter, Arial, sans-serif';
  const mono = 'JetBrains Mono, ui-monospace, monospace';

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  // Strict Swiss vertical column dividers
  ctx.strokeStyle = '#E5E5E5';
  ctx.lineWidth = 1;
  [48, 340, 820, 1152].forEach((x) => {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  });
  [84, 290, 560, 704].forEach((y) => {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  });

  // Top bold accent stripe
  ctx.fillStyle = acc;
  ctx.fillRect(0, 0, W, 10);

  // Header metadata
  ctx.fillStyle = ink;
  ctx.font = `800 18px ${font}`;
  ctx.fillText(clipText(ctx, idea.name.toUpperCase(), 260), 66, 54);
  ctx.fillStyle = muted;
  ctx.font = `600 11px ${mono}`;
  ctx.fillText(`03 / SWISS HIGH-CONTRAST  •  ${idea.mainCategory.toUpperCase()}`, 360, 52);
  ctx.fillStyle = acc;
  ctx.font = `700 11px ${mono}`;
  ctx.fillText(platforms.join(' / ').toUpperCase(), 840, 52);

  // Hero Poster Typography Row
  ctx.fillStyle = acc;
  ctx.font = `800 120px ${font}`;
  ctx.fillText('01', 62, 232);

  ctx.fillStyle = ink;
  ctx.font = `800 58px ${font}`;
  ctx.fillText(clipText(ctx, idea.name, 440), 360, 178);
  ctx.fillStyle = muted;
  ctx.font = `400 17px ${font}`;
  ctx.fillText(clipText(ctx, idea.tagline, 440), 360, 218);

  // Bold CTA block
  ctx.fillStyle = ink;
  ctx.fillRect(840, 134, 286, 104);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 11px ${mono}`;
  ctx.fillText('PRIMARY ACTION', 864, 166);
  ctx.font = `800 24px ${font}`;
  ctx.fillText(idea.mainCategory === 'games' ? 'START GAME →' : 'LAUNCH APP →', 864, 206);

  // Middle Row: Strict numbered feature grid
  ctx.fillStyle = ink;
  ctx.font = `700 11px ${mono}`;
  ctx.fillText('NAVIGATION', 66, 324);
  idea.screens.slice(0, 5).forEach((s, i) => {
    const sy = 358 + i * 38;
    if (i === 0) {
      ctx.fillStyle = acc;
      ctx.fillRect(48, sy - 20, 6, 26);
    }
    ctx.fillStyle = i === 0 ? ink : muted;
    ctx.font = `${i === 0 ? '800' : '500'} 15px ${font}`;
    ctx.fillText(clipText(ctx, s, 240), 66, sy);
  });

  // Feature matrix center
  ctx.fillStyle = ink;
  ctx.font = `700 11px ${mono}`;
  ctx.fillText('CORE SPECIFICATION MATRIX', 360, 324);
  idea.features.slice(0, 4).forEach((f, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const fx = 360 + col * 224;
    const fy = 354 + row * 94;
    ctx.fillStyle = acc;
    ctx.font = `800 12px ${mono}`;
    ctx.fillText(`F0${i + 1}`, fx, fy + 10);
    ctx.fillStyle = ink;
    ctx.font = `800 15px ${font}`;
    ctx.fillText(clipText(ctx, f.title, 206), fx, fy + 32);
    ctx.fillStyle = muted;
    ctx.font = `400 12px ${font}`;
    ctx.fillText(clipText(ctx, f.desc, 206), fx, fy + 54);
  });

  // Right bold geometric visual block
  ctx.fillStyle = '#F5F5F5';
  ctx.fillRect(840, 314, 286, 224);
  // Minimal Swiss circles & bar
  ctx.fillStyle = acc;
  ctx.beginPath(); ctx.arc(926, 424, 58, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = ink;
  ctx.fillRect(962, 366, 128, 116);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 32px ${mono}`;
  ctx.fillText(clipText(ctx, idea.metrics[0]?.value || '99%', 108), 978, 434);

  // Bottom KPI Strip
  idea.metrics.slice(0, 4).forEach((m, i) => {
    const mx = 66 + i * 276;
    ctx.fillStyle = muted;
    ctx.font = `700 10.5px ${mono}`;
    ctx.fillText(clipText(ctx, m.label.toUpperCase(), 240), mx, 600);
    ctx.fillStyle = i === 1 ? acc : ink;
    ctx.font = `800 36px ${font}`;
    ctx.fillText(clipText(ctx, m.value, 240), mx, 646);
    ctx.fillStyle = muted;
    ctx.font = `500 12px ${font}`;
    ctx.fillText(clipText(ctx, m.delta, 240), mx, 672);
  });

  // Footer
  ctx.fillStyle = ink;
  ctx.font = `700 10.5px ${mono}`;
  ctx.fillText(`DESIGN TOKENS: #FFFFFF / ${ink} / ${acc}  •  ZERO CLUTTER SWISS GRID`, 66, 736);

  return toArtifact(cv, 'swiss', 'option-3-swiss.png', 'Option 3: Swiss High-Contrast', `${W}×${H} PNG • Crisp architectural grid`);
}

// ===== OPTION 4: IMMERSIVE / GAME HUD or MULTI-DEVICE NATIVE SHOWCASE =====
async function renderImmersiveOption(idea, platforms) {
  const W = 1200, H = 760;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');

  const isGame = idea.mainCategory === 'games';
  const pal = idea.palette || ['#1D1833', '#282147', '#F59E0B', '#EC4899', '#FFF8EB'];
  const font = 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif';
  const mono = 'JetBrains Mono, ui-monospace, monospace';

  if (isGame) {
    // Rich Stylized Game Canvas + HUD!
    const bgTop = isDarkHex(pal[0]) ? pal[0] : '#1E293B';
    const bgBot = isDarkHex(pal[1]) ? pal[1] : '#334155';
    const acc1 = pal[2];
    const acc2 = pal[3];

    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, bgTop);
    sky.addColorStop(1, bgBot);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Warm sun / horizon disk
    ctx.beginPath();
    ctx.arc(820, 320, 145, 0, Math.PI * 2);
    const sunG = ctx.createLinearGradient(820, 175, 820, 465);
    sunG.addColorStop(0, acc1);
    sunG.addColorStop(1, hexA(acc2, 0.25));
    ctx.fillStyle = sunG;
    ctx.fill();

    // Parallax hills / towers
    ctx.fillStyle = hexA('#000000', 0.22);
    const towers = [[0, 470, 180], [160, 410, 140], [280, 450, 210], [470, 390, 130], [590, 430, 190], [770, 460, 160], [920, 380, 180], [1080, 430, 140]];
    towers.forEach(([x, y, w]) => ctx.fillRect(x, y, w, H - y));

    // Playable floating platforms / tiles
    const plats = [[120, 560, 230], [400, 490, 210], [670, 430, 220], [920, 510, 200]];
    plats.forEach(([px, py, pw]) => {
      box(ctx, px, py, pw, 36, 10, '#F8FAFC');
      box(ctx, px, py + 24, pw, 16, 6, acc1);
    });

    // Collectibles (glowing coins/gems)
    [[455, 444], [505, 444], [555, 444], [730, 384], [780, 366], [830, 384]].forEach(([cx, cy]) => {
      ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx.fillStyle = '#FACC15'; ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.stroke();
    });

    // Player character mid-leap with trail
    for (let i = 1; i <= 4; i++) {
      box(ctx, 290 - i * 24, 462 + i * 10, 42 - i * 5, 42 - i * 5, 12, hexA(acc2, 0.25 - i * 0.04));
    }
    box(ctx, 300, 448, 52, 52, 14, acc2, '#FFFFFF', 3);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(326, 462, 12, 8); // visor eye

    // Top Game HUD Bar
    box(ctx, 34, 26, 260, 62, 16, 'rgba(15,23,42,0.72)', 'rgba(255,255,255,0.18)', 1.5);
    ctx.fillStyle = '#FDE68A';
    ctx.font = `700 10.5px ${mono}`;
    ctx.fillText('HEALTH / SHIELD', 54, 49);
    // Hearts/bars
    for (let h = 0; h < 4; h++) {
      box(ctx, 54 + h * 50, 58, 42, 16, 6, h < 3 ? '#F43F5E' : 'rgba(255,255,255,0.2)');
    }

    // Center Score Banner
    box(ctx, 430, 26, 340, 66, 16, 'rgba(15,23,42,0.72)', acc1, 2);
    ctx.fillStyle = acc1;
    ctx.font = `700 11px ${mono}`;
    ctx.fillText('SCORE  •  COMBO x14', 524, 49);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 30px ${mono}`;
    ctx.fillText(clipText(ctx, idea.metrics[0]?.value || '48,920', 220), 530, 80);

    // Right Pause + Minimap
    box(ctx, 940, 26, 226, 108, 16, 'rgba(15,23,42,0.72)', 'rgba(255,255,255,0.18)', 1.5);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = `700 10.5px ${mono}`;
    ctx.fillText('STAGE MAP  •  60 FPS', 960, 49);
    plats.forEach(([px, py, pw]) => {
      box(ctx, 960 + px * 0.15, 62 + (py - 380) * 0.25, pw * 0.15, 6, 3, acc1);
    });
    ctx.beginPath(); ctx.arc(1010, 84, 5, 0, Math.PI * 2); ctx.fillStyle = acc2; ctx.fill();

    // Bottom Touch / Key Action Dock
    box(ctx, 34, H - 102, 230, 70, 18, 'rgba(15,23,42,0.72)', 'rgba(255,255,255,0.2)', 1.5);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 14px ${mono}`;
    ctx.fillText('◀   MOVE   ▶', 84, H - 62);

    box(ctx, W - 266, H - 102, 232, 70, 18, acc1, '#FFFFFF', 2);
    ctx.fillStyle = '#0F172A';
    ctx.font = `800 17px ${font}`;
    ctx.fillText('JUMP / DASH  [SPACE]', W - 242, H - 60);

    // Title tag
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 22px ${font}`;
    ctx.fillText(clipText(ctx, `${idea.name} — Live Game HUD`, 480), 420, H - 58);

    return toArtifact(cv, 'immersive', 'option-4-immersive.png', 'Option 4: Live Game HUD', `${W}×${H} PNG • Playable arena & controls`);
  }

  // APPLICATION: Sleek Multi-Platform Showcase (Desktop + Mobile frame side by side!)
  const bg = '#E8ECF2';
  const acc1 = pal[2];
  const acc2 = pal[3];
  const ink = '#0F172A';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = ink;
  ctx.font = `700 11.5px ${mono}`;
  ctx.fillText(`OPTION 04  /  CROSS-PLATFORM NATIVE SUITE  •  ${platforms.join(' + ').toUpperCase()}`, 48, 44);

  // Desktop App Frame
  box(ctx, 48, 72, 810, 620, 18, '#FFFFFF', 'rgba(15,23,42,0.12)', 1.5);
  box(ctx, 48, 72, 810, 44, 18, '#F8FAFC', 'rgba(15,23,42,0.08)', 1);
  ctx.fillStyle = '#F8FAFC'; ctx.fillRect(49, 98, 808, 18);
  ['#EF4444', '#F59E0B', '#10B981'].forEach((c, i) => {
    ctx.beginPath(); ctx.arc(74 + i * 18, 94, 5.5, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill();
  });
  ctx.fillStyle = '#475569';
  ctx.font = `600 12px ${mono}`;
  ctx.fillText(`${idea.name} Desktop (${platforms.includes('linux') ? 'Linux GTK4' : 'Web App'})`, 146, 98);

  // Left sidebar
  box(ctx, 68, 134, 178, 536, 12, '#F1F5F9');
  idea.screens.slice(0, 5).forEach((s, i) => {
    box(ctx, 80, 154 + i * 44, 154, 34, 8, i === 0 ? acc1 : 'transparent');
    ctx.fillStyle = i === 0 ? '#FFFFFF' : '#475569';
    ctx.font = `600 12.5px ${font}`;
    ctx.fillText(clipText(ctx, s, 126), 96, 176 + i * 44);
  });

  // Main desktop stage
  ctx.fillStyle = ink;
  ctx.font = `800 28px ${font}`;
  ctx.fillText(clipText(ctx, idea.name, 520), 270, 170);
  ctx.fillStyle = '#64748B';
  ctx.font = `400 13.5px ${font}`;
  ctx.fillText(clipText(ctx, idea.tagline, 540), 270, 196);

  // 3 KPI tiles
  idea.metrics.slice(0, 3).forEach((m, i) => {
    box(ctx, 270 + i * 190, 220, 176, 86, 12, '#F8FAFC', 'rgba(15,23,42,0.08)', 1);
    ctx.fillStyle = '#64748B';
    ctx.font = `700 10.5px ${mono}`;
    ctx.fillText(clipText(ctx, m.label.toUpperCase(), 144), 286 + i * 190, 246);
    ctx.fillStyle = i === 0 ? acc1 : ink;
    ctx.font = `800 25px ${font}`;
    ctx.fillText(clipText(ctx, m.value, 144), 286 + i * 190, 278);
    ctx.fillStyle = '#059669';
    ctx.font = `600 11px ${font}`;
    ctx.fillText(clipText(ctx, m.delta, 144), 286 + i * 190, 296);
  });

  // Visual workflow cards
  box(ctx, 270, 328, 560, 342, 14, '#FFFFFF', 'rgba(15,23,42,0.1)', 1);
  ctx.fillStyle = ink;
  ctx.font = `700 14.5px ${font}`;
  ctx.fillText('Live Core Workflow', 294, 362);
  idea.features.slice(0, 4).forEach((f, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const fx = 294 + col * 260, fy = 386 + row * 126;
    box(ctx, fx, fy, 244, 108, 12, i === 0 ? hexA(acc1, 0.08) : '#F8FAFC', i === 0 ? acc1 : 'rgba(15,23,42,0.08)', 1.2);
    ctx.fillStyle = ink;
    ctx.font = `700 13.5px ${font}`;
    ctx.fillText(clipText(ctx, f.title, 210), fx + 16, fy + 34);
    ctx.fillStyle = '#475569';
    ctx.font = `400 11.8px ${font}`;
    ctx.fillText(clipText(ctx, f.desc, 210), fx + 16, fy + 58);
    box(ctx, fx + 16, fy + 76, 68, 18, 999, i === 0 ? acc1 : acc2);
  });

  // Companion Mobile Phone Frame (Android / Responsive)
  box(ctx, 886, 124, 266, 568, 34, '#0F172A');
  box(ctx, 898, 136, 242, 544, 26, '#FFFFFF');
  ctx.fillStyle = '#0F172A';
  ctx.font = `700 10px ${mono}`;
  ctx.fillText('9:41', 922, 162);
  box(ctx, 984, 150, 70, 14, 7, '#0F172A');

  ctx.fillStyle = acc1;
  ctx.font = `700 9.5px ${mono}`;
  ctx.fillText('MOBILE COMPANION', 918, 198);
  ctx.fillStyle = ink;
  ctx.font = `800 20px ${font}`;
  ctx.fillText(clipText(ctx, idea.name, 198), 918, 224);
  box(ctx, 918, 244, 202, 118, 16, acc1);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `800 32px ${font}`;
  ctx.fillText(clipText(ctx, idea.metrics[0]?.value || '94%', 168), 938, 306);
  ctx.font = `600 11px ${font}`;
  ctx.fillText(clipText(ctx, idea.metrics[0]?.label || 'Primary Metric', 168), 938, 332);

  idea.features.slice(0, 3).forEach((f, i) => {
    box(ctx, 918, 382 + i * 74, 202, 62, 12, '#F8FAFC', 'rgba(15,23,42,0.08)', 1);
    ctx.fillStyle = ink;
    ctx.font = `700 12px ${font}`;
    ctx.fillText(clipText(ctx, f.title, 174), 932, 408 + i * 74);
    ctx.fillStyle = '#64748B';
    ctx.font = `400 10.5px ${font}`;
    ctx.fillText(clipText(ctx, f.desc, 174), 932, 428 + i * 74);
  });

  // Mobile bottom nav bar
  box(ctx, 918, 616, 202, 44, 14, '#0F172A');
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `600 10.5px ${font}`;
  ctx.fillText('Home    Feed    Sync', 956, 642);

  return toArtifact(cv, 'immersive', 'option-4-immersive.png', 'Option 4: Cross-Platform Suite', `${W}×${H} PNG • Desktop + Mobile view`);
}

export async function renderSelectedMockupOptions(idea, platforms, styleIds = ['editorial', 'bento', 'swiss', 'immersive']) {
  const results = [];
  for (const id of styleIds) {
    if (id === 'editorial') results.push(await renderEditorialOption(idea, platforms));
    else if (id === 'bento') results.push(await renderBentoOption(idea, platforms));
    else if (id === 'swiss') results.push(await renderSwissOption(idea, platforms));
    else if (id === 'immersive') results.push(await renderImmersiveOption(idea, platforms));
  }
  return results;
}

// ===== LIVE 60FPS ANIMATED MOTION PREVIEWS (Hero + Workspace) =====
let heroRaf = 0;
let wsRaf = 0;
let currentHeroScene = 0;

export function setHeroMotionScene(idx) {
  currentHeroScene = idx;
}

export function startHeroMotion(canvas) {
  if (!canvas) return;
  cancelAnimationFrame(heroRaf);
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  let t = 0;

  function draw() {
    t += 0.025;
    if (currentHeroScene === 0) {
      // Scene 0: Editorial Light SaaS live animation
      ctx.fillStyle = '#FAF7F2';
      ctx.fillRect(0, 0, W, H);
      box(ctx, 26, 24, W - 52, 44, 10, '#FFFFFF', '#E7E5E4', 1);
      box(ctx, 40, 36, 20, 20, 5, '#C2410C');
      ctx.fillStyle = '#18181B';
      ctx.font = '700 13px Inter, sans-serif';
      ctx.fillText('LedgerMint — Editorial Light', 70, 51);
      box(ctx, 26, 86, 330, 276, 14, '#FFFFFF', '#E7E5E4', 1);
      ctx.fillStyle = '#18181B';
      ctx.font = '700 22px Georgia, serif';
      ctx.fillText('Monthly Runway', 48, 128);
      for (let i = 0; i < 6; i++) {
        const val = 0.45 + 0.35 * Math.sin(t + i * 0.7);
        const bh = val * 140;
        box(ctx, 56 + i * 46, 326 - bh, 30, bh, 6, i === 4 ? '#C2410C' : '#E7E5E4');
      }
      box(ctx, 376, 86, 198, 130, 14, '#C2410C');
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 11px ui-monospace, monospace';
      ctx.fillText('SAFE TO SPEND', 398, 118);
      ctx.font = '700 32px Georgia, serif';
      ctx.fillText('$' + (4210 + Math.round(Math.sin(t * 0.9) * 90)).toLocaleString(), 398, 166);
      box(ctx, 376, 232, 198, 130, 14, '#FFFFFF', '#E7E5E4', 1);
      ctx.fillStyle = '#18181B';
      ctx.font = '700 12px Inter, sans-serif';
      ctx.fillText('Invoice Progress', 398, 266);
      const pw = 95 + Math.sin(t * 0.8) * 42;
      box(ctx, 398, 286, 152, 10, 5, '#F5F5F4');
      box(ctx, 398, 286, pw, 10, 5, '#15803D');
    } else if (currentHeroScene === 1) {
      // Scene 1: Bento Workspace Grid animation
      ctx.fillStyle = '#EFECE6';
      ctx.fillRect(0, 0, W, H);
      box(ctx, 26, 26, 290, 164, 22, '#14171F');
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 22px Inter, sans-serif';
      ctx.fillText('ReleaseGrid', 52, 76);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '400 12.5px Inter, sans-serif';
      ctx.fillText('Bento layout • Real-time gates', 52, 102);
      box(ctx, 52, 130, 110, 32, 10, '#1D4ED8');
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 11.5px Inter, sans-serif';
      ctx.fillText('Ship v2.4 →', 72, 150);

      box(ctx, 334, 26, 240, 164, 22, '#0F766E');
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 44px Inter, sans-serif';
      ctx.fillText((92 + Math.round(Math.sin(t) * 4)) + '%', 362, 116);
      ctx.font = '600 12px ui-monospace, monospace';
      ctx.fillText('GATE READINESS', 362, 148);

      const pulseY = Math.sin(t * 1.4) * 4;
      box(ctx, 26, 208 + pulseY * 0.5, 190, 156, 22, '#FEF3C7');
      ctx.fillStyle = '#92400E';
      ctx.font = '800 32px Inter, sans-serif';
      ctx.fillText('24', 52, 278 + pulseY * 0.5);
      ctx.font = '600 12px Inter, sans-serif';
      ctx.fillText('Endpoints Live', 52, 306 + pulseY * 0.5);

      box(ctx, 234, 208, 340, 156, 22, '#FFFFFF');
      ctx.beginPath();
      for (let i = 0; i < 16; i++) {
        const px = 262 + i * 19;
        const py = 296 + Math.sin(t * 1.6 + i * 0.55) * 34;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 3.5;
      ctx.stroke();
    } else {
      // Scene 2: Live Animated Game HUD!
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, '#1D1833');
      sky.addColorStop(1, '#3B2C5F');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);
      ctx.beginPath(); ctx.arc(430, 155, 68, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B'; ctx.fill();

      // Scrolling platforms
      const offset = (t * 68) % 240;
      for (let i = -1; i < 4; i++) {
        const px = i * 240 - offset;
        const py = 278 + (i % 2) * 26;
        box(ctx, px, py, 165, 22, 7, '#FFF8EB');
        box(ctx, px, py + 15, 165, 9, 4, '#EC4899');
      }
      // Bouncing player
      const bounce = Math.abs(Math.sin(t * 2.8)) * 84;
      box(ctx, 130, 222 - bounce, 34, 34, 9, '#EC4899', '#FFFFFF', 2.5);
      // Floating coin
      ctx.beginPath(); ctx.arc(360, 178 + Math.sin(t * 3) * 14, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#FACC15'; ctx.fill();

      box(ctx, 20, 18, 170, 38, 10, 'rgba(0,0,0,0.45)');
      ctx.fillStyle = '#FDE68A';
      ctx.font = '700 13px ui-monospace, monospace';
      ctx.fillText('SCORE ' + (1200 + Math.floor(t * 42)), 36, 42);
      box(ctx, W - 134, 18, 114, 38, 10, '#F59E0B');
      ctx.fillStyle = '#18181B';
      ctx.font = '800 12px Inter, sans-serif';
      ctx.fillText('COMBO x14', W - 114, 42);
    }

    heroRaf = requestAnimationFrame(draw);
  }
  heroRaf = requestAnimationFrame(draw);
}

export function startWorkspaceMotion(canvas, idea) {
  if (!canvas || !idea) return;
  cancelAnimationFrame(wsRaf);
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const pal = idea.palette || ['#FAF7F2', '#FFFFFF', '#1D4ED8', '#059669', '#0F172A'];
  const isGame = idea.mainCategory === 'games';
  let t = 0;

  function frame() {
    t += 0.03;
    if (isGame) {
      ctx.fillStyle = isDarkHex(pal[0]) ? pal[0] : '#1E293B';
      ctx.fillRect(0, 0, W, H);
      // Subtle sun
      ctx.beginPath(); ctx.arc(W * 0.72, H * 0.42, 46, 0, Math.PI * 2);
      ctx.fillStyle = hexA(pal[2], 0.85); ctx.fill();
      // Moving tiles
      const shift = (t * 60) % 160;
      for (let i = -1; i < 4; i++) {
        const x = i * 160 - shift;
        box(ctx, x, 176 + (i % 2) * 16, 116, 18, 6, '#F8FAFC');
      }
      const jump = Math.abs(Math.sin(t * 2.5)) * 58;
      box(ctx, 88, 138 - jump, 28, 28, 8, pal[3], '#FFFFFF', 2);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 11px ui-monospace, monospace';
      ctx.fillText(`${idea.name.toUpperCase()} • ${100 + Math.floor(t * 30)} PTS`, 18, 26);
    } else {
      ctx.fillStyle = isDarkHex(pal[0]) ? '#F4F6FA' : pal[0];
      ctx.fillRect(0, 0, W, H);
      // Animated brand header
      box(ctx, 18, 16, W - 36, 30, 8, '#FFFFFF', 'rgba(15,23,42,0.1)', 1);
      box(ctx, 28, 24, 14, 14, 4, pal[2]);
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11.5px Inter, sans-serif';
      ctx.fillText(clipText(ctx, idea.name, 260), 49, 35);
      // Animated bars / cards
      box(ctx, 18, 58, 250, 164, 12, '#FFFFFF', 'rgba(15,23,42,0.08)', 1);
      for (let i = 0; i < 6; i++) {
        const bh = 28 + Math.abs(Math.sin(t * 0.9 + i * 0.65)) * 102;
        box(ctx, 36 + i * 36, 206 - bh, 22, bh, 5, i === 3 ? pal[2] : hexA(pal[3], 0.25));
      }
      const cardOffset = Math.sin(t * 1.1) * 4;
      box(ctx, 282, 58 + cardOffset, 160, 74, 12, pal[2]);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 24px Inter, sans-serif';
      ctx.fillText(clipText(ctx, idea.metrics[0]?.value || '94%', 130), 300, 102 + cardOffset);
      ctx.font = '600 10px ui-monospace, monospace';
      ctx.fillText(clipText(ctx, (idea.metrics[0]?.label || 'LIVE').toUpperCase(), 130), 300, 120 + cardOffset);

      box(ctx, 282, 144, 160, 78, 12, '#FFFFFF', 'rgba(15,23,42,0.08)', 1);
      const pw = 60 + (Math.sin(t * 0.9) * 0.5 + 0.5) * 68;
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 11px Inter, sans-serif';
      ctx.fillText('Flow Progress', 298, 174);
      box(ctx, 298, 190, 128, 9, 4, '#E2E8F0');
      box(ctx, 298, 190, pw, 9, 4, pal[3]);
    }
    wsRaf = requestAnimationFrame(frame);
  }
  wsRaf = requestAnimationFrame(frame);
}

export function stopWorkspaceMotion() {
  cancelAnimationFrame(wsRaf);
}
