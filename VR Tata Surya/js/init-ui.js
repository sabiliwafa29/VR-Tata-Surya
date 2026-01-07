window.addEventListener('load', () => {
  const scene = document.querySelector('a-scene');
  if (scene) scene.setAttribute('ship-controller', { speed: 8 });

  function ensurePlanetsOutsideSun() {
    const sun = document.querySelector('#sun');
    if (!sun) return;

    const reposition = function () {
      try {
        const box = new THREE.Box3().setFromObject(sun.object3D);
        const sphere = box.getBoundingSphere(new THREE.Sphere());
        const sunRadius = sphere.radius || 2;
        const planetOrder = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
        const baseOffset = sunRadius + 1.5;
        for (let i = 0; i < planetOrder.length; i++) {
          const id = planetOrder[i];
          const planet = document.querySelector('#' + id);
          const orbit = document.querySelector('#' + id + 'Orbit') || (planet && planet.parentElement);
          if (!planet || !orbit) continue;
          let scale = 1;
          const scaleAttr = planet.getAttribute('scale');
          if (typeof scaleAttr === 'string') {
            scale = parseFloat(scaleAttr.split(' ')[0]) || 1;
          } else if (scaleAttr && typeof scaleAttr === 'object') {
            scale = parseFloat(scaleAttr.x || scaleAttr[0] || 1) || 1;
          }
          const spacing = 4 * Math.max(1, scale);
          const targetRadius = baseOffset + i * spacing;
          // ensure orbit wrapper is centered at Sun
          try { orbit.setAttribute('position', '0 0 0'); } catch (e) { }
          planet.setAttribute('position', `${targetRadius} 0 0`);
          const existing = orbit.getAttribute('orbit-rotation') || '';
          orbit.setAttribute('orbit-rotation', `orbitRadius: ${targetRadius}; ${existing}`);
        }
        console.log('Repositioned planets to be outside Sun (sunRadius=', sunRadius, ')');
      } catch (e) {
        console.warn('Could not reposition planets relative to Sun', e);
      }
    };

    if (sun.hasLoaded) reposition();
    else sun.addEventListener('model-loaded', reposition, { once: true });
  }

  // Disabled conflicting auto-repositioning to respect manual index.html settings
  // ensurePlanetsOutsideSun();

  function applyStaticOrbitDistances() {
    // DISABLED: Conflicting orbit logic.
    // simple-orbit.js is the Single Source of Truth for planet positions.
    /*
    const staticDistances = { mercury: 6, venus: 9, earth: 12, mars: 15, jupiter: 22, saturn: 30, uranus: 38, neptune: 46 };
    const sun = document.querySelector('#sun');
    if (sun) sun.setAttribute('scale', '1.2 1.2 1.2');
    const planetOrder = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

    function getBoundingRadius(el) { ... }

    function computeAndApply(minGap = 1.0) { ... }

    // BLOCKED execution of computeAndApply
    // const elsToCheck = ...
    // computeAndApply();
    */
    console.log('✅ Orbit positioning logic in init-ui.js DISABLED (Using simple-orbit.js instead)');

    window.recomputeOrbits = function (minGap) { computeAndApply(typeof minGap === 'number' ? minGap : 1.0); };
  }

  function applyOrbitalParameters() {
    const ROT_HOUR_TO_SEC = 1.0;     // Calmer axial spinning (Earth = 24s)
    const data = {
      mercury: { rotHours: 1407.6, tilt: 0.034 },
      venus: { rotHours: -5832.5, tilt: 177.36 },
      earth: { rotHours: 24, tilt: 23.44 },
      mars: { rotHours: 24.6, tilt: 25.19 },
      jupiter: { rotHours: 9.9, tilt: 3.13 },
      saturn: { rotHours: 10.7, tilt: 26.73 },
      uranus: { rotHours: -17.2, tilt: 97.77 },
      neptune: { rotHours: 16.11, tilt: 28.32 }
    };

    Object.keys(data).forEach(id => {
      const entry = data[id];
      const orbitEl = document.querySelector('#' + id + 'Orbit');
      const planetEl = document.querySelector('#' + id);
      if (!planetEl) return;

      // Apply tilt to planet rotation
      if (typeof entry.tilt === 'number') {
        planetEl.setAttribute('rotation', `${entry.tilt} 0 0`);
      }

      // Calculate self rotation speed
      const rotSign = entry.rotHours < 0 ? -1 : 1;
      const rotPeriodSec = Math.max(0.1, Math.abs(entry.rotHours) * ROT_HOUR_TO_SEC);
      const selfSpeed = rotSign * (2 * Math.PI / rotPeriodSec);

      const targetOrbit = orbitEl || (planetEl.parentElement && planetEl.parentElement.getAttribute('orbit-rotation') ? planetEl.parentElement : null);
      if (targetOrbit) {
        // Get existing orbit-rotation data to preserve orbitRadius
        const existing = targetOrbit.getAttribute('orbit-rotation');
        if (existing && typeof existing === 'object') {
          // A-Frame returns object - merge with new selfSpeed
          targetOrbit.setAttribute('orbit-rotation', {
            orbitRadius: existing.orbitRadius,
            orbitSpeed: existing.orbitSpeed,
            direction: existing.direction,
            axisTilt: existing.axisTilt,
            rotationDirection: existing.rotationDirection,
            selfSpeed: selfSpeed
          });
        } else {
          // setAttribute with only selfSpeed - don't override other values
          // This approach uses component update which should merge
          const comp = targetOrbit.components['orbit-rotation'];
          if (comp) {
            comp.data.selfSpeed = selfSpeed;
          }
        }
      }
    });
    const sun = document.querySelector('#sun');
    if (sun) sun.setAttribute('position', '0 0 0');
    console.log('Applied orbital parameters (selfSpeed only, preserved orbitRadius)');
  }

  // DISABLED: applyOrbitalParameters - menggunakan nilai dari index.html langsung
  // applyOrbitalParameters();
  console.log('✅ Using orbit parameters directly from index.html');
  // Disabled conflicting auto-repositioning to respect manual index.html settings
  // applyStaticOrbitDistances(); 
  // createSpaceSky({ width: 4096, height: 2048, starCount: 1200 });

  // DISABLED: applyRealisticScale - ini meng-override posisi orbit di index.html
  // Jika ingin mengaktifkan kembali, uncomment kode di bawah
  // try {
  //   if (typeof window.applyRealisticScale === 'function') {
  //     const scales = window.applyRealisticScale({ targetEarthOrbit: 12, desiredEarthRadius: 0.8 });
  //     console.log('Realistic scales applied', scales);
  //   }
  // } catch (e) { console.warn('applyRealisticScale failed', e); }
  console.log('✅ Using manual orbit distances from index.html');

  // Diagnostic: log planet load/position/scale status to help debug visibility
  function logPlanetStatus() {
    try {
      const planetEls = Array.from(document.querySelectorAll('.planet'));
      if (!planetEls.length) { console.log('No .planet elements found'); return; }
      planetEls.forEach(el => {
        const id = el.id || el.dataset.name || el.tagName;
        const hasLoaded = !!el.hasLoaded;
        const posAttr = el.getAttribute && el.getAttribute('position');
        const scaleAttr = el.getAttribute && el.getAttribute('scale');
        let worldPos = null;
        try { if (el.object3D) { const v = new THREE.Vector3(); el.object3D.getWorldPosition(v); worldPos = `${v.x.toFixed(3)} ${v.y.toFixed(3)} ${v.z.toFixed(3)}`; } } catch (e) { worldPos = null; }
        let bboxR = null;
        try { if (el.object3D) { const box = new THREE.Box3().setFromObject(el.object3D); const s = box.getBoundingSphere(new THREE.Sphere()); bboxR = s && s.radius ? s.radius.toFixed(3) : null; } } catch (e) { bboxR = null; }
        console.log('PlanetStatus:', id, { hasLoaded, posAttr, worldPos, scaleAttr, bboxRadius: bboxR, colliderRadius: el.dataset && el.dataset.colliderRadius });
      });
    } catch (e) { console.warn('logPlanetStatus failed', e); }
  }

  // run diagnostic immediately after applying scale
  try { setTimeout(logPlanetStatus, 250); } catch (e) { }

  // --- Scale tuning UI wiring (live apply + reposition overview) ---
  (function wireScaleUI() {
    try {
      const orbitRange = document.getElementById('scaleOrbitRange');
      const radiusRange = document.getElementById('scaleRadiusRange');
      const orbitValue = document.getElementById('scaleOrbitValue');
      const radiusValue = document.getElementById('scaleRadiusValue');
      if (!window.applyRealisticScale || !orbitRange || !radiusRange) return;

      // Initialize displayed values if present
      orbitValue && (orbitValue.textContent = orbitRange.value);
      radiusValue && (radiusValue.textContent = radiusRange.value);

      let debounceTimer = null;
      const applyFromUI = () => {
        const targetEarthOrbit = parseFloat(orbitRange.value) || 12;
        const desiredEarthRadius = parseFloat(radiusRange.value) || 0.8;
        try {
          const res = window.applyRealisticScale({ targetEarthOrbit, desiredEarthRadius });
          console.log('Reapplied realistic scales', res);
        } catch (e) { console.warn('applyRealisticScale failed', e); }
        try { positionOverviewCamera(); } catch (e) { /* ignore */ }
      };

      const onInput = (ev) => {
        if (ev && ev.target === orbitRange) orbitValue && (orbitValue.textContent = orbitRange.value);
        if (ev && ev.target === radiusRange) radiusValue && (radiusValue.textContent = radiusRange.value);
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(applyFromUI, 180);
      };

      orbitRange.addEventListener('input', onInput);
      radiusRange.addEventListener('input', onInput);
    } catch (e) { console.warn('Could not wire scale UI', e); }
  })();

  // Position overview camera once orbits are applied so it frames all planets
  try { positionOverviewCamera(); } catch (e) { /* ignore if function not available */ }


  document.querySelectorAll('#ui, #cameraPanel').forEach(el => { el.style.pointerEvents = 'auto'; });

  // Conflicting toggleCam click handler removed. 
  // CameraManager (js/camera-manager.js) handles this button correctly using switchCamera().

  // overviewBtn removed - front view now displayed on cockpit screen

  const birdBtn = document.getElementById('birdEyeBtn');

  function positionBirdEyeCamera() {
    try {
      const planets = Array.from(document.querySelectorAll('.planet'));
      if (!planets.length) return;

      // Find the outermost planet distance
      let maxDistance = 0;
      planets.forEach(el => {
        if (el.object3D) {
          const pos = new THREE.Vector3();
          el.object3D.getWorldPosition(pos);
          const dist = Math.sqrt(pos.x * pos.x + pos.z * pos.z);
          if (dist > maxDistance) maxDistance = dist;
        }
      });

      // Position camera high above and to the side to see all planets
      const height = Math.max(50, maxDistance * 1.5);  // High enough to see all
      const sideOffset = maxDistance * 0.8;  // Slight offset for angle

      const rig = document.querySelector('#birdEyeRig');
      if (!rig) return;

      // Position: above center, slightly to the side for better perspective
      const posX = sideOffset;
      const posY = height;
      const posZ = sideOffset;

      rig.object3D.position.set(posX, posY, posZ);
      rig.setAttribute('position', `${posX} ${posY} ${posZ}`);

      // Make camera look at the center of the solar system (sun)
      const cam = document.querySelector('#birdEyeCam');
      if (cam && cam.object3D) {
        const center = new THREE.Vector3(0, 0, 0);
        cam.object3D.lookAt(center);
        const euler = new THREE.Euler().setFromQuaternion(cam.object3D.quaternion, 'XYZ');
        cam.setAttribute('rotation', `${THREE.MathUtils.radToDeg(euler.x)} ${THREE.MathUtils.radToDeg(euler.y)} ${THREE.MathUtils.radToDeg(euler.z)}`);
      }

      console.log('Bird-Eye positioned: height=' + height + ', offset=' + sideOffset + ', maxPlanetDist=' + maxDistance);
    } catch (e) { console.warn('Could not position bird-eye camera', e); }
  }

  if (birdBtn) birdBtn.onclick = () => { console.log('Bird-Eye button clicked'); positionBirdEyeCamera(); setActiveCamera('bird'); };
  document.getElementById('camUp').onclick = () => { console.log('camUp'); adjustCamera(0, 0.05, 0); };
  document.getElementById('camDown').onclick = () => { console.log('camDown'); adjustCamera(0, -0.05, 0); };
  document.getElementById('camForward').onclick = () => { console.log('camForward'); adjustCamera(0, 0, -0.05); };
  document.getElementById('camBack').onclick = () => { console.log('camBack'); adjustCamera(0, 0, 0.05); };
  document.getElementById('camLeft').onclick = () => { console.log('camLeft'); adjustCamera(-0.05, 0, 0); };
  document.getElementById('camRight').onclick = () => { console.log('camRight'); adjustCamera(0.05, 0, 0); };
  document.getElementById('camReset').onclick = () => {
    if (window.CameraManager && window.CameraManager.resetCameraPosition) {
      window.CameraManager.resetCameraPosition();
    } else {
      // Fallback if manager not found (should not happen)
      document.querySelector('#firstCamRig').setAttribute('position', '0 -0.4 0.05');
    }
    console.log('camReset clicked');
  };




  // ============================================
  // CAMERA PANEL TOGGLE
  // (Ensure UI Works Even if CameraManager Fails)
  // ============================================
  const toggleCamBtn = document.getElementById('toggleCameraPanel');
  const camPanel = document.getElementById('cameraPanel');

  if (toggleCamBtn && camPanel) {
    console.log('📷 Camera Panel Toggle Wired in init-ui.js');
    const toggleFn = (e) => {
      if (e) e.stopPropagation();
      camPanel.classList.toggle('collapsed');

      const content = camPanel.querySelector('.camera-content');
      const isCollapsed = camPanel.classList.contains('collapsed');

      toggleCamBtn.textContent = isCollapsed ? '+' : '−';
      if (content) content.style.display = isCollapsed ? 'none' : 'block';
    };

    toggleCamBtn.onclick = toggleFn;

    // Expand when clicking the collapsed bar
    camPanel.onclick = (e) => {
      if (camPanel.classList.contains('collapsed') && e.target !== toggleCamBtn) {
        toggleFn(null);
      }
    };
  }

  // Planet buttons are now created by ship-navigation.js
  // This old function is disabled to avoid conflicts
  function populatePlanetButtons() {
    // DISABLED - using ship-navigation.js instead
    // The new system provides:
    // - Smooth fly-to animation
    // - Exploration orbit mode
    // - Planet info display
    console.log('populatePlanetButtons SKIPPED - using ship-navigation.js');
  }

  // Only call if ShipNavigation is not available (fallback)
  if (!window.ShipNavigation) {
    populatePlanetButtons();
  }

  // Explore button - use ShipNavigation if available
  const exploreBtnEl = document.getElementById('exploreBtn');
  if (exploreBtnEl) {
    exploreBtnEl.onclick = () => {
      // Use new ShipNavigation system
      if (window.ShipNavigation && typeof window.ShipNavigation.toggleExploration === 'function') {
        window.ShipNavigation.toggleExploration();
        return;
      }

      // Fallback to old system
      const info = document.getElementById('infoOverlay');
      if (info.style.display === 'none') { alert('Dekati planet terlebih dahulu'); return; }
      const name = info.querySelector('h3').textContent;
      const planet = [...document.querySelectorAll('.planet')].find(p => (p.dataset.name || p.id) === name);
      if (!planet) return;
      const pos = new THREE.Vector3();
      planet.object3D.getWorldPosition(pos);
      const rig = document.querySelector('#exploreRig');
      rig.object3D.position.set(pos.x + 1, pos.y + 1.6, pos.z);
      rig.setAttribute('visible', true);
      document.querySelector('#shipRoot').setAttribute('visible', false);
      document.getElementById('ui').style.display = 'none';
      document.getElementById('cameraPanel').style.display = 'none';
      window.isExploreMode = true;
      setActiveCamera('explore');
    };
  }

  setActiveCamera('first');

  // Initialize orbit lines (garis lintasan) setelah semua komponen siap
  // Delay lebih lama untuk memastikan planet sudah diposisikan dengan benar
  setTimeout(() => {
    if (typeof window.initOrbitLines === 'function') {
      window.initOrbitLines();
      console.log('✅ Orbit lines initialized');
    }
  }, 1500);

  // Toggle Orbit Lines Button Handler
  const toggleOrbitBtn = document.getElementById('toggleOrbitBtn');
  if (toggleOrbitBtn) {
    toggleOrbitBtn.onclick = () => {
      // Use global toggle function from orbit-line.js
      if (typeof window.toggleOrbitLines === 'function') {
        const isVisible = window.toggleOrbitLines();

        // Update button appearance and text
        if (isVisible) {
          toggleOrbitBtn.textContent = '🔵 Sembunyikan Orbit';
          toggleOrbitBtn.classList.add('orbit-visible');
        } else {
          toggleOrbitBtn.textContent = '⚪ Tampilkan Orbit';
          toggleOrbitBtn.classList.remove('orbit-visible');
        }
      } else {
        console.warn('toggleOrbitLines function not found');
      }
    };
    console.log('✅ Toggle Orbit Lines button wired');
  }

  // PERMANENTLY Place ship at Earth on startup
  window.shipFollowAllowed = true; // Grant permission to follow

  // Use a small timeout to ensure all scripts (like ship-follow.js) are fully loaded and ready
  /* DISABLED - Causes bad initial view (too close to planet)
  setTimeout(() => {
    // VERIFIKASI HIERARKI PARENT-CHILD
    console.group('🔍 PLANET HIERARCHY CHECK');
    ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'].forEach(id => {
      const el = document.getElementById(id);
      if (el && el.parentElement) {
        const parentId = el.parentElement.id;
        const status = parentId.includes('Orbit') ? '✅ OK' : '⚠️ WRONG PARENT';
        console.log(`${id.padEnd(10)} -> Parent: ${parentId.padEnd(15)} [${status}]`);
      } else {
        console.log(`${id.padEnd(10)} -> ❌ NOT FOUND`);
      }
    });
    console.groupEnd();
  }, 1000);
  */

  console.log('✅ Solar system FULLY READY');

  // VERIFIKASI HIERARKI PARENT-CHILD (Auto Check)
  setTimeout(() => {
    console.group('🔍 PLANET HIERARCHY CHECK');
    ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'].forEach(id => {
      const el = document.getElementById(id);
      if (el && el.parentElement) {
        const parentId = el.parentElement.id;
        const status = parentId.includes('Orbit') ? '✅ OK' : '⚠️ WRONG';
        console.log(`${id.padEnd(10)} -> Parent: ${parentId.padEnd(15)} [${status}]`);
      }
    });
    console.groupEnd();
  }, 2000);

  window.enableShipFollow = function () { window.shipFollowAllowed = true; console.log('Ship follow enabled'); };
  window.disableShipFollow = function () { window.shipFollowAllowed = false; stopFollowingPlanet(); detachShipFromPlanet(); console.log('Ship follow disabled and ship detached'); };
});
