/* ============================================
   PLANET DISTANCE CONTROL
   Mengatur jarak pesawat ke planet dengan zoom buttons
   dan slider manual (scale 1-10)
   ============================================ */

(function () {
  "use strict";

  console.log("🎚️ Planet Distance Control initializing...");

  // State
  var distanceControl = {
    enabled: false,
    currentPlanetId: null,
    orbitParent: null,
    planet: null,
    scale: 5, // Default 5 (tengah-tengah antara 1-10)
    minDistance: 5, // Jarak minimum (untuk scale 10)
    maxDistance: 50, // Jarak maksimum (untuk scale 1)
    currentDistance: 15,
    isAnimating: false,
  };

  // Referensi Element
  const shipEl = () => document.querySelector("#shipRoot");

  // ============================================
  // CALCULATE DISTANCE FROM SCALE (1-10)
  // Scale 1 = Paling Jauh
  // Scale 10 = Paling Dekat
  // ============================================
  function calculateDistance(scale) {
    // Inverse lerp: scale 1 -> maxDistance, scale 10 -> minDistance
    const t = (scale - 1) / 9; // Normalize 1-10 to 0-1
    const distance =
      distanceControl.maxDistance -
      t * (distanceControl.maxDistance - distanceControl.minDistance);
    return distance;
  }

  // ============================================
  // UPDATE SHIP POSITION
  // ============================================
  function updateShipDistance(newScale, animate = true) {
    if (!distanceControl.enabled || !distanceControl.planet) return;

    // Clamp scale
    newScale = Math.max(1, Math.min(10, newScale));
    distanceControl.scale = newScale;

    const targetDistance = calculateDistance(newScale);

    console.log(
      `🎚️ Distance Scale: ${newScale}/10 (Distance: ${targetDistance.toFixed(
        1
      )} units)`
    );

    // Update UI
    updateUI();

    // Get planet position (local in orbit system)
    const planetLocalPos = distanceControl.planet.object3D.position.clone();

    // Calculate target position (in front of planet, facing inward)
    const parkingOffset = new THREE.Vector3(-targetDistance, 2, 0);
    const finalLocalPos = planetLocalPos.clone().add(parkingOffset);

    if (animate) {
      animateToPosition(finalLocalPos);
    } else {
      shipEl().object3D.position.copy(finalLocalPos);
      // Look at planet
      updateShipLookAt();
    }

    distanceControl.currentDistance = targetDistance;
  }

  // ============================================
  // ANIMATE SHIP TO NEW POSITION
  // ============================================
  function animateToPosition(targetPos) {
    if (distanceControl.isAnimating) return;

    distanceControl.isAnimating = true;
    const ship = shipEl();
    const startPos = ship.object3D.position.clone();
    const duration = 500; // 500ms untuk zoom animation
    const startTime = Date.now();

    function animate() {
      const elapsed = Date.now() - startTime;
      const t = Math.min(elapsed / duration, 1);

      // Smooth easing
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

      // Lerp position
      ship.object3D.position.lerpVectors(startPos, targetPos, ease);

      // Update look direction
      updateShipLookAt();

      if (t < 1) {
        requestAnimationFrame(animate);
      } else {
        distanceControl.isAnimating = false;
      }
    }

    animate();
  }

  // ============================================
  // UPDATE SHIP ORIENTATION (LOOK AT PLANET)
  // ============================================
  function updateShipLookAt() {
    if (!distanceControl.planet || !shipEl()) return;

    const planetLocalPos = distanceControl.planet.object3D.position.clone();
    const shipPos = shipEl().object3D.position;

    const m = new THREE.Matrix4().lookAt(
      shipPos,
      planetLocalPos,
      new THREE.Vector3(0, 1, 0)
    );
    const targetQuat = new THREE.Quaternion().setFromRotationMatrix(m);

    shipEl().object3D.quaternion.copy(targetQuat);
  }

  // ============================================
  // ENABLE/DISABLE DISTANCE CONTROL
  // ============================================
  function enableDistanceControl(planetId) {
    const planet = document.querySelector("#" + planetId);
    if (!planet) return;

    const orbitParent = planet.parentElement;
    if (!orbitParent) return;

    distanceControl.enabled = true;
    distanceControl.currentPlanetId = planetId;
    distanceControl.planet = planet;
    distanceControl.orbitParent = orbitParent;

    // Show UI
    showDistanceUI();

    console.log(`✅ Distance Control enabled for ${planetId}`);
  }

  function disableDistanceControl() {
    distanceControl.enabled = false;
    distanceControl.currentPlanetId = null;
    distanceControl.planet = null;
    distanceControl.orbitParent = null;

    // Hide UI
    hideDistanceUI();

    console.log("❌ Distance Control disabled");
  }

  // ============================================
  // ZOOM IN/OUT BUTTONS
  // ============================================
  function zoomIn() {
    if (!distanceControl.enabled) return;
    updateShipDistance(distanceControl.scale + 1);
  }

  function zoomOut() {
    if (!distanceControl.enabled) return;
    updateShipDistance(distanceControl.scale - 1);
  }

  // ============================================
  // SLIDER CONTROL
  // ============================================
  function setDistanceFromSlider(value) {
    if (!distanceControl.enabled) return;
    const scale = parseInt(value);
    updateShipDistance(scale, true);
  }

  // ============================================
  // UI MANAGEMENT
  // ============================================
  function showDistanceUI() {
    const panel = document.getElementById("distanceControlPanel");
    if (panel) {
      panel.style.display = "block";
      updateUI();
    }
  }

  function hideDistanceUI() {
    const panel = document.getElementById("distanceControlPanel");
    if (panel) {
      panel.style.display = "none";
    }
  }

  function updateUI() {
    const slider = document.getElementById("distanceSlider");
    const label = document.getElementById("distanceLabel");
    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");

    if (slider) slider.value = distanceControl.scale;

    if (label) {
      const distance = calculateDistance(distanceControl.scale);
      label.textContent = `Jarak: ${distanceControl.scale}/10`;
    }

    // Disable buttons at limits
    if (zoomInBtn) zoomInBtn.disabled = distanceControl.scale >= 10;
    if (zoomOutBtn) zoomOutBtn.disabled = distanceControl.scale <= 1;
  }

  // ============================================
  // EXPOSE FUNCTIONS
  // ============================================
  window.DistanceControl = {
    enable: enableDistanceControl,
    disable: disableDistanceControl,
    zoomIn: zoomIn,
    zoomOut: zoomOut,
    setScale: setDistanceFromSlider,
    getCurrentScale: () => distanceControl.scale,
    isEnabled: () => distanceControl.enabled,
  };

  // ============================================
  // INITIALIZE UI BINDINGS
  // ============================================
  setTimeout(() => {
    const zoomInBtn = document.getElementById("zoomInBtn");
    const zoomOutBtn = document.getElementById("zoomOutBtn");
    const slider = document.getElementById("distanceSlider");

    if (zoomInBtn) zoomInBtn.onclick = zoomIn;
    if (zoomOutBtn) zoomOutBtn.onclick = zoomOut;
    if (slider) slider.oninput = (e) => setDistanceFromSlider(e.target.value);

    console.log("✅ Distance Control UI bindings ready");
  }, 1500);
})();
