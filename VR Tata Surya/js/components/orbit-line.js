/* ============================================
   ORBIT LINE - Garis Orbit
   MENGGUNAKAN RADIUS DARI simple-orbit.js!
   ============================================ */

(function () {
    'use strict';

    window.orbitLinesVisible = false;
    window.orbitLineMeshes = [];

    // Warna orbit untuk setiap planet
    var ORBIT_COLORS = {
        mercury: '#b0b0b0',   // Abu-abu
        venus: '#ffa500',     // Orange
        earth: '#4da6ff',     // Biru
        mars: '#ff6b6b',      // Merah
        jupiter: '#ffa94d',   // Orange muda
        saturn: '#ffe066',    // Kuning
        uranus: '#66d9e8',    // Cyan
        neptune: '#748ffc'    // Biru-ungu
    };

    /**
     * Buat lingkaran orbit
     */
    function createOrbitCircle(radius, color, yPosition) {
        yPosition = yPosition || 0;
        var segments = 128;
        var points = [];

        for (var i = 0; i <= segments; i++) {
            var theta = (i / segments) * Math.PI * 2;
            points.push(new THREE.Vector3(
                Math.cos(theta) * radius,
                yPosition,
                Math.sin(theta) * radius
            ));
        }

        var geometry = new THREE.BufferGeometry().setFromPoints(points);
        var material = new THREE.LineBasicMaterial({
            color: color,
            opacity: 0.8,
            transparent: true,
            linewidth: 2
        });

        var line = new THREE.Line(geometry, material);
        line.visible = window.orbitLinesVisible;
        line.name = 'orbitLine';

        return line;
    }

    /**
     * Inisialisasi semua garis orbit
     */
    window.initOrbitLines = function () {
        console.log('🔵 Creating orbit lines...');

        // Tunggu sampai SIMPLE_ORBIT_DATA tersedia
        if (!window.SIMPLE_ORBIT_DATA) {
            console.log('⏳ Waiting for SIMPLE_ORBIT_DATA...');
            setTimeout(window.initOrbitLines, 500);
            return;
        }

        // Hapus orbit lines yang lama
        window.orbitLineMeshes.forEach(function (m) {
            if (m.parent) m.parent.remove(m);
            if (m.geometry) m.geometry.dispose();
            if (m.material) m.material.dispose();
        });
        window.orbitLineMeshes = [];

        // Cari scene
        var scene = document.querySelector('a-scene');
        if (!scene || !scene.object3D) {
            setTimeout(window.initOrbitLines, 500);
            return;
        }

        // Urutan planet
        var planetOrder = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];

        planetOrder.forEach(function (planetId, index) {
            var data = window.SIMPLE_ORBIT_DATA[planetId];
            if (!data) return;

            var radius = data.radius;
            var color = ORBIT_COLORS[planetId] || '#888888';

            var circle = createOrbitCircle(radius, color, 0);
            circle.position.set(0, 0, 0);
            circle.userData.planetId = planetId;

            scene.object3D.add(circle);
            window.orbitLineMeshes.push(circle);

            console.log('   ' + (index + 1) + '. ' + planetId + ': radius = ' + radius);
        });

        console.log('✅ ' + window.orbitLineMeshes.length + ' orbit lines created!');
    };

    /**
     * Toggle visibility garis orbit
     */
    window.toggleOrbitLines = function () {
        if (!window.orbitLineMeshes || window.orbitLineMeshes.length === 0) {
            window.initOrbitLines();
        }

        window.orbitLinesVisible = !window.orbitLinesVisible;

        window.orbitLineMeshes.forEach(function (m) {
            m.visible = window.orbitLinesVisible;
        });

        // Update tombol
        var btn = document.getElementById('toggleOrbitBtn');
        if (btn) {
            if (window.orbitLinesVisible) {
                btn.innerHTML = '🔵 Sembunyikan Orbit';
                btn.classList.add('orbit-visible');
            } else {
                btn.innerHTML = '🔵 Tampilkan Orbit';
                btn.classList.remove('orbit-visible');
            }
        }

        console.log('🔵 Orbits: ' + (window.orbitLinesVisible ? 'VISIBLE' : 'HIDDEN'));
        return window.orbitLinesVisible;
    };

    /**
     * Dapatkan info orbit
     */
    window.getOrbitInfo = function (planetId) {
        if (!window.ORBIT_RADII) return null;
        return {
            radius: window.ORBIT_RADII[planetId],
            color: ORBIT_COLORS[planetId],
            speed: window.ORBIT_SPEEDS ? window.ORBIT_SPEEDS[planetId] : null
        };
    };

    // Refresh orbit lines
    window.refreshOrbitLines = function () {
        console.log('🔄 Refreshing orbit lines...');
        window.initOrbitLines();
    };

    // Auto-init
    document.addEventListener('DOMContentLoaded', function () {
        var scene = document.querySelector('a-scene');
        if (scene) {
            if (scene.hasLoaded) {
                setTimeout(window.initOrbitLines, 3000);
            } else {
                scene.addEventListener('loaded', function () {
                    setTimeout(window.initOrbitLines, 3000);
                });
            }
        }
    });

    console.log('✅ Orbit Line module ready');

})();
