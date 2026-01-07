/* ============================================
   PLANET FEATURES - Ciri Khas Planet dengan Gambar
   Menampilkan button info ciri khas saat eksplorasi
   ============================================ */

(function () {
    'use strict';

    // Data ciri khas untuk setiap planet dengan gambar
    window.PLANET_FEATURES = {
        mercury: [
            {
                name: 'Caloris Basin',
                desc: 'Kawah tumbukan terbesar di Merkurius dengan diameter 1.550 km, hasil tabrakan asteroid raksasa sekitar 3,9 miliar tahun lalu. Kawah ini sangat besar hingga bisa dilihat dari orbit.',
                icon: '🕳️',
                image: null // Tidak ada gambar
            },
            {
                name: 'Permukaan Kawah',
                desc: 'Permukaan Merkurius penuh kawah seperti Bulan karena tidak memiliki atmosfer untuk melindungi dari asteroid. Planet ini menyimpan catatan tabrakan sejak awal pembentukan Tata Surya.',
                icon: '⭕',
                image: null
            }
        ],
        venus: [
            {
                name: 'Atmosfer Tebal',
                desc: 'Atmosfer Venus 96% CO₂ dengan awan asam sulfat. Tekanan atmosfer 90x lebih besar dari Bumi! Efek rumah kaca ekstrem membuat suhu permukaan mencapai 465°C - lebih panas dari Merkurius yang lebih dekat ke Matahari.',
                icon: '☁️',
                image: 'assets/features/venus_atmosphere.png'
            },
            {
                name: 'Rotasi Terbalik',
                desc: 'Venus berotasi berlawanan arah dengan planet lain (retrograde), sehingga Matahari terbit di barat dan tenggelam di timur. Satu hari di Venus lebih lama dari satu tahunnya!',
                icon: '🔄',
                image: null
            }
        ],
        earth: [
            {
                name: 'Samudra',
                desc: 'Samudra menutupi 71% permukaan Bumi dan mengandung 97% air di planet ini. Samudra mengatur iklim, menyerap CO₂, dan merupakan rumah bagi jutaan spesies makhluk hidup.',
                icon: '🌊',
                image: 'assets/features/earth_ocean.png'
            },
            {
                name: 'Atmosfer',
                desc: 'Lapisan ozon di atmosfer melindungi kehidupan dari radiasi UV berbahaya. Atmosfer Bumi unik karena mengandung 21% oksigen yang memungkinkan kehidupan kompleks.',
                icon: '🛡️',
                image: null
            },
            {
                name: 'Bulan',
                desc: 'Satelit alami Bumi yang mempengaruhi pasang surut laut dan menstabilkan sumbu rotasi Bumi. Bulan terbentuk dari tabrakan besar antara Bumi dan objek seukuran Mars.',
                icon: '🌙',
                image: null
            }
        ],
        mars: [
            {
                name: 'Olympus Mons',
                desc: 'Gunung berapi tertinggi di Tata Surya dengan ketinggian 22 km (hampir 3x Everest!) dan diameter 600 km. Gunung ini begitu besar hingga puncaknya berada di atas sebagian besar atmosfer Mars.',
                icon: '🌋',
                image: 'assets/features/mars_olympus_mons.png'
            },
            {
                name: 'Valles Marineris',
                desc: 'Sistem lembah sepanjang 4.000 km, lebar 200 km, dan kedalaman 7 km. Ini adalah ngarai terbesar di Tata Surya - 10x lebih panjang dan 5x lebih dalam dari Grand Canyon!',
                icon: '🏜️',
                image: 'assets/features/mars_valles_marineris.png'
            },
            {
                name: 'Es Kutub',
                desc: 'Kedua kutub Mars memiliki tudung es raksasa yang terdiri dari air beku dan CO₂ beku (es kering). Di musim dingin, hingga 30% atmosfer Mars membeku menjadi es di kutub!',
                icon: '❄️',
                image: null
            }
        ],
        jupiter: [
            {
                name: 'Great Red Spot',
                desc: 'Badai raksasa yang telah berlangsung lebih dari 300 tahun! Ukurannya 2x diameter Bumi dengan kecepatan angin 640 km/jam. Ini adalah badai terbesar yang pernah diamati di Tata Surya.',
                icon: '🌀',
                image: 'assets/features/jupiter_great_red_spot.png'
            },
            {
                name: 'Pita Atmosfer',
                desc: 'Pita-pita warna-warni adalah awan dengan komposisi dan suhu berbeda yang bergerak berlawanan arah. Warna coklat, oranye, dan putih berasal dari senyawa kimia berbeda di atmosfer.',
                icon: '🎨',
                image: null
            },
            {
                name: 'Bulan Galilean',
                desc: 'Jupiter memiliki 95+ bulan, termasuk 4 bulan Galilean: Io (vulkanik), Europa (samudra bawah es), Ganymede (bulan terbesar), dan Callisto (penuh kawah).',
                icon: '💫',
                image: null
            }
        ],
        saturn: [
            {
                name: 'Cincin Ikonik',
                desc: 'Cincin Saturnus terdiri dari miliaran partikel es dan batuan, membentang 282.000 km dari planet - cukup untuk menaruh 20 Bumi berjejer! Namun tebalnya hanya 10 meter hingga 1 km.',
                icon: '💍',
                image: 'assets/features/saturn_rings.png'
            },
            {
                name: 'Titan',
                desc: 'Bulan terbesar Saturnus dengan atmosfer tebal seperti Bumi purba. Titan memiliki danau dan sungai metana cair di permukaannya - satu-satunya tempat selain Bumi dengan cairan permukaan stabil!',
                icon: '🟠',
                image: null
            },
            {
                name: 'Enceladus',
                desc: 'Bulan putih bersih yang menyemburkan geyser air dari samudra bawah permukaannya. Para ilmuwan percaya ini adalah salah satu tempat paling mungkin untuk menemukan kehidupan alien!',
                icon: '💧',
                image: null
            }
        ],
        uranus: [
            {
                name: 'Kemiringan Ekstrem',
                desc: 'Sumbu rotasi Uranus miring 98° - hampir tidur miring! Ini membuat Uranus tampak "berguling" mengelilingi Matahari. Diduga akibat tabrakan dengan objek seukuran Bumi di masa lalu.',
                icon: '↪️',
                image: 'assets/features/uranus_tilt.png'
            },
            {
                name: 'Warna Biru-Hijau',
                desc: 'Warna cyan khas berasal dari metana di atmosfer yang menyerap cahaya merah dan memantulkan biru-hijau. Interior Uranus terdiri dari es air, amonia, dan metana ("es raksasa").',
                icon: '🔵',
                image: null
            },
            {
                name: 'Planet Terdingin',
                desc: 'Suhu minimum -224°C - lebih dingin dari Neptunus meski lebih dekat ke Matahari! Ini karena Uranus memiliki sumber panas internal yang sangat lemah.',
                icon: '🥶',
                image: null
            }
        ],
        neptune: [
            {
                name: 'Angin Tercepat',
                desc: 'Neptunus memiliki angin tercepat di Tata Surya, mencapai 2.100 km/jam! Ironisnya, planet terjauh dari Matahari ini memiliki cuaca paling aktif dan dinamis.',
                icon: '💨',
                image: 'assets/features/neptune_winds.png'
            },
            {
                name: 'Great Dark Spot',
                desc: 'Badai raksasa seukuran Bumi yang ditemukan oleh Voyager 2 pada 1989. Berbeda dengan Great Red Spot Jupiter yang permanen, badai Neptunus datang dan pergi setiap beberapa tahun.',
                icon: '🌑',
                image: null
            },
            {
                name: 'Triton',
                desc: 'Bulan terbesar Neptunus yang mengorbit terbalik (retrograde) - kemungkinan objek Kuiper yang tertangkap gravitasi Neptunus. Triton memiliki geyser nitrogen dan akan ditelan Neptunus dalam 3,6 miliar tahun!',
                icon: '🪐',
                image: null
            }
        ]
    };

    // Container untuk tombol fitur
    var featuresContainer = null;
    var currentPlanet = null;

    // Buat container UI untuk tombol fitur
    function createFeaturesUI() {
        featuresContainer = document.createElement('div');
        featuresContainer.id = 'planetFeaturesPanel';
        featuresContainer.className = 'glass-panel';
        featuresContainer.innerHTML = `
            <div class="features-header">
                <h3>🔍 Ciri Khas Planet</h3>
                <button id="closeFeaturesBtn" class="btn-close-features">×</button>
            </div>
            <div id="featuresContent"></div>
        `;
        featuresContainer.style.cssText = `
            position: fixed;
            right: 16px;
            bottom: 100px;
            width: 340px;
            max-height: 400px;
            overflow-y: auto;
            z-index: 9997;
            display: none;
            padding: 16px;
            background: rgba(10, 15, 35, 0.95);
            backdrop-filter: blur(16px);
            border: 1px solid rgba(100, 150, 255, 0.25);
            border-radius: 16px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
        `;

        document.body.appendChild(featuresContainer);

        // Close button handler
        document.getElementById('closeFeaturesBtn').addEventListener('click', function () {
            hideFeaturesPanel();
        });

        // Add styles
        addFeaturesStyles();
    }

    function addFeaturesStyles() {
        var style = document.createElement('style');
        style.textContent = `
            .features-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 12px;
                padding-bottom: 10px;
                border-bottom: 1px solid rgba(100, 150, 255, 0.2);
            }
            .features-header h3 {
                margin: 0;
                font-size: 0.95rem;
                color: #fff;
                font-family: 'Orbitron', sans-serif;
            }
            .btn-close-features {
                width: 28px;
                height: 28px;
                background: rgba(255, 100, 100, 0.2);
                border: 1px solid rgba(255, 100, 100, 0.3);
                border-radius: 50%;
                color: rgba(255, 150, 150, 0.9);
                cursor: pointer;
                font-size: 1.1rem;
                display: flex;
                align-items: center;
                justify-content: center;
                transition: all 0.2s ease;
            }
            .btn-close-features:hover {
                background: rgba(255, 80, 80, 0.4);
                transform: scale(1.1);
            }
            .feature-btn {
                display: flex;
                align-items: center;
                gap: 12px;
                width: 100%;
                padding: 14px;
                margin-bottom: 10px;
                background: linear-gradient(135deg, rgba(100, 150, 255, 0.1) 0%, rgba(80, 100, 200, 0.05) 100%);
                border: 1px solid rgba(100, 150, 255, 0.2);
                border-radius: 12px;
                color: #fff;
                cursor: pointer;
                text-align: left;
                transition: all 0.25s ease;
            }
            .feature-btn:hover {
                background: linear-gradient(135deg, rgba(100, 150, 255, 0.25) 0%, rgba(80, 100, 200, 0.15) 100%);
                transform: translateX(8px);
                border-color: rgba(100, 150, 255, 0.5);
                box-shadow: 0 5px 20px rgba(100, 150, 255, 0.2);
            }
            .feature-btn .icon {
                font-size: 1.8rem;
                flex-shrink: 0;
            }
            .feature-btn .text {
                flex: 1;
            }
            .feature-btn .name {
                font-weight: 600;
                font-size: 0.95rem;
                display: block;
                margin-bottom: 2px;
            }
            .feature-btn .hint {
                font-size: 0.7rem;
                color: rgba(150, 200, 255, 0.6);
            }
            .feature-btn.has-image .hint::after {
                content: ' 📷';
            }
            
            /* Detail Overlay dengan Gambar */
            .feature-detail-overlay {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 99999;
                padding: 20px;
            }
            .feature-detail-card {
                background: linear-gradient(180deg, rgba(20, 30, 60, 0.98) 0%, rgba(10, 15, 35, 0.98) 100%);
                backdrop-filter: blur(20px);
                border: 1px solid rgba(100, 150, 255, 0.3);
                border-radius: 20px;
                padding: 0;
                max-width: 500px;
                width: 100%;
                overflow: hidden;
                animation: scaleIn 0.35s ease;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.7), 0 0 40px rgba(100, 150, 255, 0.1);
            }
            .feature-detail-image {
                width: 100%;
                height: 250px;
                object-fit: cover;
                border-bottom: 1px solid rgba(100, 150, 255, 0.2);
            }
            .feature-detail-content {
                padding: 24px;
                text-align: center;
            }
            .feature-detail-content .icon {
                font-size: 3rem;
                margin-bottom: 12px;
            }
            .feature-detail-content h2 {
                font-family: 'Orbitron', sans-serif;
                font-size: 1.4rem;
                margin-bottom: 16px;
                background: linear-gradient(135deg, #fff, #a8d8ff);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
            }
            .feature-detail-content p {
                font-size: 1rem;
                line-height: 1.8;
                color: rgba(255, 255, 255, 0.9);
                margin-bottom: 24px;
                text-align: left;
            }
            .feature-detail-content button {
                padding: 14px 40px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                border: none;
                border-radius: 10px;
                color: white;
                font-weight: 600;
                font-size: 1rem;
                cursor: pointer;
                transition: all 0.25s ease;
            }
            .feature-detail-content button:hover {
                transform: scale(1.05);
                box-shadow: 0 5px 25px rgba(102, 126, 234, 0.4);
            }
            @keyframes scaleIn {
                from { transform: scale(0.9); opacity: 0; }
                to { transform: scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    // Tampilkan panel fitur untuk planet tertentu
    function showFeaturesPanel(planetId) {
        if (!featuresContainer) createFeaturesUI();

        var features = window.PLANET_FEATURES[planetId];
        if (!features || features.length === 0) {
            console.log('No features for planet:', planetId);
            return;
        }

        currentPlanet = planetId;
        var content = document.getElementById('featuresContent');
        content.innerHTML = '';

        features.forEach(function (f) {
            var btn = document.createElement('button');
            btn.className = 'feature-btn' + (f.image ? ' has-image' : '');
            btn.innerHTML = `
                <span class="icon">${f.icon}</span>
                <span class="text">
                    <span class="name">${f.name}</span>
                    <span class="hint">Klik untuk detail</span>
                </span>
            `;
            btn.addEventListener('click', function () {
                showFeatureDetail(f);
            });
            content.appendChild(btn);
        });

        featuresContainer.style.display = 'block';
    }

    function hideFeaturesPanel() {
        if (featuresContainer) {
            featuresContainer.style.display = 'none';
        }
    }

    // Tampilkan detail ciri khas dengan gambar
    function showFeatureDetail(feature) {
        var overlay = document.createElement('div');
        overlay.className = 'feature-detail-overlay';

        var imageHtml = '';
        if (feature.image) {
            imageHtml = '<img class="feature-detail-image" src="' + feature.image + '" alt="' + feature.name + '" onerror="this.style.display=\'none\'">';
        }

        overlay.innerHTML = `
            <div class="feature-detail-card">
                ${imageHtml}
                <div class="feature-detail-content">
                    <div class="icon">${feature.icon}</div>
                    <h2>${feature.name}</h2>
                    <p>${feature.desc}</p>
                    <button id="closeFeatureDetail">✓ Mengerti</button>
                </div>
            </div>
        `;

        document.body.appendChild(overlay);

        // Close handlers
        document.getElementById('closeFeatureDetail').addEventListener('click', function () {
            overlay.remove();
        });
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) overlay.remove();
        });

        // Keyboard close
        var keyHandler = function (e) {
            if (e.key === 'Escape' || e.key === 'Enter') {
                overlay.remove();
                document.removeEventListener('keydown', keyHandler);
            }
        };
        document.addEventListener('keydown', keyHandler);
    }

    // Export functions
    window.PlanetFeatures = {
        show: showFeaturesPanel,
        hide: hideFeaturesPanel,
        showDetail: showFeatureDetail
    };

    // Auto-init
    document.addEventListener('DOMContentLoaded', function () {
        setTimeout(createFeaturesUI, 1000);
    });

    console.log('✅ Planet Features module ready (with images)');

})();
