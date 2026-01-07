/* ============================================
   SUN ROTATION COMPONENT
   Handles the Sun's axial rotation
   Sun rotates with a period of about 25 days at equator
   ============================================ */

AFRAME.registerComponent('sun-rotation', {
    schema: {
        // Self rotation speed (radians per second)
        selfSpeed: { type: 'number', default: 0.05 },
        // Axial tilt in degrees (Sun has 7.25° tilt relative to ecliptic plane)
        axisTilt: { type: 'number', default: 7.25 }
    },

    init: function () {
        // Apply axial tilt
        const tiltRad = THREE.MathUtils.degToRad(this.data.axisTilt);
        this.el.object3D.rotation.z = tiltRad;
        console.log('☀️ Sun rotation initialized with tilt:', this.data.axisTilt + '°');
    },

    tick: function (t, dt) {
        if (!dt) return;

        // Sun rotates on its own axis
        this.el.object3D.rotation.y += this.data.selfSpeed * dt / 1000;
    }
});
