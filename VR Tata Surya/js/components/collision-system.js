/* ============================================
   A-FRAME COLLISION SYSTEM
   Komponen untuk collision detection di scene
   Bekerja bersama collision-avoidance.js
   ============================================ */

(function () {
  'use strict';

  console.log('🛡️ A-Frame Collision System loading...');

  // Registry untuk semua collider
  window.__colliders = window.__colliders || [];

  // Prevent double registration
  if (AFRAME.components['collision-system'] || AFRAME.components['collider']) return;

  // ============================================
  // COLLISION RADII (sinkron dengan collision-avoidance.js)
  // ============================================

  const OBJECT_RADII = {
    sun: 8,
    mercury: 1.5,
    venus: 2.5,
    earth: 3,
    mars: 2.5,
    jupiter: 6,
    saturn: 6,
    uranus: 4,
    neptune: 4,
    ship: 1.5, // Diperbesar agar lebih aman (tidak gampang tembus)
    shipRoot: 1.5
  };

  // ============================================
  // COLLIDER COMPONENT
  // Attach ke entity untuk membuatnya bisa bertabrakan
  // ============================================

  AFRAME.registerComponent('collider', {
    schema: {
      radius: { type: 'number', default: 0 }, // Override radius manual
      type: { type: 'string', default: 'generic' }, // 'planet', 'ship', 'sun'
      active: { type: 'boolean', default: true }
    },

    init() {
      // ... (sama seperti sebelumnya) ...
      const el = this.el;
      const self = this;

      const compute = () => {
        let r = parseFloat(self.data.radius) || 0;
        if (!r && el.id && OBJECT_RADII[el.id]) {
          r = OBJECT_RADII[el.id];
        }
        try {
          if ((!r || r <= 0) && el.object3D) {
            const box = new THREE.Box3().setFromObject(el.object3D);
            const sphere = box.getBoundingSphere(new THREE.Sphere());
            r = sphere.radius || 1;
          }
        } catch (e) { r = r || 1; }

        self.radius = r;
        self.center = new THREE.Vector3();
        el.dataset.colliderRadius = String(self.radius);
        el.dataset.colliderType = self.data.type || 'generic';
        console.log(`🔵 Collider registered: ${el.id || 'unknown'} (radius: ${self.radius.toFixed(2)})`);
      };

      if (el.hasLoaded) compute();
      else el.addEventListener('model-loaded', compute, { once: true });
      window.__colliders.push(this);
    },

    remove() {
      const idx = window.__colliders.indexOf(this);
      if (idx !== -1) window.__colliders.splice(idx, 1);
    },

    tick() {
      if (this.el && this.el.object3D && this.center) {
        this.el.object3D.getWorldPosition(this.center);
      }
    }
  });

  // ============================================
  // COLLISION SYSTEM
  // ============================================

  AFRAME.registerComponent('collision-system', {
    schema: { enabled: { type: 'boolean', default: true }, debug: { type: 'boolean', default: false } },
    init() { this.tmpVec = new THREE.Vector3(); this.lastLogTime = 0; console.log('✅ Collision System initialized'); },
    tick(t, dt) {
      if (!this.data.enabled) return;
      const colliders = window.__colliders || [];
      if (colliders.length < 2) return;

      for (let i = 0; i < colliders.length; i++) {
        const a = colliders[i];
        if (!a.el || !a.data.active || !a.center) continue;
        // Optimization: center updated di collider.tick()

        for (let j = i + 1; j < colliders.length; j++) {
          const b = colliders[j];
          if (!b.el || !b.data.active || !b.center) continue;

          const dist = a.center.distanceTo(b.center);
          const threshold = (parseFloat(a.radius) || 1) + (parseFloat(b.radius) || 1);

          if (dist <= threshold) {
            const eventData = { other: b.el, otherId: b.el.id, distance: dist, threshold: threshold };
            try {
              if (a.el.emit) a.el.emit('collide', eventData);
              if (b.el.emit) b.el.emit('collide', { ...eventData, other: a.el, otherId: a.el.id });
            } catch (e) { }

            if (this.data.debug && Date.now() - this.lastLogTime > 1000) {
              console.log(`💥 Collision: ${a.el.id} ↔ ${b.el.id}`);
              this.lastLogTime = Date.now();
            }
          }
        }
      }
    }
  });

  // ============================================
  // SOLID BODY - HARD COLLISION RESPONSE
  // ============================================

  AFRAME.registerComponent('solid-body', {
    schema: {
      mass: { type: 'number', default: 1 },
      immovable: { type: 'boolean', default: false }
    },

    init() {
      const self = this;
      this.el.addEventListener('collide', function (evt) {
        if (self.data.immovable) return; // Planet tidak bergerak

        // GHOST MODE: Abaikan tabrakan saat sedang Autopilot Terbang
        // Ini mencegah pesawat nyangkut di planet saat takeoff
        if (self.el.dataset.isFlying === 'true') return;

        const other = evt.detail.other;
        if (!other || !other.object3D) return;

        // 1. Hitung arah pantulan (World Space)
        const myWorldPos = new THREE.Vector3();
        const otherWorldPos = new THREE.Vector3();
        self.el.object3D.getWorldPosition(myWorldPos);
        other.object3D.getWorldPosition(otherWorldPos);

        // Vector dari Obstacle ke Pesawat (Menjauh)
        const pushDir = myWorldPos.clone().sub(otherWorldPos).normalize();

        // Jarak yang harus dipentalkan agar tidak tembus
        // overlap = (radiusA + radiusB) - actualDistance
        const overlap = Math.max(0, evt.detail.threshold - evt.detail.distance);
        const pushDist = overlap + 0.2; // Tambahan buffer 0.2 unit

        if (pushDist > 0) {
          // Posisi baru di World Space
          const newWorldPos = myWorldPos.add(pushDir.multiplyScalar(pushDist));

          // 2. Konversi ke Local Space (PENTING untuk parenting)
          const parent = self.el.object3D.parent;
          if (parent) {
            parent.worldToLocal(newWorldPos);
          }

          // 3. Terapkan posisi baru (Hard Stop)
          self.el.object3D.position.copy(newWorldPos);

          // Hentikan velocity jika ada (untuk ship-controller)
          // Ini bisa ditambahkan jika ship-controller mendukung 'stop()'
        }
      });
    }
  });

  // ============================================
  // AUTO-REGISTER COLLIDERS
  // ============================================

  function autoRegisterColliders() {
    // Register planet colliders
    const planets = ['sun', 'mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

    planets.forEach(id => {
      const el = document.querySelector('#' + id);
      if (el && !el.hasAttribute('collider')) {
        el.setAttribute('collider', {
          radius: OBJECT_RADII[id] || 3,
          type: id === 'sun' ? 'sun' : 'planet'
        });
        el.setAttribute('solid-body', { immovable: true });
      }
    });

    // Register ship collider
    const ship = document.querySelector('#shipRoot');
    if (ship && !ship.hasAttribute('collider')) {
      ship.setAttribute('collider', {
        radius: OBJECT_RADII.ship || 0.5,
        type: 'ship'
      });
      ship.setAttribute('solid-body', { mass: 1 });
    }

    // Enable collision system on scene
    const scene = document.querySelector('a-scene');
    if (scene && !scene.hasAttribute('collision-system')) {
      scene.setAttribute('collision-system', { enabled: true });
    }

    console.log('✅ Auto-registered colliders for planets and ship');
  }

  // Wait for scene to load
  const scene = document.querySelector('a-scene');
  if (scene) {
    if (scene.hasLoaded) {
      setTimeout(autoRegisterColliders, 500);
    } else {
      scene.addEventListener('loaded', () => {
        setTimeout(autoRegisterColliders, 500);
      });
    }
  } else {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(autoRegisterColliders, 1000);
    });
  }

  console.log('✅ A-Frame Collision System loaded');

})();
