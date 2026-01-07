/* ============================================
   CAMERA MANAGER - Enhanced Camera Controls
   ============================================ */

(function () {
    'use strict';

    // ============================================
    // CAMERA STATE
    // ============================================

    const cameraState = {
        current: 'first',
        views: ['first', 'third', 'bird'],  // Removed 'overview' - now displayed on cockpit screen
        animating: false
    };

    // ============================================
    // CAMERA VIEW SWITCHING
    // ============================================

    // INTERNAL: Set Active Camera Logic
    function setActiveCamera(viewType) {
        // Daftar ID Kamera
        const cams = {
            first: 'firstCam',
            third: 'thirdCam',
            bird: 'birdEyeCam' // Pastikan ID ini ada di HTML
        };

        const targetId = cams[viewType];
        if (!targetId) return;

        // Loop semua kamera dan set active true/false
        Object.values(cams).forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                // Set property 'active' pada komponen camera
                if (id === targetId) {
                    el.setAttribute('camera', 'active', true);
                    // Juga pastikan visible jika ada logic visibility
                } else {
                    el.setAttribute('camera', 'active', false);
                }
            }
        });

        // Khusus Bird Eye: Tampilkan rig-nya jika perlu (kadang disembunyikan)
        const birdRig = document.getElementById('birdEyeRig');
        if (birdRig) {
            birdRig.setAttribute('visible', viewType === 'bird');
        }
    }

    const screenAdjustments = {
        // First Person: Matches the "Golden Config" from index.html
        first: { position: '0.008 1.035 -0.52', rotation: '-36.5 0 0', scale: '1 1 1' },

        // Third Person: Wider adjustment (Scale X increased to 2.15)
        third: { position: '0.008 1.28 -0.60', rotation: '-30 0 0', scale: '2.15 1.8 1.8' },

        // Bird Eye: Same as Third Person
        bird: { position: '0.008 1.28 -0.60', rotation: '-30 0 0', scale: '2.15 1.8 1.8' }
    };

    function updateCockpitScreen(viewType) {
        const screen = document.getElementById('cockpitScreen');
        if (!screen) return;

        // Force visible
        screen.setAttribute('visible', true);

        // Apply specific adjustments for the current view
        const settings = screenAdjustments[viewType];
        if (settings) {
            screen.setAttribute('position', settings.position);
            screen.setAttribute('rotation', settings.rotation);
            screen.setAttribute('scale', settings.scale);
            console.log(`[CameraManager] Cockpit Screen adapted for ${viewType}:`, settings);
        }
    }

    function switchCamera(viewType) {
        if (cameraState.animating) return;

        // Validate view type
        if (!cameraState.views.includes(viewType)) {
            console.warn('Invalid camera view:', viewType);
            return;
        }

        cameraState.current = viewType;

        // Panggil fungsi internal yang baru kita buat
        setActiveCamera(viewType);

        // Update posisi layar kokpit agar responsif
        updateCockpitScreen(viewType);

        // Update button states
        updateCameraButtonStates(viewType);

        // Show notification
        showCameraNotification(viewType);

        console.log('Camera switched to:', viewType);
    }

    function updateCameraButtonStates(activeView) {
        const buttons = document.querySelectorAll('.camera-views .btn-cam');
        buttons.forEach(btn => {
            const btnView = btn.dataset.view;
            if (btnView === activeView) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    function showCameraNotification(viewType) {
        const names = {
            first: '🎯 Kamera First Person (Kokpit)',
            third: '🚀 Kamera Third Person',
            bird: '🌌 Kamera Bird-Eye (Panorama)'
        };

        const notification = document.createElement('div');
        notification.className = 'camera-notification';
        notification.textContent = names[viewType] || 'Kamera';
        notification.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(15, 15, 35, 0.9);
      backdrop-filter: blur(10px);
      color: white;
      padding: 16px 32px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 1rem;
      font-weight: 600;
      z-index: 99999;
      animation: cameraNotifFade 1.5s ease forwards;
    `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.remove();
        }, 1500);
    }

    // Add animation style
    const style = document.createElement('style');
    style.textContent = `
    @keyframes cameraNotifFade {
      0% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
      15% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      85% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
    }
  `;
    document.head.appendChild(style);

    // ============================================
    // CAMERA CYCLING
    // ============================================

    let currentCameraIndex = 0;

    function cycleCamera() {
        currentCameraIndex = (currentCameraIndex + 1) % cameraState.views.length;
        switchCamera(cameraState.views[currentCameraIndex]);
    }

    // ============================================
    // CAMERA SMOOTH MOVEMENT
    // ============================================

    const moveStep = 0.5; // Movement amount per button press

    function moveCamera(direction) {
        const moveMap = {
            up: [0, moveStep, 0],
            down: [0, -moveStep, 0],
            left: [-moveStep, 0, 0],
            right: [moveStep, 0, 0],
            forward: [0, 0, -moveStep],
            back: [0, 0, moveStep]
        };

        const delta = moveMap[direction];
        if (!delta) return;

        // LOGIC BARU: Gerakkan objek yang sesuai dengan mode kamera
        if (cameraState.current === 'first' || cameraState.current === 'third') {
            // Mode Pilot: Gerakkan PESAWAT (#shipRoot)
            // Ini memastikan Collision System bekerja (karena collider ada di shipRoot)
            const ship = document.querySelector('#shipRoot');
            if (ship) {
                // Geser pesawat di Local Space (maju/mundur sesuai arah pesawat)
                ship.object3D.translateX(delta[0]);
                ship.object3D.translateY(delta[1]);
                ship.object3D.translateZ(delta[2]);
            }
        } else if (cameraState.current === 'bird') {
            // Mode Bird Eye: Panning Map (Geser Rig Kamera)
            const rig = document.querySelector('#birdEyeRig');
            if (rig) {
                // Geser rig di World Space
                rig.object3D.position.x += delta[0] * 5; // Lebih cepat di map
                rig.object3D.position.z += delta[2] * 5;
                // Y (Zoom) dihandle mouse wheel
            }
        }

        // Hapus dependensi ke external helper yang mungkin hilang
        // if (typeof window.adjustCamera === 'function') { ... }

        // Visual feedback for button
        const btnId = `cam${direction.charAt(0).toUpperCase() + direction.slice(1)}`;
        const btn = document.getElementById(btnId);
        if (btn) {
            btn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                btn.style.transform = '';
            }, 100);
        }
    }

    // ============================================
    // SETUP EVENT LISTENERS
    // ============================================

    function setupCameraControls() {
        // Camera view buttons
        const toggleCam = document.getElementById('toggleCam');
        const thirdCamBtn = document.getElementById('thirdCamBtn');
        // overviewBtn removed - front view now displayed on cockpit screen
        const birdEyeBtn = document.getElementById('birdEyeBtn');
        const resetBtn = document.getElementById('camReset');

        if (toggleCam) {
            toggleCam.addEventListener('click', () => switchCamera('first'));
        }

        if (thirdCamBtn) {
            thirdCamBtn.addEventListener('click', () => switchCamera('third'));
        }

        if (birdEyeBtn) {
            birdEyeBtn.addEventListener('click', () => {
                switchCamera('bird');
                // Auto-position bird-eye camera
                if (typeof window.positionBirdEyeCamera === 'function') {
                    try { window.positionBirdEyeCamera(); } catch (e) { }
                }
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', resetCameraPosition);
        }

        // Camera movement buttons
        const moveButtons = {
            camUp: 'up',
            camDown: 'down',
            camLeft: 'left',
            camRight: 'right',
            camForward: 'forward',
            camBack: 'back'
        };

        Object.entries(moveButtons).forEach(([btnId, direction]) => {
            const btn = document.getElementById(btnId);
            if (btn) {
                // Click event
                btn.addEventListener('click', () => moveCamera(direction));

                // Hold for continuous movement
                let holdInterval = null;
                btn.addEventListener('mousedown', () => {
                    moveCamera(direction);
                    holdInterval = setInterval(() => moveCamera(direction), 100);
                });
                btn.addEventListener('mouseup', () => clearInterval(holdInterval));
                btn.addEventListener('mouseleave', () => clearInterval(holdInterval));

                // Touch support
                btn.addEventListener('touchstart', (e) => {
                    e.preventDefault();
                    moveCamera(direction);
                    holdInterval = setInterval(() => moveCamera(direction), 100);
                });
                btn.addEventListener('touchend', () => clearInterval(holdInterval));
            }
        });

        // Toggle camera panel visibility
        const togglePanelBtn = document.getElementById('toggleCameraPanel');
        const cameraPanel = document.getElementById('cameraPanel');
        const cameraContent = cameraPanel ? cameraPanel.querySelector('.camera-content') : null;

        if (togglePanelBtn && cameraPanel) {
            togglePanelBtn.addEventListener('click', () => {
                cameraPanel.classList.toggle('collapsed');
                if (cameraPanel.classList.contains('collapsed')) {
                    togglePanelBtn.textContent = '+';
                    if (cameraContent) cameraContent.style.display = 'none';
                } else {
                    togglePanelBtn.textContent = '−';
                    if (cameraContent) cameraContent.style.display = 'block';
                }
            });

            // Also allow clicking collapsed panel to expand
            cameraPanel.addEventListener('click', (e) => {
                if (cameraPanel.classList.contains('collapsed') && e.target === cameraPanel) {
                    cameraPanel.classList.remove('collapsed');
                    togglePanelBtn.textContent = '−';
                    if (cameraContent) cameraContent.style.display = 'block';
                }
            });
        }



        console.log('✅ Camera controls initialized');

        setupMouseZoom();
    }

    // ============================================
    // MOUSE ZOOM CONTROL (Bird's Eye)
    // ============================================

    function setupMouseZoom() {
        window.addEventListener('wheel', (e) => {
            const rigBird = document.querySelector('#birdEyeRig');
            const rigThird = document.querySelector('#thirdCamRig');

            // Prevent page scrolling if inside valid zoom mode
            if (cameraState.current === 'bird' || cameraState.current === 'third') {
                e.preventDefault();
            }

            // ============================
            // BIRD EYE ZOOM (Height/Y)
            // ============================
            if (cameraState.current === 'bird' && rigBird) {
                const zoomSpeed = 2.0;
                const delta = Math.sign(e.deltaY) * zoomSpeed;
                const currentPos = rigBird.getAttribute('position');
                let newY = currentPos.y + delta;
                newY = Math.max(20, Math.min(newY, 1000));
                rigBird.setAttribute('position', `${currentPos.x} ${newY} ${currentPos.z}`);
            }

            // ============================
            // THIRD PERSON ZOOM (Distance/Z)
            // ============================
            if (cameraState.current === 'third' && rigThird) {
                const zoomSpeed = 0.5;
                const delta = Math.sign(e.deltaY) * zoomSpeed;

                // Get current relative Z position
                // rigThird is child of shipRoot, so Z is local distance from ship center
                const currentPos = rigThird.getAttribute('position');

                // Default Z is 3. We allow 2 (Close) to 20 (Far)
                let newZ = currentPos.z + delta;
                newZ = Math.max(2, Math.min(newZ, 20)); // Clamp distance

                // Height adjustment (optional): 
                // As we zoom out, maybe lift camera slightly?
                // For now, keep Y fixed at currentPos.y (2)

                rigThird.setAttribute('position', `${currentPos.x} ${currentPos.y} ${newZ}`);

                // console.log(`Third Person Zoom: ${newZ.toFixed(2)}`);
            }

        }, { passive: false });

        console.log('✅ Mouse wheel zoom enabled for Bird-Eye (Y) and Third-Person (Z) views');
    }

    function resetCameraPosition() {
        console.log('🔄 Resetting all cameras to defaults...');

        // Reset to first person view
        switchCamera('first');
        currentCameraIndex = 0;

        // Reset all camera rigs positions & rotations to defaults
        const rigs = {
            '#firstCamRig': '0 -0.4 0.05',
            '#thirdCamRig': '0 2 3',
            '#overviewCamRig': '0 40 0',
            '#birdEyeRig': '0 80 80'
        };

        Object.entries(rigs).forEach(([selector, defaultPos]) => {
            const rig = document.querySelector(selector);
            if (rig) {
                rig.setAttribute('position', defaultPos);
                rig.setAttribute('rotation', '0 0 0');

                // CRITICAL: Also reset the CAMERA element inside the rig
                // The mouse rotation (look-controls) is stored on the camera itself
                const cam = rig.querySelector('a-camera') || rig.querySelector('[camera]');
                if (cam) {
                    cam.setAttribute('rotation', '0 0 0');
                    // Reset look-controls internal state if possible
                    if (cam.components && cam.components['look-controls']) {
                        cam.components['look-controls'].yawObject.rotation.set(0, 0, 0);
                        cam.components['look-controls'].pitchObject.rotation.set(0, 0, 0);
                    }
                }
            }
        });

        // Reset Front Camera setup if needed
        if (typeof window.setupFrontCamera === 'function') {
            window.setupFrontCamera();
        }

        // Note: Cockpit Screen position is static in HTML, reset button should NOT move it.
        // Screen position is now fixed to: 0.008 1.055 -0.495

        showCameraNotification('first');
    }

    // ============================================
    // KEYBOARD CAMERA CONTROLS
    // ============================================

    function setupKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            // Only process if not typing in an input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

            switch (e.key.toLowerCase()) {
                // Camera switching
                case 'c':
                    cycleCamera();
                    break;
                // Removed overview shortcut (` and ~) - front view is now on cockpit screen

                // Camera movement (when not blocked)
                case 'i':
                    moveCamera('forward');
                    break;
                case 'k':
                    moveCamera('back');
                    break;
                case 'j':
                    moveCamera('left');
                    break;
                case 'l':
                    moveCamera('right');
                    break;
                case 'u':
                    moveCamera('up');
                    break;
                case 'o':
                    moveCamera('down');
                    break;

                // Reset
                case 'r':
                    if (e.ctrlKey || e.metaKey) return; // Don't override browser refresh
                    resetCameraPosition();
                    break;
            }
        });
    }

    // ============================================
    // INITIALIZE
    // ============================================

    function init() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                setupCameraControls();
                setupKeyboardControls();
            });
        } else {
            setupCameraControls();
            setupKeyboardControls();
        }
    }

    // Export functions
    window.CameraManager = {
        switchCamera,
        cycleCamera,
        moveCamera,
        resetCameraPosition
    };

    // Global helper for init-ui.js compatibility
    window.setActiveCamera = setActiveCamera;

    init();

})();
