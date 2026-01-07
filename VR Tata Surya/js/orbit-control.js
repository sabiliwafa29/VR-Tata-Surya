/* ============================================
   ORBIT CONTROL - Kontrol Orbit Pesawat
   Mengatur pesawat untuk mengelilingi planet atau diam
   ============================================ */

(function () {
  "use strict";

  console.log("🛰️ Orbit Control System initializing...");

  // State
  var state = {
    isOrbiting: false,
    isEnabled: false,
    currentPlanetId: null,
    orbitAngle: 0,
    manualOffset: 0, // Tambahan: Geser manual kanan-kiri
    orbitSpeed: 0.005, // Kecepatan orbit (rad/frame)
    orbitRadius: 15, // Jarak dari planet
    orbitHeight: 2, // Tinggi Y relatif
    animationFrame: null,
  };

  // Referensi
  const shipEl = document.querySelector("#shipRoot");
  const panelEl = document.getElementById("orbitControlPanel");
  const orbitBtn = document.getElementById("orbitToggleBtn");
  const statusLabel = document.getElementById("orbitStatus");

  // ============================================
  // CORE: Enable/Disable Orbit Control
  // ============================================
  function enable(planetId) {
    state.isEnabled = true;
    state.currentPlanetId = planetId;
    state.orbitAngle = 0;
    // Reset offset setiap pindah planet agar tidak miring dari awal
    state.manualOffset = 0;

    // Show panel
    if (panelEl) {
      panelEl.style.display = "block";
      updateUI();
    }

    console.log(`✅ Orbit Control enabled for ${planetId}`);
  }

  function disable() {
    state.isEnabled = false;
    state.isOrbiting = false;

    if (state.animationFrame) {
      cancelAnimationFrame(state.animationFrame);
      state.animationFrame = null;
    }

    // Hide panel
    if (panelEl) {
      panelEl.style.display = "none";
    }

    console.log("🛑 Orbit Control disabled");
  }

  // ============================================
  // CORE: Manual Panning (Geser Kanan-Kiri)
  // ============================================
  function pan(direction) {
    // direction: -1 (kiri), 1 (kanan)
    const step = 0.1;
    state.manualOffset += direction * step;

    // Jika tidak sedang auto-orbit, update posisi sekarang juga
    if (!state.isOrbiting) {
      updateStaticPosition();
    }
  }

  function updateStaticPosition() {
    var planet = document.querySelector("#" + state.currentPlanetId);
    if (!planet || !state.isEnabled) return;

    var center = planet.object3D.position.clone();

    // Gunakan orbitAngle dasar (biasanya 0 atau hasil parkir) + manualOffset
    var totalAngle = (state.orbitAngle || 0) + state.manualOffset;

    var x = Math.cos(totalAngle) * state.orbitRadius;
    var z = Math.sin(totalAngle) * state.orbitRadius;

    shipEl.object3D.position.set(
      center.x + x,
      center.y + state.orbitHeight,
      center.z + z
    );

    // Look at planet
    var m = new THREE.Matrix4().lookAt(
      shipEl.object3D.position,
      center,
      new THREE.Vector3(0, 1, 0)
    );
    shipEl.object3D.quaternion.setFromRotationMatrix(m);
  }

  // ============================================
  // CORE: Toggle Orbit Mode
  // ============================================
  function toggleOrbit() {
    if (!state.isEnabled) {
      console.warn("Orbit Control not enabled!");
      return;
    }

    state.isOrbiting = !state.isOrbiting;

    if (state.isOrbiting) {
      startOrbiting();
    } else {
      stopOrbiting();
    }

    updateUI();
  }

  // ============================================
  // ORBIT ANIMATION
  // ============================================
  function startOrbiting() {
    console.log("🔄 Starting orbit animation");

    var planet = document.querySelector("#" + state.currentPlanetId);
    if (!planet) {
      console.error("Planet not found!");
      return;
    }

    // Calculate initial angle based on current position
    var planetLocalPos = planet.object3D.position.clone();
    var currentLocalPos = shipEl.object3D.position.clone();
    var dx = currentLocalPos.x - planetLocalPos.x;
    var dz = currentLocalPos.z - planetLocalPos.z;
    state.orbitAngle = Math.atan2(dz, dx);

    function animateOrbit() {
      if (!state.isOrbiting || !state.isEnabled) return;

      var planet = document.querySelector("#" + state.currentPlanetId);
      if (!planet) {
        stopOrbiting();
        return;
      }

      // Get planet's local position (dalam orbit system)
      var center = planet.object3D.position.clone();

      // Update angle dasar
      state.orbitAngle += state.orbitSpeed;

      // Total angle termasuk geseran manual user
      var currentTotalAngle = state.orbitAngle + state.manualOffset;

      // Calculate orbital position
      var x = Math.cos(currentTotalAngle) * state.orbitRadius;
      var z = Math.sin(currentTotalAngle) * state.orbitRadius;
      var y = state.orbitHeight;

      // Set posisi lokal pesawat (relatif terhadap orbit parent)
      // Pesawat mengelilingi planet, sementara planet mengelilingi matahari
      shipEl.object3D.position.set(center.x + x, center.y + y, center.z + z);

      // Rotasi menghadap planet dengan sedikit banking
      var m = new THREE.Matrix4().lookAt(
        shipEl.object3D.position,
        center,
        new THREE.Vector3(0, 1, 0)
      );

      // Banking effect (miring saat orbit)
      var roll = new THREE.Matrix4().makeRotationZ(-0.2);
      m.multiply(roll);

      shipEl.object3D.quaternion.setFromRotationMatrix(m);

      state.animationFrame = requestAnimationFrame(animateOrbit);
    }

    animateOrbit();
  }

  function stopOrbiting() {
    console.log("⏸️ Stopping orbit animation");

    if (state.animationFrame) {
      cancelAnimationFrame(state.animationFrame);
      state.animationFrame = null;
    }

    // Return to stable position facing planet
    var planet = document.querySelector("#" + state.currentPlanetId);
    if (planet) {
      var center = planet.object3D.position.clone();
      var m = new THREE.Matrix4().lookAt(
        shipEl.object3D.position,
        center,
        new THREE.Vector3(0, 1, 0)
      );
      shipEl.object3D.quaternion.setFromRotationMatrix(m);
    }
  }

  // ============================================
  // UPDATE ORBIT PARAMETERS
  // ============================================
  function setOrbitRadius(radius) {
    state.orbitRadius = radius;
    console.log(`📏 Orbit radius set to ${radius}`);
  }

  function setOrbitSpeed(speed) {
    state.orbitSpeed = speed;
    console.log(`⚡ Orbit speed set to ${speed}`);
  }

  // ============================================
  // UI UPDATE
  // ============================================
  function updateUI() {
    if (!orbitBtn || !statusLabel) return;

    if (state.isOrbiting) {
      orbitBtn.innerHTML = "⏹️ Berhenti";
      orbitBtn.classList.add("active");
      statusLabel.textContent = "🔄 Mengorbit";
      statusLabel.style.color = "#51cf66";
    } else {
      orbitBtn.innerHTML = "🛰️ Mulai Orbit";
      orbitBtn.classList.remove("active");
      statusLabel.textContent = "⏸️ Statis";
      statusLabel.style.color = "rgba(255, 255, 255, 0.6)";
    }
  }

  // ============================================
  // PUBLIC API
  // ============================================
  window.OrbitControl = {
    enable: enable,
    disable: disable,
    toggleOrbit: toggleOrbit,
    setOrbitRadius: setOrbitRadius,
    setOrbitSpeed: setOrbitSpeed,
    isOrbiting: function () {
      return state.isOrbiting;
    },
    isEnabled: function () {
      return state.isEnabled;
    },
  };

  // ============================================
  // EVENT LISTENERS
  // ============================================
  // Bind toggle button
  if (orbitBtn) {
    orbitBtn.addEventListener("click", toggleOrbit);
  }

  // Bind pan buttons
  const panLeftBtn = document.getElementById("panLeftBtn");
  const panRightBtn = document.getElementById("panRightBtn");

  if (panLeftBtn) {
    panLeftBtn.addEventListener("click", function () {
      pan(-1);
    });
  }
  if (panRightBtn) {
    panRightBtn.addEventListener("click", function () {
      pan(1);
    });
  }

  // Keyboard shortcut: O untuk toggle orbit, J/L untuk pan
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    const key = e.key.toLowerCase();

    if (key === "o" && state.isEnabled) {
      toggleOrbit();
    }
    if (key === "j" && state.isEnabled) {
      pan(-1);
    }
    if (key === "l" && state.isEnabled) {
      pan(1);
    }
  });

  console.log("✅ Orbit Control System ready");
})();
