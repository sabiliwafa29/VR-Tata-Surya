/* ============================================
   SIMPLE ORBIT - THE ALL-IN-ONE SOLUTION
   Mengatur Pergerakan Planet DAN Menggambar Garis Orbitnya
   Agar posisi planet 100% menempel pada garis.
   ============================================ */

(function () {
    // SPEED FACTOR
    const TIME_SCALE = 3.0;

    // KONFIGURASI RADIUS, SPEED, COLOR, dan Y-OFFSET (Official Source of Truth)
    // RADIUS: 2x LEBIH BESAR dari sebelumnya
    // yOffset: NEGATIF BESAR agar planet turun cukup dalam
    const MASTER_ORBIT_CONFIG = {
        mercury: { radius: 48, speed: 0.08 * TIME_SCALE, color: '#b0b0b0', yOffset: 0 },
        venus: { radius: 64, speed: 0.06 * TIME_SCALE, color: '#ffa500', yOffset: 0 },
        earth: { radius: 80, speed: 0.05 * TIME_SCALE, color: '#4da6ff', yOffset: 0 },
        mars: { radius: 112, speed: 0.04 * TIME_SCALE, color: '#ff6b6b', yOffset: 0 },
        jupiter: { radius: 160, speed: 0.025 * TIME_SCALE, color: '#ffa94d', yOffset: 0 },
        saturn: { radius: 208, speed: 0.018 * TIME_SCALE, color: '#ffe066', yOffset: 0 },
        uranus: { radius: 256, speed: 0.012 * TIME_SCALE, color: '#66d9e8', yOffset: 0 },
        neptune: { radius: 304, speed: 0.008 * TIME_SCALE, color: '#748ffc', yOffset: 0 }
    };

    // Export config jika diperlukan file lain
    window.SIMPLE_ORBIT_DATA = MASTER_ORBIT_CONFIG;

    // Global registry untuk garis orbit agar bisa ditoggle UI
    window.simpleOrbitLines = [];
    window.orbitLinesVisible = false; // State global visibility

    // Prevent double registration error
    if (AFRAME.components['simple-orbit']) return;

    AFRAME.registerComponent('simple-orbit', {
        schema: {
            speed: { type: 'number', default: 0.01 },
            radius: { type: 'number', default: 10 }
        },

        init: function () {
            // 1. Identifikasi Planet
            this.planetId = this.el.id.replace('Orbit', '');
            const config = MASTER_ORBIT_CONFIG[this.planetId];

            if (!config) {
                console.warn(`⚠️ Config not found for ${this.planetId}`);
                return;
            }

            this.radius = config.radius;
            this.speed = config.speed;
            this.color = config.color;
            this.yOffset = config.yOffset || 0; // Offset Y untuk Planet

            // DEBUG: Tampilkan config yang dipakai
            console.log(`🪐 ${this.planetId}: radius=${this.radius}, color=${this.color}, yOffset=${this.yOffset}`);

            // 2. Cari Objek Planet (Anak dari entity ini)
            this.planetEl = this.el.querySelector('.planet');
            if (!this.planetEl) {
                console.error(`❌ No .planet child found in ${this.el.id}`);
                return;
            }

            // ========================================
            // POSISI PLANET: FORCE KE RADIUS + Y OFFSET
            // ========================================
            // Kita reset Container ke 0,0,0
            this.el.object3D.position.set(0, 0, 0);

            // LOGIKA BARU: Planet yang menyesuaikan diri (Naik/Turun)
            this.planetEl.object3D.position.set(this.radius, this.yOffset, 0);

            // ========================================
            // GARIS ORBIT: GAMBAR SENDIRI DI SINI
            // ========================================
            this.createOrbitLine();

            // ========================================
            // ROTASI AWAL (FIXED, not random)
            // Semua planet mulai dari posisi yang sama (Urut)
            // ========================================
            // Offset tetap berdasarkan urutan planet agar tidak saling tumpuk
            const STARTING_ANGLES = {
                mercury: 0,
                venus: Math.PI * 0.15,
                earth: Math.PI * 0.3,
                mars: Math.PI * 0.45,
                jupiter: Math.PI * 0.6,
                saturn: Math.PI * 0.75,
                uranus: Math.PI * 0.9,
                neptune: Math.PI * 1.05
            };

            this.orbitAngle = STARTING_ANGLES[this.planetId] || 0;
            this.el.object3D.rotation.y = this.orbitAngle;

            // Counter-rotate planet agar tidak terlihat berputar pada sumbunya sendiri
            // saat mengelilingi matahari (opsional, tapi bagus untuk lighting)
            this.planetEl.object3D.rotation.y = -this.orbitAngle;

            console.log(`✅ Orbit Ready: ${this.planetId} @ Radius ${this.radius}, StartAngle: ${(this.orbitAngle * 180 / Math.PI).toFixed(1)}°`);
        },

        createOrbitLine: function () {
            // Membuat lingkaran menggunakan THREE.LineLoop
            // Radius SAMA PERSIS dengan posisi planet (this.radius)
            // Y position SAMA dengan yOffset planet (this.yOffset)

            const segments = 128;
            const points = [];

            for (let i = 0; i <= segments; i++) {
                const theta = (i / segments) * Math.PI * 2;
                points.push(new THREE.Vector3(
                    Math.cos(theta) * this.radius,
                    0, // Garis orbit selalu FLAT di 0, planet yang naik/turun
                    Math.sin(theta) * this.radius
                ));
            }

            const geometry = new THREE.BufferGeometry().setFromPoints(points);
            const material = new THREE.LineBasicMaterial({
                color: this.color,
                opacity: 0.6,
                transparent: true,
                linewidth: 1
            });

            const line = new THREE.LineLoop(geometry, material);

            // DEFAULT OFF (Sesuai request user)
            line.visible = window.orbitLinesVisible;

            // PENTING:
            // Garis ini kita masukkan ke SCENE (bukan ke this.el yang berputar).
            // Kenapa? Agar garisnya diam statis, sementara planet (di dalam this.el) berputar di atasnya.
            // Posisi 0,0,0 (Matahari).

            const scene = this.el.sceneEl.object3D;
            scene.add(line);

            // Simpan referensi buat cleanup kalau perlu
            this.orbitLine = line;
            window.simpleOrbitLines.push(line);
        },

        tick: function (t, dt) {
            if (!dt || !this.planetEl) return;

            // 1. Putar Container Orbit (Revolusi)
            const rotationStep = this.speed * (dt / 1000);
            this.el.object3D.rotation.y -= rotationStep;

            // 2. FORCE POSITION UPDATE EVERY FRAME
            // Memastikan posisi Y planet tetap sesuai yOffset,
            // untuk mencegah reset oleh sistem fisika atau animasi lain.
            this.planetEl.object3D.position.y = this.yOffset;
        },

        remove: function () {
            // Cleanup garis jika komponen dihapus
            if (this.orbitLine) {
                this.el.sceneEl.object3D.remove(this.orbitLine);
            }
        }
    });

    // Dummy function untuk kompatibilitas jika ada yang panggil
    window.initOrbitLines = function () { console.log('Orbit lines handled by SimpleOrbit now.'); };

    // FUNGSI TOGGLE GLOBAL (Pengganti orbit-line.js)
    window.toggleOrbitLines = function () {
        window.orbitLinesVisible = !window.orbitLinesVisible;

        // Update semua garis yang terdaftar
        if (window.simpleOrbitLines) {
            window.simpleOrbitLines.forEach(line => {
                if (line) line.visible = window.orbitLinesVisible;
            });
        }

        console.log("Orbit Lines Visibility: " + window.orbitLinesVisible);
        updateOrbitButtonUI(); // Update UI langsung
        return window.orbitLinesVisible;
    };

    function updateOrbitButtonUI() {
        const btn = document.getElementById('toggleOrbitBtn');
        if (!btn) return;

        if (window.orbitLinesVisible) {
            btn.textContent = '🔵 Sembunyikan Orbit';
            btn.classList.add('orbit-visible');
        } else {
            btn.textContent = '⚪ Tampilkan Orbit';
            btn.classList.remove('orbit-visible');
        }

        // Pastikan event listener terpasang (Self-healing)
        btn.onclick = window.toggleOrbitLines;
    }

    // Initialize UI Button state & event immediately
    // Gunakan interval check sebentar untuk memastikan DOM ready
    const initInterval = setInterval(() => {
        const btn = document.getElementById('toggleOrbitBtn');
        if (btn) {
            updateOrbitButtonUI(); // Set initial state
            clearInterval(initInterval);
            console.log("✅ Orbit Button Wired Successfully by SimpleOrbit");
        }
    }, 500);

})();
