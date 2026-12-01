// Sunnybrook Garden — input, the animation loop and the day cycle.
// Mouse: click a bed with the tool in hand. Keyboard: 1-4 tools, Space
// ends the day, S sells the harvest. A ?shot=1..4 query stages the garden
// for screenshots; without it the game starts fresh on Spring day 1.
function canvasPos(evt) {
  var rect = canvas.getBoundingClientRect();
  return {
    x: (evt.clientX - rect.left) * (canvas.width / rect.width),
    y: (evt.clientY - rect.top) * (canvas.height / rect.height)
  };
}

function applyTool(bedIndex) {
  if (bedIndex < 0) return;
  if (G.selectedTool === 'trowel') plantSeed(bedIndex);
  else if (G.selectedTool === 'can') waterBed(bedIndex);
  else if (G.selectedTool === 'hoe') hoeBed(bedIndex);
  else if (G.selectedTool === 'basket') harvestBed(bedIndex);
  renderPanels();
}

canvas.addEventListener('mousemove', function (evt) {
  var p = canvasPos(evt);
  mouse.x = p.x; mouse.y = p.y; mouse.inside = true;
});
canvas.addEventListener('mouseleave', function () { mouse.inside = false; });
canvas.addEventListener('click', function (evt) {
  var p = canvasPos(evt);
  applyTool(bedAtPoint(p.x, p.y));
});

document.getElementById('tools').addEventListener('click', function (evt) {
  var el = evt.target.closest('[data-tool]');
  if (!el) return;
  G.selectedTool = el.getAttribute('data-tool');
  setLog(toolById(G.selectedTool).name + ' in hand — ' + toolById(G.selectedTool).desc + '.');
  renderPanels();
});
document.getElementById('seed-list').addEventListener('click', function (evt) {
  var buy = evt.target.closest('[data-buy]');
  if (buy) { buySeed(buy.getAttribute('data-buy')); renderPanels(); return; }
  var row = evt.target.closest('[data-seed]');
  if (!row) return;
  var id = row.getAttribute('data-seed');
  if (cropById(id).unlockLevel > G.level) return;
  G.selectedSeed = id;
  G.selectedTool = 'trowel';
  setLog(cropById(id).name + ' selected. ' + cropById(id).blurb);
  renderPanels();
});
document.getElementById('sell-btn').addEventListener('click', function () {
  sellAll();
  renderPanels();
});
document.getElementById('end-day-btn').addEventListener('click', function () {
  endDay();
  renderPanels();
});
document.getElementById('overlay-btn').addEventListener('click', hideOverlay);

document.addEventListener('keydown', function (evt) {
  if (evt.key === '1') G.selectedTool = 'trowel';
  else if (evt.key === '2') G.selectedTool = 'can';
  else if (evt.key === '3') G.selectedTool = 'hoe';
  else if (evt.key === '4') G.selectedTool = 'basket';
  else if (evt.key === ' ' || evt.key === 'Enter') { endDay(); renderPanels(); return; }
  else if (evt.key === 's' || evt.key === 'S') { sellAll(); renderPanels(); return; }
  else return;
  renderPanels();
});

// Animation loop: sparkling ready crops, drifting droplets, floating text.
var lastT = 0;
function loop(t) {
  var dt = Math.min(50, t - lastT);
  lastT = t;
  for (var i = G.drops.length - 1; i >= 0; i--) {
    G.drops[i].y += dt * 0.05;
    G.drops[i].life -= dt / 900;
    if (G.drops[i].life <= 0) G.drops.splice(i, 1);
  }
  for (var j = G.floaters.length - 1; j >= 0; j--) {
    G.floaters[j].y -= dt * 0.03;
    G.floaters[j].life -= dt / 1600;
    if (G.floaters[j].life <= 0) G.floaters.splice(j, 1);
  }
  drawGarden(t);
  requestAnimationFrame(loop);
}

// Boot: stage a screenshot preset when ?shot=N is present.
var shotParam = new URLSearchParams(window.location.search).get('shot');
if (shotParam) stageShot(parseInt(shotParam, 10) || 1);
renderPanels();
requestAnimationFrame(loop);
