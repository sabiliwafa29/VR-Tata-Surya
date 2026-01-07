// Global app state related to ship and explore
window.activeCamera = window.activeCamera || 'first';
window.isExploreMode = window.isExploreMode || false;
window.shipFollowState = window.shipFollowState || { active: false, planetEl: null, offsetY: 0, rafId: null };
window.shipFollowAllowed = typeof window.shipFollowAllowed === 'boolean' ? window.shipFollowAllowed : false;

function placeShipInsidePlanet(planetId, offsetY = 0.3) {
  const planet = document.querySelector(`#${planetId}`);
  const ship = document.querySelector('#shipRoot');
  if (!planet || !ship) return;

  const startFollowing = () => {
    stopFollowingPlanet();
    window.shipFollowState.active = true;
    window.shipFollowState.planetEl = planet;
    window.shipFollowState.offsetY = offsetY;

    function loop() {
      if (!window.shipFollowState.active || !window.shipFollowState.planetEl) return;
      try {
        const worldPos = new THREE.Vector3();
        window.shipFollowState.planetEl.object3D.getWorldPosition(worldPos);
        worldPos.y += window.shipFollowState.offsetY;
        ship.object3D.position.copy(worldPos);
        ship.setAttribute('position', `${worldPos.x} ${worldPos.y} ${worldPos.z}`);
      } catch (e) {
        console.warn('follow loop error', e);
      }
      window.shipFollowState.rafId = requestAnimationFrame(loop);
    }

    window.shipFollowState.rafId = requestAnimationFrame(loop);
    console.log(`🚀 Ship will follow ${planetId}`);
  };

  if (!window.shipFollowAllowed) return;
  if (planet.hasLoaded) startFollowing();
  else planet.addEventListener('model-loaded', function () { if (window.shipFollowAllowed) startFollowing(); }, { once: true });
}

function stopFollowingPlanet() {
  if (window.shipFollowState.rafId) {
    cancelAnimationFrame(window.shipFollowState.rafId);
    window.shipFollowState.rafId = null;
  }
  window.shipFollowState.active = false;
  window.shipFollowState.planetEl = null;
}

function detachShipFromPlanet() {
  const ship = document.querySelector('#shipRoot');
  const scene = document.querySelector('a-scene');
  if (!ship || !scene) return;

  const parent = ship.parentElement;
  if (!parent) return;

  if (parent.classList && parent.classList.contains('planet')) {
    const worldPos = new THREE.Vector3();
    ship.object3D.getWorldPosition(worldPos);

    scene.appendChild(ship);
    ship.setAttribute('position', `${worldPos.x} ${worldPos.y} ${worldPos.z}`);
    ship.object3D.position.set(worldPos.x, worldPos.y, worldPos.z);
    try { ship.object3D.updateMatrixWorld(true); } catch (e) {}
    console.log('🚀 Ship detached from planet and is now free (worldPos=', worldPos, ')');
  }
}

function applyShipGlassTransparency(opacity = 0.35) {
  const ship = document.querySelector('#shipRoot');
  if (!ship) return;

  const apply = () => {
    ship.object3D.traverse((node) => {
      if (!node.isMesh || !node.material) return;
      const name = (node.name || '').toLowerCase();
      if (
        name.includes('glass') ||
        name.includes('window') ||
        name.includes('canopy') ||
        name.includes('cockpit')
      ) {
        node.material.transparent = true;
        node.material.opacity = opacity;
        node.material.depthWrite = false;
        node.material.needsUpdate = true;
        if ('roughness' in node.material) node.material.roughness = 0.15;
        if ('metalness' in node.material) node.material.metalness = 0.0;
        console.log('🪟 Cockpit glass updated:', node.name);
      }
    });
  };

  if (ship.hasLoaded) apply();
  else ship.addEventListener('model-loaded', apply, { once: true });
}

window.placeShipInsidePlanet = placeShipInsidePlanet;
window.stopFollowingPlanet = stopFollowingPlanet;
window.detachShipFromPlanet = detachShipFromPlanet;
window.applyShipGlassTransparency = applyShipGlassTransparency;
