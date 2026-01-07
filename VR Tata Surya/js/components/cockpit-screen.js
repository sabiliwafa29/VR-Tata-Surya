/* ============================================
   COCKPIT SCREEN - Front Camera Display
   Menampilkan pemandangan depan pesawat di layar kokpit
   ============================================ */

(function () {
    'use strict';

    console.log('[CockpitScreen] Loading...');

    // Prevent double registration
    if (AFRAME.components['cockpit-screen']) return;

    AFRAME.registerComponent('cockpit-screen', {
        schema: {
            width: { type: 'number', default: 0.8 },
            height: { type: 'number', default: 0.48 }
        },

        init: function () {
            console.log('[CockpitScreen] Initializing...');

            this.frontCamera = null;
            this.renderTarget = null;
            this.videoMesh = null;
            this.frameMeshes = [];
            this.renderer = null;
            this.threeScene = null;
            this.frameCount = 0;
            this.isReady = false;

            // Create screen tapi JANGAN tampilkan dulu
            this.createScreen();

            // Sembunyikan screen sampai pesawat terlihat
            this.el.object3D.visible = false;

            var self = this;

            function showScreen() {
                console.log('[CockpitScreen] Showing screen...');
                self.setupCamera();
                self.el.object3D.visible = true;
            }

            // Polling: Cek setiap 100ms apakah model pesawat sudah ada meshnya
            function waitForShip() {
                var shipEl = document.querySelector('#ship');
                if (shipEl && shipEl.object3D && shipEl.object3D.children.length > 0) {
                    // Model sudah ada mesh, tampilkan screen
                    showScreen();
                } else {
                    // Belum ada, cek lagi
                    setTimeout(waitForShip, 100);
                }
            }

            // Mulai polling setelah scene loaded
            var sceneEl = this.el.sceneEl;
            if (sceneEl.hasLoaded) {
                waitForShip();
            } else {
                sceneEl.addEventListener('loaded', waitForShip);
            }
        },

        createScreen: function () {
            var w = this.data.width;
            var h = this.data.height;

            // Main screen (will show front camera view)
            var geo = new THREE.PlaneGeometry(w, h);
            var mat = new THREE.MeshBasicMaterial({
                color: 0x111111, // Dark screen before camera loads
                side: THREE.DoubleSide
            });
            this.videoMesh = new THREE.Mesh(geo, mat);
            this.el.object3D.add(this.videoMesh);

            // Thin Grey Outline (Border)
            var borderThickness = 0.01; // 1cm total extra width/height -> 5mm border per side
            var borderGeo = new THREE.PlaneGeometry(w + borderThickness, h + borderThickness);
            var borderMat = new THREE.MeshBasicMaterial({ color: 0x555555 }); // Abu-abu gelap/sedang
            var borderMesh = new THREE.Mesh(borderGeo, borderMat);
            // Taruh sedikit di belakang layar video (z - 0.001) agar muncul sebagai bingkai
            borderMesh.position.z = -0.002;
            this.el.object3D.add(borderMesh);

            console.log('[CockpitScreen] Screen created (with thin border)');
        },

        setupCamera: function () {
            var sceneEl = this.el.sceneEl;

            if (!sceneEl.renderer) {
                console.error('[CockpitScreen] No renderer!');
                return;
            }

            this.renderer = sceneEl.renderer;
            this.threeScene = sceneEl.object3D;

            // Create render target (texture untuk layar)
            this.renderTarget = new THREE.WebGLRenderTarget(512, 256, {
                minFilter: THREE.LinearFilter,
                magFilter: THREE.LinearFilter,
                format: THREE.RGBAFormat
            });

            // Apply texture to screen
            if (this.videoMesh) {
                this.videoMesh.material.map = this.renderTarget.texture;
                this.videoMesh.material.color.setHex(0xffffff);
                this.videoMesh.material.needsUpdate = true;
            }

            // Create front camera (virtual camera di depan pesawat)
            // FOV 15: Balance (Zoom cukup besar, tapi field cukup lebar agar planet tidak gampang hilang)
            this.frontCamera = new THREE.PerspectiveCamera(15, 2, 0.1, 15000);

            this.isReady = true;
            this.cachedPlanets = []; // Cache list planet
            console.log('[CockpitScreen] ✅ Ready! Front camera active.');
        },

        tick: function () {
            if (!this.isReady || !this.frontCamera || !this.renderTarget) return;

            this.frameCount++;
            if (this.frameCount % 2 !== 0) return; // Render every 2 frames (60fps -> 30fps update) for smoothness

            // Cache planets once
            if (this.cachedPlanets.length === 0) {
                this.cachedPlanets = Array.from(document.querySelectorAll('.planet'));
            }

            // Get front camera rig reference (Anchor Object)
            if (!this.camRigEl) {
                this.camRigEl = document.querySelector('#frontCameraRig');
            }

            if (this.camRigEl && this.camRigEl.object3D) {
                var rigObj = this.camRigEl.object3D;

                var wPos = new THREE.Vector3();
                var wQuat = new THREE.Quaternion();

                rigObj.getWorldPosition(wPos);
                rigObj.getWorldQuaternion(wQuat);

                // SIMPLE: Kamera mengikuti posisi dan arah Rig (depan pesawat)
                this.frontCamera.position.copy(wPos);
                this.frontCamera.quaternion.copy(wQuat);
            }

            // --- RENDERING LOGIC (Harus jalan meskipun rig tidak ada, walau kamera diam) ---


            // Hide screen during render (avoid recursion)
            var wasVisible = this.videoMesh.visible;
            this.videoMesh.visible = false;
            this.frameMeshes.forEach(function (m) { m.visible = false; });

            // Render to texture
            try {
                var oldTarget = this.renderer.getRenderTarget();
                var oldXR = this.renderer.xr.enabled;

                this.renderer.xr.enabled = false;
                this.renderer.setRenderTarget(this.renderTarget);
                this.renderer.setClearColor(0x000005, 1);
                this.renderer.clear();
                this.renderer.render(this.threeScene, this.frontCamera);

                this.renderer.setRenderTarget(oldTarget);
                this.renderer.xr.enabled = oldXR;
            } catch (e) {
                console.error('[CockpitScreen] Render error:', e);
            }

            // Restore visibility
            this.videoMesh.visible = wasVisible;
            this.frameMeshes.forEach(function (m) { m.visible = true; });
        },

        remove: function () {
            if (this.renderTarget) this.renderTarget.dispose();
            if (this.videoMesh && this.videoMesh.geometry) this.videoMesh.geometry.dispose();
            if (this.videoMesh && this.videoMesh.material) this.videoMesh.material.dispose();
        }
    });

    console.log('[CockpitScreen] Component registered!');
})();
