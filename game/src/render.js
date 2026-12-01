// Sunnybrook Garden — rendering: the canvas garden plus the DOM panels
// (calendar, seed pouch, harvest basket, toolbelt). All art is drawn in
// code: soil beds, plants at four growth stages, weeds, aphids, sparkles.
var canvas = document.getElementById('garden');
var ctx = canvas.getContext('2d');

var BED_W = 190, BED_H = 150, GAP_X = 22, GAP_Y = 22, OX = 22, OY = 24;
var mouse = { x: -1, y: -1, inside: false };

function bedRect(i) {
  var col = i % COLS, row = Math.floor(i / COLS);
  return { x: OX + col * (BED_W + GAP_X), y: OY + row * (BED_H + GAP_Y), w: BED_W, h: BED_H };
}
function bedCenter(i) {
  var r = bedRect(i);
  return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
}
function bedAtPoint(x, y) {
  for (var i = 0; i < G.beds.length; i++) {
    var r = bedRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return i;
  }
  return -1;
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawLeaf(x, y, size, color, angle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, size, size * 0.45, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Draw one plant at its growth stage, centred at (cx, baseY).
function drawPlant(cx, baseY, crop, stage, ready, t) {
  var col = crop.color;
  ctx.strokeStyle = '#2d6a2e';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  if (stage === 0) {
    // Sprout: two tiny leaves.
    drawLeaf(cx - 7, baseY - 8, 9, '#7ec850', -0.5);
    drawLeaf(cx + 7, baseY - 8, 9, '#7ec850', 0.5);
    ctx.beginPath(); ctx.moveTo(cx, baseY); ctx.lineTo(cx, baseY - 10); ctx.stroke();
  } else if (stage === 1) {
    // Growing: short stem with leaves.
    ctx.beginPath(); ctx.moveTo(cx, baseY); ctx.lineTo(cx, baseY - 28); ctx.stroke();
    drawLeaf(cx - 12, baseY - 14, 11, '#5fb23e', -0.6);
    drawLeaf(cx + 12, baseY - 18, 11, '#6fbf4a', 0.6);
    drawLeaf(cx, baseY - 30, 9, '#7ec850', 0);
  } else if (stage === 2) {
    // Mature: tall stem, broad leaves, a bud.
    ctx.beginPath(); ctx.moveTo(cx, baseY); ctx.lineTo(cx, baseY - 52); ctx.stroke();
    drawLeaf(cx - 20, baseY - 22, 15, '#4da32f', -0.7);
    drawLeaf(cx + 20, baseY - 30, 15, '#5fb23e', 0.7);
    drawLeaf(cx - 14, baseY - 44, 12, '#6fbf4a', -0.4);
    drawLeaf(cx + 14, baseY - 46, 12, '#7ec850', 0.4);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(cx, baseY - 58, 8, 0, Math.PI * 2); ctx.fill();
  } else {
    // Ready: full plant carrying its fruit, with a golden sparkle.
    ctx.beginPath(); ctx.moveTo(cx, baseY); ctx.lineTo(cx, baseY - 56); ctx.stroke();
    drawLeaf(cx - 22, baseY - 24, 16, '#4da32f', -0.7);
    drawLeaf(cx + 22, baseY - 32, 16, '#5fb23e', 0.7);
    drawLeaf(cx - 15, baseY - 48, 13, '#6fbf4a', -0.4);
    drawLeaf(cx + 15, baseY - 50, 13, '#7ec850', 0.4);
    ctx.font = '34px serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(crop.icon, cx, baseY - 62);
    var tw = 0.6 + 0.4 * Math.sin(t / 300);
    ctx.save();
    ctx.globalAlpha = tw;
    ctx.fillStyle = '#ffd23f';
    ctx.font = '20px serif';
    ctx.fillText('✦', cx + 26, baseY - 78);
    ctx.fillText('✦', cx - 28, baseY - 66);
    ctx.restore();
  }
  void ready;
}

function drawWeed(x, y) {
  ctx.strokeStyle = '#3f7d2c';
  ctx.lineWidth = 3;
  for (var k = -1; k <= 1; k++) {
    ctx.beginPath();
    ctx.moveTo(x + k * 12, y);
    ctx.quadraticCurveTo(x + k * 16, y - 18, x + k * 22, y - 26);
    ctx.stroke();
  }
  ctx.font = '16px serif';
  ctx.fillText('🌿', x + 26, y - 8);
}

function drawWateringCan(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // Body
  ctx.fillStyle = '#4a90d9';
  roundRect(-22, -14, 44, 30, 8);
  ctx.fill();
  ctx.strokeStyle = '#2f6db3';
  ctx.lineWidth = 3;
  ctx.stroke();
  // Spout
  ctx.beginPath();
  ctx.moveTo(20, -6);
  ctx.lineTo(38, -22);
  ctx.lineTo(44, -16);
  ctx.lineTo(26, 2);
  ctx.closePath();
  ctx.fillStyle = '#4a90d9';
  ctx.fill();
  ctx.stroke();
  // Rose (sprinkler head)
  ctx.fillStyle = '#7fb7e8';
  ctx.beginPath(); ctx.arc(42, -20, 6, 0, Math.PI * 2); ctx.fill();
  // Handle
  ctx.beginPath();
  ctx.arc(-24, 2, 12, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  // Water drops from the rose
  ctx.fillStyle = '#7cc4f5';
  ctx.beginPath(); ctx.arc(48, -8, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(54, 0, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawBed(i, t) {
  var r = bedRect(i);
  var bed = G.beds[i];
  var hover = bedAtPoint(mouse.x, mouse.y) === i;
  // Soil
  ctx.fillStyle = bed.moisture > 0 ? '#6b4423' : '#8a5a32';
  roundRect(r.x, r.y, r.w, r.h, 12);
  ctx.fill();
  ctx.strokeStyle = hover ? '#ffd23f' : '#5d3a1a';
  ctx.lineWidth = hover ? 4 : 2;
  ctx.stroke();
  // Soil rows
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 2;
  for (var row = 1; row < 3; row++) {
    ctx.beginPath();
    ctx.moveTo(r.x + 10, r.y + row * (r.h / 3));
    ctx.lineTo(r.x + r.w - 10, r.y + row * (r.h / 3));
    ctx.stroke();
  }
  var cx = r.x + r.w / 2, baseY = r.y + r.h - 34;
  if (bed.crop) {
    var crop = cropById(bed.crop);
    drawPlant(cx, baseY, crop, growthStage(bed), bed.ready, t);
    // Crop name + stage label
    ctx.fillStyle = '#fff8e7';
    ctx.font = 'bold 13px Trebuchet MS, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    var label = crop.name + (bed.ready ? ' — READY!' : ' · day ' + bed.growth + '/' + crop.growDays);
    ctx.fillText(label, cx, r.y + r.h - 8);
  } else {
    ctx.fillStyle = 'rgba(255,248,231,0.75)';
    ctx.font = 'italic 14px Trebuchet MS, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('empty bed — plant a seed!', cx, baseY - 10);
  }
  // Moisture dots
  for (var m = 0; m < 2; m++) {
    ctx.fillStyle = m < bed.moisture ? '#4aa3df' : 'rgba(255,255,255,0.25)';
    ctx.beginPath(); ctx.arc(r.x + 16 + m * 16, r.y + 16, 6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.font = '11px Trebuchet MS, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('💧', r.x + 42, r.y + 20);
  if (bed.weed) drawWeed(r.x + r.w - 58, r.y + r.h - 30);
  if (bed.pest) {
    ctx.font = '22px serif';
    ctx.textAlign = 'center';
    ctx.fillText('🐛', r.x + r.w - 24, r.y + 34);
  }
}

function drawGarden(t) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Grass background
  ctx.fillStyle = '#a3b18a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for (var gy = 0; gy < 560; gy += 40) {
    for (var gx = (gy % 80 === 0 ? 20 : 0); gx < 860; gx += 40) {
      ctx.fillRect(gx, gy, 14, 3);
    }
  }
  for (var i = 0; i < G.beds.length; i++) drawBed(i, t);
  // Water droplets from the last watering
  for (var d = 0; d < G.drops.length; d++) {
    var drop = G.drops[d];
    ctx.globalAlpha = drop.life;
    ctx.fillStyle = '#7cc4f5';
    ctx.beginPath(); ctx.arc(drop.x, drop.y, 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Floating harvest text
  ctx.textAlign = 'center';
  for (var f = 0; f < G.floaters.length; f++) {
    var fl = G.floaters[f];
    ctx.globalAlpha = Math.max(0, fl.life);
    ctx.font = 'bold 18px Trebuchet MS, sans-serif';
    ctx.fillStyle = '#2d6a2e';
    ctx.fillText(fl.text, fl.x, fl.y);
  }
  ctx.globalAlpha = 1;
  // Watering can follows the mouse when it is the selected tool.
  if (mouse.inside && G.selectedTool === 'can') {
    drawWateringCan(mouse.x + 30, mouse.y - 24, 0.9);
  }
}

// ---- DOM panels ----------------------------------------------------------
var TOOLS = [
  { id: 'trowel', icon: '🪏', name: 'Trowel', key: '1', desc: 'Plant the selected seed' },
  { id: 'can', icon: '🚿', name: 'Watering Can', key: '2', desc: 'Water a bed so it grows' },
  { id: 'hoe', icon: '⛏️', name: 'Hoe', key: '3', desc: 'Clear weeds and pests' },
  { id: 'basket', icon: '🧺', name: 'Basket', key: '4', desc: 'Harvest ripe crops' }
];

function toolById(id) {
  for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].id === id) return TOOLS[i];
  return TOOLS[0];
}

function renderPanels() {
  document.getElementById('coins').textContent = G.coins;
  document.getElementById('level').textContent = G.level;
  document.getElementById('xp').textContent = G.xp;
  document.getElementById('harvested').textContent = G.harvestedTotal;
  document.getElementById('log').textContent = G.log;

  // Calendar: 10 days of the current season, today highlighted.
  var cal = document.getElementById('calendar');
  var season = currentSeason();
  var html = '<span style="font-weight:bold;margin-right:4px">' + season.icon + ' ' + season.name + ' Day ' + G.seasonDay + '/10</span>';
  for (var d = 1; d <= 10; d++) {
    var cls = 'cal-day' + (d === G.seasonDay ? ' today' : '') + (d < G.seasonDay ? ' past' : '');
    html += '<span class="' + cls + '">' + d + '</span>';
  }
  cal.innerHTML = html;

  // Toolbelt
  var toolsEl = document.getElementById('tools');
  var th = '';
  for (var i = 0; i < TOOLS.length; i++) {
    var tool = TOOLS[i];
    th += '<div class="tool' + (G.selectedTool === tool.id ? ' selected' : '') + '" data-tool="' + tool.id + '">' +
      '<span class="icon">' + tool.icon + '</span>' + tool.name +
      '<br><span class="key">key ' + tool.key + '</span></div>';
  }
  toolsEl.innerHTML = th;
  var held = toolById(G.selectedTool);
  document.getElementById('hand-slot').innerHTML =
    '✋ In hand: <b>' + held.icon + ' ' + held.name + '</b> — ' + held.desc;

  // Seed pouch
  var seedEl = document.getElementById('seed-list');
  var sh = '';
  for (var s = 0; s < CROP_ORDER.length; s++) {
    var id = CROP_ORDER[s];
    var crop = cropById(id);
    var locked = crop.unlockLevel > G.level;
    sh += '<div class="seed-row' + (G.selectedSeed === id ? ' selected' : '') + (locked ? ' locked' : '') + '" data-seed="' + id + '">' +
      '<span class="dot">' + crop.icon + '</span>' +
      '<span class="name">' + crop.name + (locked ? ' (Lv ' + crop.unlockLevel + ')' : '') +
      '<br><span class="price">' + crop.growDays + ' days · sells ' + crop.sellPrice + 'c' +
      (crop.id === seasonBonusCrop(season.id) ? ' · ⭐ season favourite!' : '') + '</span></span>' +
      '<span class="count">×' + (G.seeds[id] || 0) + '</span>' +
      '<button class="buy-btn" data-buy="' + id + '"' + (locked || G.coins < crop.seedPrice ? ' disabled' : '') + '>Buy ' + crop.seedPrice + 'c</button>' +
      '</div>';
  }
  seedEl.innerHTML = sh;

  // Harvest basket
  var harvEl = document.getElementById('harvest-list');
  var hh = '', anyHarvest = false, totalValue = 0;
  for (var h = 0; h < CROP_ORDER.length; h++) {
    var hid = CROP_ORDER[h];
    var n = G.harvest[hid] || 0;
    if (n <= 0) continue;
    anyHarvest = true;
    var hc = cropById(hid);
    totalValue += n * hc.sellPrice;
    hh += '<div class="harvest-row"><span class="dot">' + hc.icon + '</span>' +
      '<span class="name" style="flex:1">' + hc.name + ' ×' + n + '</span>' +
      '<span class="value">' + (n * hc.sellPrice) + 'c</span></div>';
  }
  harvEl.innerHTML = hh || '<div style="font-size:14px;color:#9a7b4f">Nothing harvested yet — ripe crops sparkle gold.</div>';
  document.getElementById('sell-btn').textContent =
    anyHarvest ? 'Sell all harvest (+' + totalValue + ' coins)' : 'Sell all harvest (+coins)';

  // Season + weather
  var bonus = cropById(season.bonusCrop);
  document.getElementById('season-info').innerHTML =
    '<b>' + season.icon + ' ' + season.name + '</b>, day ' + G.seasonDay + ' of 10<br>' +
    '⭐ Favourite: <b>' + bonus.name + '</b> yields +1 at harvest.<br>' +
    'Next season: <b>' + seasonByIndex(G.seasonIndex + 1).name + '</b> — plan ahead!';
  document.getElementById('weather').textContent = G.weather.icon + ' ' + G.weather.name + ' — ' + G.weather.text;
}

function showOverlay(title, bodyHtml) {
  document.getElementById('overlay-title').innerHTML = title;
  document.getElementById('overlay-body').innerHTML = bodyHtml;
  document.getElementById('overlay').classList.remove('hidden');
}
function hideOverlay() {
  document.getElementById('overlay').classList.add('hidden');
}
