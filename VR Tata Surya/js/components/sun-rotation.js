/* ============================================
   SUN ROTATION COMPONENT
   Handles the Sun's axial rotation
   Sun rotates with a period of about 25 days at equator
   ============================================ */

AFRAME.registerComponent("sun-rotation", {
  schema: {
    // Self rotation speed (calculated from period of ~25 Earth days)
    // 2π radians per 25 days = 0.00029 rad/s (real time)
    // Accelerated for demonstration
    selfSpeed: { type: "number", default: 0.03 },
    // Axial tilt in degrees (Sun has 7.25° tilt relative to ecliptic plane)
    axisTilt: { type: "number", default: 7.25 },
  },

  init: function () {
    // Store speed value to avoid undefined errors
    this.rotationSpeed = this.data.selfSpeed;

    // Apply axial tilt
    const tiltRad = THREE.MathUtils.degToRad(this.data.axisTilt);
    this.el.object3D.rotation.z = tiltRad;

    console.log("☀️ Sun rotation initialized:");
    console.log("   - Tilt:", this.data.axisTilt + "°");
    console.log(
      "   - Rotation speed:",
      this.rotationSpeed.toFixed(4),
      "rad/s (accelerated for demo)"
    );
  },

  tick: function (t, dt) {
    if (!dt || !this.rotationSpeed) return;

    // Sun rotates smoothly on its own axis
    // Using deltaTime for frame-rate independent animation
    this.el.object3D.rotation.y += this.rotationSpeed * (dt / 1000);
  },
});
