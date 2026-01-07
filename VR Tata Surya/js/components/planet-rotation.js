/* ============================================
   PLANET ROTATION COMPONENT
   Menangani rotasi planet pada sumbu sendiri (axial rotation)
   dengan data realistis dari NASA
   ============================================ */

(function () {
  // Prevent double registration error
  if (AFRAME.components["planet-rotation"]) return;

  // Data rotasi realistis planet (dalam Earth days untuk 1 rotasi penuh)
  // Dikali dengan TIME_SCALE untuk demonstrasi yang lebih cepat
  const TIME_SCALE = 0.5; // Scale untuk mempercepat animasi (nilai lebih kecil = lebih cepat)

  const ROTATION_DATA = {
    sun: {
      period: 25, // 25 hari Bumi
      axisTilt: 7.25, // derajat
      direction: 1, // 1 = normal, -1 = retrograde
    },
    mercury: {
      period: 58.6, // 58.6 hari Bumi
      axisTilt: 0.034, // hampir tegak lurus
      direction: 1,
    },
    venus: {
      period: 243, // 243 hari Bumi (lebih lama dari 1 tahun Venus!)
      axisTilt: 177.4, // terbalik!
      direction: -1, // retrograde rotation
    },
    earth: {
      period: 1, // 1 hari = 24 jam
      axisTilt: 23.5, // miring 23.5° (sebab musim)
      direction: 1,
    },
    mars: {
      period: 1.03, // 24.6 jam
      axisTilt: 25.2, // mirip Bumi
      direction: 1,
    },
    jupiter: {
      period: 0.41, // 9.9 jam (sangat cepat!)
      axisTilt: 3.1,
      direction: 1,
    },
    saturn: {
      period: 0.45, // 10.7 jam
      axisTilt: 26.7,
      direction: 1,
    },
    uranus: {
      period: 0.72, // 17.2 jam
      axisTilt: 97.8, // Miring ekstrem! Hampir "tidur"
      direction: -1, // retrograde
    },
    neptune: {
      period: 0.67, // 16.1 jam
      axisTilt: 28.3,
      direction: 1,
    },
  };

  AFRAME.registerComponent("planet-rotation", {
    schema: {
      planet: { type: "string", default: "earth" },
    },

    init: function () {
      const planetId = this.data.planet;
      const config = ROTATION_DATA[planetId];

      if (!config) {
        console.warn(`⚠️ No rotation data for planet: ${planetId}`);
        return;
      }

      this.config = config;

      // Hitung kecepatan rotasi (radians per detik)
      // Period dalam hari Bumi, kita konversi ke detik simulasi
      // 2π radians = 1 putaran penuh
      const periodInSeconds = config.period * TIME_SCALE * 60; // dipercepat untuk demo
      this.rotationSpeed = ((Math.PI * 2) / periodInSeconds) * config.direction;

      // Terapkan axial tilt
      const tiltRad = THREE.MathUtils.degToRad(config.axisTilt);
      this.el.object3D.rotation.z = tiltRad;

      console.log(
        `🌍 ${planetId}: Rotation period=${
          config.period
        } days, speed=${this.rotationSpeed.toFixed(4)} rad/s, tilt=${
          config.axisTilt
        }°`
      );
    },

    tick: function (t, dt) {
      if (!dt || !this.rotationSpeed) return;

      // Rotasi planet pada sumbu Y
      this.el.object3D.rotation.y += this.rotationSpeed * (dt / 1000);
    },
  });

  console.log("✅ Planet Rotation Component Registered");
})();
