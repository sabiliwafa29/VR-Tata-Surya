/* ============================================
   UI MANAGER - Modern UI Components & Interactions
   ============================================ */

(function () {
    'use strict';

    // ============================================
    // LOADING SCREEN
    // ============================================

    function createLoadingScreen() {
        const loadingHTML = `
      <div id="loadingScreen">
        <div class="stars-bg" id="starsContainer"></div>
        <div class="loading-content">
          <svg class="loading-logo" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="sunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#ffcc33"/>
                <stop offset="100%" style="stop-color:#ff6b6b"/>
              </linearGradient>
              <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" style="stop-color:#667eea"/>
                <stop offset="100%" style="stop-color:#764ba2"/>
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="15" fill="url(#sunGrad)"/>
            <circle cx="50" cy="50" r="25" fill="none" stroke="url(#orbitGrad)" stroke-width="1" opacity="0.5"/>
            <circle cx="50" cy="50" r="35" fill="none" stroke="url(#orbitGrad)" stroke-width="1" opacity="0.3"/>
            <circle cx="50" cy="50" r="45" fill="none" stroke="url(#orbitGrad)" stroke-width="1" opacity="0.2"/>
            <circle cx="75" cy="50" r="4" fill="#4da6ff"/>
            <circle cx="50" cy="85" r="3" fill="#ff6b6b"/>
            <circle cx="15" cy="50" r="5" fill="#ffa94d"/>
          </svg>
          <h1 class="loading-title">VR TATA SURYA</h1>
          <p class="loading-subtitle">Media Pembelajaran Interaktif</p>
          <div class="loading-progress-container">
            <div class="loading-progress-bar" id="loadingProgress"></div>
          </div>
          <p class="loading-status" id="loadingStatus">Memuat aset...</p>
        </div>
        <div class="loading-tips">
          <p id="loadingTip">💡 Tip: Gunakan tombol kamera untuk mengubah perspektif pandangan</p>
        </div>
      </div>
    `;

        document.body.insertAdjacentHTML('afterbegin', loadingHTML);
        createStarsBackground();
        startLoadingTips();
    }

    function createStarsBackground() {
        const container = document.getElementById('starsContainer');
        if (!container) return;

        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 2 + 's';
            star.style.opacity = Math.random() * 0.5 + 0.3;
            container.appendChild(star);
        }
    }

    const loadingTips = [
        '💡 Tip: Klik planet untuk terbang ke sana',
        '🎮 Tip: Gunakan panel kamera untuk mengatur sudut pandang',
        '🔭 Tip: Mode Bird-Eye memberikan pandangan panorama seluruh tata surya',
        '🚀 Tip: Mode Overview menampilkan tata surya dari atas',
        '📊 Tip: Geser slider untuk mengatur skala orbit dan ukuran planet',
        '🌍 Tip: Klik tombol info untuk mempelajari fakta tentang planet'
    ];

    let tipIndex = 0;
    function startLoadingTips() {
        const tipEl = document.getElementById('loadingTip');
        if (!tipEl) return;

        setInterval(() => {
            tipIndex = (tipIndex + 1) % loadingTips.length;
            tipEl.style.opacity = '0';
            setTimeout(() => {
                tipEl.textContent = loadingTips[tipIndex];
                tipEl.style.opacity = '1';
            }, 300);
        }, 4000);
    }

    function updateLoadingProgress(progress, status) {
        const progressBar = document.getElementById('loadingProgress');
        const statusEl = document.getElementById('loadingStatus');

        if (progressBar) progressBar.style.width = progress + '%';
        if (statusEl) statusEl.textContent = status;
    }

    function hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.remove();
            }, 800);
        }
    }

    // ============================================
    // TUTORIAL OVERLAY
    // ============================================

    function createTutorialOverlay() {
        const tutorialHTML = `
      <div id="tutorialOverlay">
        <div class="tutorial-card glass-panel">
          <div class="tutorial-header">
            <h2>🚀 Selamat Datang di VR Tata Surya</h2>
            <p>Jelajahi sistem tata surya kita dalam pengalaman immersive</p>
          </div>
          <div class="tutorial-controls">
            <div class="control-item">
              <span class="control-key">Klik Planet</span>
              <span class="control-desc">Terbang ke planet</span>
            </div>
            <div class="control-item">
              <span class="control-key">Switch</span>
              <span class="control-desc">Ganti kamera</span>
            </div>
            <div class="control-item">
              <span class="control-key">Overview</span>
              <span class="control-desc">Pandangan atas</span>
            </div>
            <div class="control-item">
              <span class="control-key">Bird-Eye</span>
              <span class="control-desc">Pandangan jauh</span>
            </div>
            <div class="control-item">
              <span class="control-key">↑↓←→</span>
              <span class="control-desc">Gerakkan kamera</span>
            </div>
            <div class="control-item">
              <span class="control-key">Slider</span>
              <span class="control-desc">Atur skala</span>
            </div>
          </div>
          <div class="tutorial-footer">
            <button class="btn-start" id="startExploring">Mulai Eksplorasi 🌌</button>
          </div>
        </div>
      </div>
    `;

        document.body.insertAdjacentHTML('beforeend', tutorialHTML);

        document.getElementById('startExploring').addEventListener('click', () => {
            hideTutorial();
            localStorage.setItem('vr-tata-surya-tutorial-shown', 'true');
        });
    }

    function showTutorial() {
        const tutorial = document.getElementById('tutorialOverlay');
        if (tutorial) tutorial.classList.add('visible');
    }

    function hideTutorial() {
        const tutorial = document.getElementById('tutorialOverlay');
        if (tutorial) tutorial.classList.remove('visible');
    }

    // ============================================
    // PLANET INFO OVERLAY
    // ============================================

    function createInfoOverlay() {
        const infoHTML = `
      <div id="infoOverlay" class="glass-panel">
        <button class="btn-close-info" id="closeInfo">×</button>
        <div id="infoContent"></div>
      </div>
    `;

        // Remove old info overlay if exists
        const oldOverlay = document.getElementById('infoOverlay');
        if (oldOverlay) oldOverlay.remove();

        document.body.insertAdjacentHTML('beforeend', infoHTML);

        document.getElementById('closeInfo').addEventListener('click', hideInfoOverlay);
    }

    function showPlanetInfo(planetId) {
        const data = window.getPlanetData ? window.getPlanetData(planetId) : null;
        if (!data) {
            console.warn('No data for planet:', planetId);
            return;
        }

        const content = document.getElementById('infoContent');
        if (!content) return;

        // Build stats HTML
        let statsHTML = '';
        if (data.stats) {
            for (const [label, value] of Object.entries(data.stats)) {
                statsHTML += `
          <div class="stat-item">
            <span class="label">${label}</span>
            <span class="value">${value}</span>
          </div>
        `;
            }
        }

        // Build facts HTML
        let factsHTML = '';
        if (data.facts && data.facts.length > 0) {
            factsHTML = `
        <div class="info-facts">
          <h4>✨ Fakta Menarik</h4>
          <ul>
            ${data.facts.map(f => `<li>${f}</li>`).join('')}
          </ul>
        </div>
      `;
        }

        // Build features/ciri khas HTML
        let featuresHTML = '';
        const features = window.PLANET_FEATURES ? window.PLANET_FEATURES[planetId] : null;
        if (features && features.length > 0) {
            let featuresButtons = features.map(f => {
                const hasImage = f.image ? 'has-image' : '';
                return `
                <button class="feature-inline-btn ${hasImage}" data-feature='${JSON.stringify(f).replace(/'/g, "\\'")}'>
                    <span class="f-icon">${f.icon}</span>
                    <span class="f-name">${f.name}</span>
                    ${f.image ? '<span class="f-img">📷</span>' : ''}
                </button>
            `;
            }).join('');

            featuresHTML = `
        <div class="info-features">
          <h4>🔍 Ciri Fisik</h4>
          <div class="features-buttons">
            ${featuresButtons}
          </div>
        </div>
      `;
        }

        // Create colored circle icon matching planet selection buttons
        const color = data.color || '#888888';
        const iconStyle = data.id === 'sun'
            ? `display:inline-block;width:32px;height:32px;border-radius:50%;background:radial-gradient(circle at 40% 40%, #fff5cc, ${color} 60%, #cc9900);box-shadow:0 0 15px ${color}, 0 0 25px ${color}80;`
            : `display:inline-block;width:28px;height:28px;border-radius:50%;background:radial-gradient(circle at 30% 30%, #ffffff40, ${color} 50%, #00000040);box-shadow:0 0 10px ${color}60;`;

        content.innerHTML = `
      <div class="info-header">
        <span class="info-icon" style="${iconStyle}"></span>
        <div class="info-title-group">
          <h3>${data.name}</h3>
          <span class="type">${data.type}</span>
        </div>
      </div>
      <p class="info-description">${data.description}</p>
      <div class="info-stats">${statsHTML}</div>
      ${featuresHTML}
      ${factsHTML}
    `;

        // Add click handlers for feature buttons
        const featureButtons = content.querySelectorAll('.feature-inline-btn');
        featureButtons.forEach(btn => {
            btn.addEventListener('click', function () {
                try {
                    const featureData = JSON.parse(this.getAttribute('data-feature'));
                    if (window.PlanetFeatures && window.PlanetFeatures.showDetail) {
                        window.PlanetFeatures.showDetail(featureData);
                    }
                } catch (e) {
                    console.error('Error showing feature:', e);
                }
            });
        });

        const overlay = document.getElementById('infoOverlay');
        if (overlay) overlay.classList.add('visible');

        // Hide separate features panel if exists
        if (window.PlanetFeatures && window.PlanetFeatures.hide) {
            window.PlanetFeatures.hide();
        }
    }

    function hideInfoOverlay() {
        const overlay = document.getElementById('infoOverlay');
        if (overlay) overlay.classList.remove('visible');
    }

    // ============================================
    // MODERNIZE EXISTING UI
    // ============================================

    function modernizeUI() {
        // Add glass-panel class to existing panels
        const ui = document.getElementById('ui');
        const cameraPanel = document.getElementById('cameraPanel');

        if (ui) {
            ui.classList.add('glass-panel');

            // Update panel title
            const title = ui.querySelector('strong');
            if (title) {
                title.className = 'panel-title';
                title.innerHTML = 'Pilih Planet';
            }
        }

        if (cameraPanel) {
            cameraPanel.classList.add('glass-panel');

            // Update camera title
            const header = cameraPanel.querySelector('.panel-header');
            if (header) {
                header.className = 'camera-title';
            }
        }


        // ============================================
        // PANEL TOGGLE FUNCTIONALITY
        // ============================================

        // Left Panel (UI) Toggle
        const toggleUiBtn = document.getElementById('toggleUiPanel');
        const uiPanel = document.getElementById('ui');
        const uiContent = document.getElementById('uiContent');
        const panelTitle = uiPanel ? uiPanel.querySelector('.panel-title') : null;

        if (toggleUiBtn && uiPanel) {
            console.log('✅ Initializing Left Panel Toggle');

            toggleUiBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isMinimized = uiPanel.classList.toggle('minimized');
                toggleUiBtn.textContent = isMinimized ? '+' : '−';
                toggleUiBtn.title = isMinimized ? 'Buka Panel' : 'Tutup Panel';
                console.log('Left Panel:', isMinimized ? 'Minimized' : 'Expanded');
            });

            // Allow clicking minimized panel to expand
            uiPanel.addEventListener('click', (e) => {
                // Jika panel sudah minimize DAN klik bukan di tombol toggle
                if (uiPanel.classList.contains('minimized') && e.target !== toggleUiBtn) {
                    uiPanel.classList.remove('minimized');
                    toggleUiBtn.textContent = '−';
                    toggleUiBtn.title = 'Tutup Panel';
                    console.log('Left Panel Expanded via container click');
                }
            });
        }

        // Camera Panel Toggle
        const toggleCamBtn = document.getElementById('toggleCameraPanel');
        const camPanel = document.getElementById('cameraPanel');
        const camContent = camPanel ? camPanel.querySelector('.camera-content') : null;

        if (toggleCamBtn && camPanel) {
            console.log('✅ Initializing Camera Panel Toggle');

            toggleCamBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isCollapsed = camPanel.classList.toggle('collapsed');
                toggleCamBtn.textContent = isCollapsed ? '+' : '−';
                toggleCamBtn.title = isCollapsed ? 'Buka Panel' : 'Tutup Panel';
                console.log('Camera Panel:', isCollapsed ? 'Collapsed' : 'Expanded');
            });

            // Allow clicking collapsed panel to expand
            camPanel.addEventListener('click', (e) => {
                if (camPanel.classList.contains('collapsed') && e.target === camPanel) {
                    camPanel.classList.remove('collapsed');
                    toggleCamBtn.textContent = '−';
                    console.log('Camera Panel Expanded via container click');
                }
            });
        }
    }

    // ============================================
    // ENHANCED PLANET BUTTONS
    // ============================================

    function createEnhancedPlanetButtons() {
        const container = document.getElementById('planetButtons');
        if (!container) return;

        // Wait for planet data to load
        if (!window.PLANET_DATA) {
            setTimeout(createEnhancedPlanetButtons, 100);
            return;
        }

        container.innerHTML = '';

        const planets = window.getAllPlanets ? window.getAllPlanets() : [];

        planets.forEach(planet => {
            const btn = document.createElement('button');
            btn.className = 'planet-btn';
            btn.dataset.planetId = planet.id;
            btn.innerHTML = `
        <span class="planet-icon">${planet.icon}</span>
        <span>${planet.name}</span>
      `;

            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                container.querySelectorAll('.planet-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Fly to planet - info will show when arrived (in ship-navigation.js)
                flyToPlanet(planet.id);
            });

            container.appendChild(btn);
        });

        // Also add Sun
        if (window.PLANET_DATA.sun) {
            const sunBtn = document.createElement('button');
            sunBtn.className = 'planet-btn';
            sunBtn.dataset.planetId = 'sun';
            sunBtn.innerHTML = `
        <span class="planet-icon">${window.PLANET_DATA.sun.icon}</span>
        <span>${window.PLANET_DATA.sun.name}</span>
      `;
            sunBtn.addEventListener('click', () => {
                showPlanetInfo('sun');
            });
            container.insertBefore(sunBtn, container.firstChild);
        }
    }

    function flyToPlanet(planetId) {
        // 1. Call Ship Navigation
        if (window.ShipNavigation && window.ShipNavigation.flyToPlanet) {
            window.ShipNavigation.flyToPlanet(planetId);
        } else {
            console.error('❌ ShipNavigation module not found!');
        }

        // 2. Check Camera - Switch to 3rd person if in Bird Eye mode
        // This ensures user sees the flight happening!
        if (window.CameraManager && window.CameraManager.switchCamera) {
            // Get current active camera if possible (e.g. from a global var or by checking active class)
            // For now, simpler approach: if we fly, better to see the ship!
            // Just force switch to third person IF we are in bird/overview mode.
            // But we don't expose camera state directly.

            // Let's just always switch to Third Person for cinematic flight feel
            // UNLESS we are already in First Person (which is fine)

            // Checking active button class to guess current state
            const birdBtn = document.getElementById('birdEyeBtn');
            if (birdBtn && birdBtn.classList.contains('active')) {
                console.log('🔭 Auto-switching camera from Bird Eye to Third Person');
                window.CameraManager.switchCamera('third');
            }
        }
    }

    // ============================================
    // MINI MAP (Optional Future Feature)
    // ============================================

    function createMiniMap() {
        // Placeholder for future mini-map implementation
        // const miniMapHTML = `<div id="miniMap" class="glass-panel">...</div>`;
    }

    // ============================================
    // KEYBOARD SHORTCUTS
    // ============================================

    function setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Escape to close overlays
            if (e.key === 'Escape') {
                hideInfoOverlay();
                hideTutorial();
            }

            // H for help/tutorial
            if (e.key === 'h' || e.key === 'H') {
                const tutorial = document.getElementById('tutorialOverlay');
                if (tutorial) {
                    if (tutorial.classList.contains('visible')) {
                        hideTutorial();
                    } else {
                        showTutorial();
                    }
                }
            }

            // Number keys 1-8 for planets
            const num = parseInt(e.key);
            if (num >= 1 && num <= 8) {
                const planets = ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune'];
                // Fly to planet - info will show when arrived (in ship-navigation.js)
                flyToPlanet(planets[num - 1]);
            }
        });
    }

    // ============================================
    // ASSET LOADING TRACKER
    // ============================================

    function trackAssetLoading() {
        const scene = document.querySelector('a-scene');
        if (!scene) {
            setTimeout(trackAssetLoading, 100);
            return;
        }

        const assets = ['sunModel', 'mercuryModel', 'venusModel', 'earthModel',
            'marsModel', 'jupiterModel', 'saturnModel', 'uranusModel',
            'neptuneModel', 'shipModel'];

        let loadedCount = 0;
        const totalAssets = assets.length;

        const assetNames = {
            'sunModel': 'Matahari',
            'mercuryModel': 'Merkurius',
            'venusModel': 'Venus',
            'earthModel': 'Bumi',
            'marsModel': 'Mars',
            'jupiterModel': 'Jupiter',
            'saturnModel': 'Saturnus',
            'uranusModel': 'Uranus',
            'neptuneModel': 'Neptunus',
            'shipModel': 'Pesawat'
        };

        assets.forEach(assetId => {
            const asset = document.getElementById(assetId);
            if (asset) {
                asset.addEventListener('loaded', () => {
                    loadedCount++;
                    const progress = Math.round((loadedCount / totalAssets) * 100);
                    const name = assetNames[assetId] || assetId;
                    updateLoadingProgress(progress, `Memuat ${name}...`);

                    if (loadedCount === totalAssets) {
                        updateLoadingProgress(100, 'Siap!');
                        setTimeout(() => {
                            hideLoadingScreen();

                            // Show tutorial if first time
                            if (!localStorage.getItem('vr-tata-surya-tutorial-shown')) {
                                setTimeout(showTutorial, 500);
                            }
                        }, 500);
                    }
                });
            }
        });

        // Fallback: hide loading after 15 seconds max
        setTimeout(() => {
            hideLoadingScreen();
        }, 15000);
    }

    // ============================================
    // INITIALIZE UI MANAGER
    // ============================================

    function init() {
        console.log('🎨 Initializing UI Manager...');

        // Create UI components
        createLoadingScreen();
        createTutorialOverlay();
        createInfoOverlay();

        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', onDOMReady);
        } else {
            onDOMReady();
        }
    }

    // ============================================
    // SCROLL PROTECTION
    // ============================================

    function setupScrollProtection() {
        // Prevent scroll wheel from zooming scene when over UI panels
        const panels = document.querySelectorAll('#ui, #cameraPanel, #infoOverlay, .glass-panel, .scrollable, #tutorialOverlay');

        panels.forEach(panel => {
            if (!panel) return;

            // Use passive: false to allow preventDefault if needed (though stopPropagation is key here)
            panel.addEventListener('wheel', (e) => {
                // Hentikan event agar tidak tembus ke A-Frame/Three.js controls
                e.stopPropagation();

                // Note: Kita TIDAK panggil preventDefault() agar content di dalam panel 
                // (seperti list planet) TETAP BISA DI-SCROLL secara native.
            }, { passive: false });

            // Also block double click to prevent accidental teleports if applicable
            panel.addEventListener('dblclick', (e) => e.stopPropagation());
        });

        // Monitor future dynamic panels (like created InfoOverlay)
        const observer = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node.nodeType === 1 && (node.id === 'infoOverlay' || node.classList.contains('glass-panel'))) {
                        node.addEventListener('wheel', (e) => e.stopPropagation(), { passive: false });
                        node.addEventListener('dblclick', (e) => e.stopPropagation());
                    }
                });
            });
        });
        observer.observe(document.body, { childList: true });

        console.log('🛡️ UI Scroll Protection Active');
    }

    function onDOMReady() {
        modernizeUI();
        setupKeyboardShortcuts();
        setupScrollProtection();
        trackAssetLoading();

        // Create enhanced planet buttons after planet data loads
        setTimeout(createEnhancedPlanetButtons, 500);

        console.log('✅ UI Manager initialized');
    }

    // Export functions
    window.UIManager = {
        showPlanetInfo,
        hideInfoOverlay,
        showTutorial,
        hideTutorial,
        updateLoadingProgress,
        hideLoadingScreen
    };

    // Initialize
    init();

})();
