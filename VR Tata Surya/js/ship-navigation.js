/* ============================================
   SHIP NAVIGATION 2.0 - PARENTING SYSTEM
   Logika: Pesawat secara fisik menempel ke orbit planet
   saat lock, menjamin pergerakan 100% mulus sinkron.
   ============================================ */

(function () {
    'use strict';

    console.log('🚀 Ship Navigation System 2.0 (Parenting Logic) initializing...');

    // State Global
    var state = {
        isFlying: false,
        isLocked: false,
        isExploring: false,
        currentPlanetId: null,
        orbitAngle: 0,
        parentContainer: null // Container tempat pesawat menempel (Scene atau OrbitPlanet)
    };

    // Referensi Element
    const shipEl = document.querySelector('#shipRoot');
    const sceneEl = document.querySelector('a-scene');

    // ============================================
    // UTILITY: ATTACH OBJECT (Ganti Parent dengan Mulus)
    // ============================================
    function attachTo(childParams, newParentObj) {
        var childObj = childParams.object3D;

        // 1. Simpan World Transform saat ini (Posisi & Rotasi di dunia nyata)
        var worldPos = new THREE.Vector3();
        var worldQuat = new THREE.Quaternion();
        var worldScale = new THREE.Vector3();

        childObj.getWorldPosition(worldPos);
        childObj.getWorldQuaternion(worldQuat);
        childObj.getWorldScale(worldScale);

        // 2. Pindahkan parent di Three.js Scene Graph
        newParentObj.add(childObj);

        // 3. Konversi World Transform tadi ke Local Transform parent baru
        //    agar visualnya tidak 'lompat' / teleport
        var parentInv = new THREE.Matrix4().copy(newParentObj.matrixWorld).invert();

        // Terapkan matriks invers parent ke posisi world anak
        childObj.position.copy(worldPos);
        childObj.quaternion.copy(worldQuat);
        childObj.scale.copy(worldScale);

        childObj.applyMatrix4(parentInv);

        childObj.updateMatrixWorld(true);
    }

    // ============================================
    // CORE: FLY TO PLANET
    // ============================================
    function flyToPlanet(planetId) {
        console.log(`🚀 Flight Request: ${planetId}`);

        // Validasi
        var targetPlanet = document.querySelector('#' + planetId);
        if (!targetPlanet) return;

        // Jika sedang terbang, batalkan (atau queue) - disini kita reset
        state.isFlying = true;
        state.isLocked = false;
        state.isExploring = false;
        state.currentPlanetId = planetId;

        // 1. Lepaskan pesawat dari planet lama (jika ada), kembalikan ke Scene World
        //    Ini penting agar perhitungan animasi terbang menggunakan koordinat dunia yang absolut
        if (shipEl.object3D.parent !== sceneEl.object3D) {
            attachTo(shipEl, sceneEl.object3D);
            console.log('🌍 Pesawat kembali ke World Space untuk penerbangan');
        }

        // Aktifkan Ghost Mode (Tembus objek) selama terbang agar tidak nyangkut saat takeoff
        shipEl.dataset.isFlying = 'true';

        // 2. Persiapan Animasi
        var startPos = new THREE.Vector3();
        var targetPlanetPos = new THREE.Vector3();

        shipEl.object3D.getWorldPosition(startPos);
        targetPlanet.object3D.getWorldPosition(targetPlanetPos);

        var distance = startPos.distanceTo(targetPlanetPos);
        console.log(`📏 Jarak tempuh: ${distance.toFixed(1)} unit`);

        // Jika sangat dekat, langsung skip
        if (distance < 15) {
            arriveAtPlanet(planetId);
            return;
        }

        // Audio Efek (Lebih halus)
        playFlySound();

        // 3. Konfigurasi Fly Curve (Bezier)
        var duration = Math.max(2000, distance * 25); // Kecepatan disesuaikan jarak
        var startTime = Date.now();

        // Control Point untuk kurva melengkung
        var midPoint = new THREE.Vector3().addVectors(startPos, targetPlanetPos).multiplyScalar(0.5);
        // ARCH TINGGI: Agar melompati planet lain (seperti Bumi) dan tidak menabraknya
        midPoint.y += Math.max(40, distance * 0.5);

        // Toast
        showToast(`� Takeoff menuju ${targetPlanet.dataset.name || planetId}`);

        // 4. ANIMASI LOOP
        function animateFlight() {
            if (!state.isFlying) return; // Cutoff jika interrupted

            var now = Date.now();
            var t = (now - startTime) / duration;

            if (t >= 1) {
                state.isFlying = false;
                arriveAtPlanet(planetId);
                return;
            }

            // Easing Smooth (Sine-like)
            var ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

            // Update posisi target
            targetPlanet.object3D.getWorldPosition(targetPlanetPos);

            // LOGIKA PENDARATAN CERDAS
            // Hitung jarak planet ke matahari
            var distToSun = targetPlanetPos.length();
            var arrivalVector;

            if (distToSun < 60) {
                // Untuk Planet Dalam (Merkurius/Venus):
                // Mendarat di sisi LUAR orbit (menjauh dari matahari) agar tidak nabrak matahari
                // Logika: Posisi Planet + Offset menjauh
                arrivalVector = targetPlanetPos.clone().normalize().multiplyScalar(15);
                var finalDest = targetPlanetPos.clone().add(arrivalVector);
            } else {
                // Untuk Planet Luar:
                // Mendarat di sisi DALAM (menghadap matahari) agar pemandangan bagus (terang)
                arrivalVector = targetPlanetPos.clone().normalize().multiplyScalar(15);
                var finalDest = targetPlanetPos.clone().sub(arrivalVector);
            }

            finalDest.y += 3; // Sedikit di atas bidang ekliptika

            // Bezier Curve calc
            var p0 = startPos;
            // Recalculate midPoint dynamically (optional but smooths moving targets)
            var currentMid = new THREE.Vector3().addVectors(startPos, targetPlanetPos).multiplyScalar(0.5);
            currentMid.y += Math.max(40, distance * 0.5);

            var p1 = currentMid;
            var p2 = finalDest;

            var oneMinusT = 1 - ease;
            var pos = new THREE.Vector3();

            pos.x = (oneMinusT * oneMinusT * p0.x) + (2 * oneMinusT * ease * p1.x) + (ease * ease * p2.x);
            pos.y = (oneMinusT * oneMinusT * p0.y) + (2 * oneMinusT * ease * p1.y) + (ease * ease * p2.y);
            pos.z = (oneMinusT * oneMinusT * p0.z) + (2 * oneMinusT * ease * p1.z) + (ease * ease * p2.z);

            shipEl.object3D.position.copy(pos);

            // Rotasi LookAt (Smooth Slerp)
            var nextT = Math.min(1, ease + 0.01);
            var nextPos = new THREE.Vector3(); // Prediksi posisi frame depan untuk lookAt
            // (Simplifikasi prediksi untuk performa, cukup arah ke target)
            var lookTarget = finalDest.clone();

            var targetQuat = new THREE.Quaternion();
            var m = new THREE.Matrix4().lookAt(pos, lookTarget, new THREE.Vector3(0, 1, 0));
            targetQuat.setFromRotationMatrix(m);

            shipEl.object3D.quaternion.slerp(targetQuat, 0.1);

            requestAnimationFrame(animateFlight);
        }

        animateFlight();
    }

    // ============================================
    // CORE: ARRIVE & LOCK (Sistem Parenting)
    // ============================================
    function arriveAtPlanet(planetId) {
        var planet = document.querySelector('#' + planetId);
        // Kita butuh Orbit Container-nya, bukan Mesh Planet-nya
        // Karena Planet Mesh mungkin berputar (rotasi siang-malam), kita tidak mau pesawat pusing ikut muter
        // Tapi kita mau ikut Orbit (Revolusi).
        // Struktur: OrbitEntity -> PlanetEntity

        var orbitParent = planet.parentElement; // Asumsi structure: <entity orbit><entity planet/></entity>

        if (!orbitParent) {
            console.error("Structure Error: Planet tidak punya parent orbit");
            return;
        }

        console.log(`✅ Arrived at ${planetId}. Locking to Orbit System...`);

        // State
        state.isLocked = true;
        state.currentPlanetId = planetId;

        // 1. ATTACH PESAWAT KE ORBIT PARENT
        //    Ini adalah kuncinya! Pesawat jadi anak dari Orbit
        //    Sehingga gerakan orbit otomatis membawa pesawat.
        attachTo(shipEl, orbitParent.object3D);

        // 2. ALIGNMENT HALUS
        //    Setelah attach, kita rapikan posisi relatifnya (Local Position)
        //    agar pas di posisi "parkir" yang enak (depan planet)

        // Ambil posisi lokal planet di dalam orbit (biasanya x=radius, y=0, z=0)
        var planetLocalPos = planet.object3D.position.clone();

        // Ambil skala planet untuk menentukan jarak pandang optimal
        var scaleVec = new THREE.Vector3();
        planet.object3D.getWorldScale(scaleVec);
        var pScale = Math.max(scaleVec.x, scaleVec.y, scaleVec.z);

        // Jarak dinamis: Base 8 unit + (Scale * 4)
        // Contoh: Bumi (scale 1) -> Jarak 12
        // Jupiter (scale 4) -> Jarak 24
        var viewDist = 8 + (pScale * 5);

        // Tentukan posisi parkir relatif terhadap local planet
        // KITA HAPUS OFFSET Z (agar lurus di tengah)
        // Parkir di sisi DALAM (menghadap matahari, x negatif)
        var parkingOffset = new THREE.Vector3(-viewDist, 2, 0);

        var finalLocalPos = planetLocalPos.clone().add(parkingOffset);

        // Tween/Lerp posisi local pesawat ke posisi parkir sempurna
        // Kita pakai animasi frame pendek untuk 'docking'
        var dockingStart = Date.now();
        var startLocalPos = shipEl.object3D.position.clone();
        var startLocalQuat = shipEl.object3D.quaternion.clone();

        function animateDocking() {
            if (!state.isLocked) return;

            var t = (Date.now() - dockingStart) / 1000; // 1 detik docking
            if (t > 1) t = 1;

            var ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

            // Interpolasi Posisi Lokal
            shipEl.object3D.position.lerpVectors(startLocalPos, finalLocalPos, ease);

            // Interpolasi Rotasi Lokal (Menghadap Planet)
            // Matriks lookAt local: Dari posisi pesawat ke posisi planet
            var m = new THREE.Matrix4().lookAt(shipEl.object3D.position, planetLocalPos, new THREE.Vector3(0, 1, 0));
            var targetQuat = new THREE.Quaternion().setFromRotationMatrix(m);
            shipEl.object3D.quaternion.slerp(targetQuat, 0.1);

            if (t < 1) {
                requestAnimationFrame(animateDocking);
            } else {
                // Selesai docking
                showToast(`✅ Orbit Stabil di ${planet.dataset.name}`);
                playArriveSound();

                // Show Info PAnel
                if (window.UIManager && window.UIManager.showPlanetInfo) {
                    window.UIManager.showPlanetInfo(planetId);
                }
            }
        }
        animateDocking();
    }

    // ============================================
    // MODE ORBIT/EKSPLORASI (Keliling planet)
    // ============================================
    function startExploration() {
        if (!state.isLocked || !state.currentPlanetId) {
            showToast("⚠️ Harus berada di planet dulu!");
            return;
        }

        state.isExploring = true;
        state.isLocked = false; // Disable docking lock, enable dynamic orbit
        state.orbitAngle = 0;

        var planet = document.querySelector('#' + state.currentPlanetId);

        showToast("🛰️ Memulai orbit eksplorasi...");

        // Kita masih attached ke parent orbit planet
        // Jadi perhitungan posisi relatif sangat mudah: center = planetLocalPos

        function animateLocalOrbit() {
            if (!state.isExploring) return;

            // Posisi pusat planet (lokal terhadap orbit system)
            var center = planet.object3D.position.clone();

            // Tambahkan sudut
            state.orbitAngle += 0.005;

            var radius = 10;
            var x = Math.cos(state.orbitAngle) * radius;
            var z = Math.sin(state.orbitAngle) * radius;
            var y = Math.sin(state.orbitAngle * 0.5) * 3; // Naik turun

            // Set posisi lokal (relatif terhadap sistem orbit matahari)
            // Jadi pesawat berputar mengelilingi planet, sementara planet mengelilingi matahari
            shipEl.object3D.position.set(
                center.x + x,
                center.y + y,
                center.z + z
            );

            // Selalu menghadap planet
            var m = new THREE.Matrix4().lookAt(shipEl.object3D.position, center, new THREE.Vector3(0, 1, 0));
            // Tambah sedikit banking (miring kanan)
            var roll = new THREE.Matrix4().makeRotationZ(-0.3);
            m.multiply(roll);

            shipEl.object3D.quaternion.setFromRotationMatrix(m);

            requestAnimationFrame(animateLocalOrbit);
        }
        animateLocalOrbit();
    }

    function toggleExploration() {
        if (state.isExploring) {
            // Stop
            state.isExploring = false;
            // Re-lock (Docking ulang) ke posisi parkir
            arriveAtPlanet(state.currentPlanetId);
            document.getElementById('exploreBtn').innerText = "🚀 Mode Eksplorasi";
        } else {
            document.getElementById('exploreBtn').innerText = "⏹️ Stop Orbit";
            startExploration();
        }
    }

    // ============================================
    // AUDIO HELPER (Soft & Pleasant)
    // ============================================
    function playFlySound() {
        if (!window.SoundFX) return;
        // Gunakan tone yang lebih rendah/halus
        // Kita panggil fungsi custom jika ada, atau standar
        window.SoundFX.play('flyStart');
    }

    function playArriveSound() {
        if (!window.SoundFX) return;
        window.SoundFX.play('arrive');
    }

    function showToast(msg) {
        console.log("🔔 " + msg);
        if (window.HelpPanel) window.HelpPanel.showToast(msg);
    }

    // ============================================
    // INPUT HANDLERS
    // ============================================
    window.ShipNavigation = {
        flyToPlanet: flyToPlanet,
        toggleExploration: toggleExploration,
        selectPlanet: function (id) { state.currentPlanetId = id; }
    };

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT') return;
        const key = e.key.toLowerCase();

        if (key === 'e') toggleExploration();

        // 1-8 for planets
        const num = parseInt(key);
        if (!isNaN(num) && num >= 1 && num <= 8) {
            const planets = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
            flyToPlanet(planets[num - 1]);
        }
    });

    // Bind Button
    setTimeout(() => {
        var btn = document.getElementById('exploreBtn');
        if (btn) btn.onclick = toggleExploration;
    }, 1000);

})();
