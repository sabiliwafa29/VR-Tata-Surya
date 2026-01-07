function createStarfield(count = 150, spread = 180) {
  const parent = document.querySelector('a-scene');
  for (let i = 0; i < count; i++) {
    const sx = (Math.random() - 0.5) * 2 * spread;
    const sy = (Math.random() - 0.5) * 2 * spread;
    const sz = (Math.random() - 0.5) * 2 * spread;
    const s = document.createElement('a-entity');
    s.setAttribute('geometry', `primitive: sphere; radius: 0.06`);
    s.setAttribute('material', 'color: #ffffff; shader: flat; opacity: 0.95; transparent: true');
    s.setAttribute('data-generated-star', 'true');
    s.setAttribute('position', `${sx} ${sy} ${sz}`);
    s.setAttribute('visible', 'true');
    parent.appendChild(s);
  }
  console.log('Starfield created, count=', count);
}

function removeOldStarfield() {
  const sceneEl = document.querySelector('a-scene');
  document.querySelectorAll('[data-generated-star="true"]').forEach(el => {
    if (el.parentElement) el.parentElement.removeChild(el);
  });
  document.querySelectorAll('a-entity[geometry]').forEach(el => {
    const geom = el.getAttribute('geometry') || '';
    const mat = el.getAttribute('material') || '';
    if (typeof geom === 'string' && geom.includes('radius: 0.06') && typeof mat === 'string' && mat.includes('shader: flat')) {
      if (el.parentElement) el.parentElement.removeChild(el);
    }
  });
}

function generateSpaceCanvas(width = 2048, height = 1024, starCount = 1200, options = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, options.topColor || '#020114');
  grad.addColorStop(0.5, options.midColor || '#000012');
  grad.addColorStop(1, options.bottomColor || '#000000');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const bandGrad = ctx.createLinearGradient(0, 0, width, height);
  bandGrad.addColorStop(0, 'rgba(255,255,255,0)');
  bandGrad.addColorStop(0.5, 'rgba(200,200,255,0.03)');
  bandGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = bandGrad;
  ctx.translate(width / 2, height / 2);
  ctx.rotate(-0.6);
  ctx.fillRect(-width, -height / 6, width * 2, height / 3);
  ctx.restore();
  for (let i = 0; i < starCount; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;
    const r = Math.random() * 1.2 + 0.2;
    const hue = Math.random() * 60 + 20;
    const alpha = Math.random() * 0.9 + 0.1;
    ctx.beginPath();
    const gradStar = ctx.createRadialGradient(x, y, 0, x, y, r * 3);
    gradStar.addColorStop(0, `rgba(255,255,255,${alpha})`);
    gradStar.addColorStop(0.6, `rgba(255,${220 - (hue % 100)},${200 - (hue % 100)},${alpha * 0.6})`);
    gradStar.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradStar;
    ctx.arc(x, y, r * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  return canvas;
}

function createSpaceSky({ width = 4096, height = 2048, starCount = 1200 } = {}) {
  const canvas = generateSpaceCanvas(width, height, starCount);
  const dataURL = canvas.toDataURL();
  try { removeOldStarfield(); } catch (e) { console.warn('removeOldStarfield failed', e); }
  let sky = document.querySelector('a-sky#spaceSky');
  if (!sky) {
    sky = document.createElement('a-sky');
    sky.setAttribute('id', 'spaceSky');
    sky.setAttribute('radius', '10000');  // Very large for any camera view
    sky.setAttribute('theta-length', '360');  // Full sphere
    const sceneEl = document.querySelector('a-scene');
    if (sceneEl) sceneEl.appendChild(sky);
  }
  sky.setAttribute('src', dataURL);
  sky.setAttribute('material', 'shader: flat; side: back');
  console.log('Space skydome created (stars=', starCount, ')');
}

window.createStarfield = createStarfield;
window.removeOldStarfield = removeOldStarfield;
window.generateSpaceCanvas = generateSpaceCanvas;
window.createSpaceSky = createSpaceSky;
window.regenerateSpaceSky = function (opts) { createSpaceSky(opts || {}); };
