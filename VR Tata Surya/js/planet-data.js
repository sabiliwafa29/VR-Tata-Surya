/* ============================================
   PLANET DATA - Comprehensive Educational Info
   Disesuaikan dengan asset model GLB yang tersedia
   ============================================ */

window.PLANET_DATA = {
    sun: {
        id: 'sun',
        name: 'Matahari',
        nameEn: 'Sun',
        type: 'Bintang',
        icon: '☀️',
        color: '#ffcc33',
        modelFile: 'matahari.glb',  // Asset: assets/matahari.glb
        description: 'Matahari adalah bintang di pusat Tata Surya kita. Model 3D menampilkan permukaan Matahari dengan tekstur realistis.',
        shortDesc: 'Bintang pusat Tata Surya',
        stats: {
            'Diameter': '1.392.684 km',
            'Massa': '1,989 × 10³⁰ kg',
            'Suhu Permukaan': '5.500°C',
            'Suhu Inti': '15 juta °C',
            'Jarak dari Bumi': '149,6 juta km',
            'Usia': '4,6 miliar tahun'
        },
        facts: [
            'Matahari mengandung 99,86% massa total Tata Surya',
            'Cahaya Matahari membutuhkan 8 menit 20 detik untuk sampai ke Bumi',
            'Setiap detik, Matahari mengubah 4 juta ton materi menjadi energi',
            'Matahari akan menjadi bintang raksasa merah dalam 5 miliar tahun'
        ]
    },
    mercury: {
        id: 'mercury',
        name: 'Merkurius',
        nameEn: 'Mercury',
        type: 'Planet Terestrial',
        icon: '⚪',  // Abu-abu untuk planet berbatu
        color: '#a8a8a8',  // Abu-abu - planet berbatu
        modelFile: 'merkurius.glb',  // Asset: assets/merkurius.glb
        description: 'Merkurius adalah planet terkecil dan terdekat dengan Matahari. Model 3D menampilkan permukaan berbatu kawah.',
        shortDesc: 'Planet terkecil, terdekat Matahari',
        stats: {
            'Diameter': '4.879 km',
            'Massa': '3,30 × 10²³ kg',
            'Jarak ke Matahari': '57,9 juta km',
            'Periode Orbit': '88 hari',
            'Periode Rotasi': '59 hari',
            'Suhu': '-180°C s/d 430°C'
        },
        facts: [
            'Merkurius adalah planet tercepat, mengorbit Matahari hanya dalam 88 hari',
            'Meskipun dekat Matahari, bukan planet terpanas karena tidak punya atmosfer',
            'Merkurius memiliki kawah terbesar bernama Caloris Basin (1.550 km)',
            'Satu hari di Merkurius sama dengan 59 hari di Bumi'
        ]
    },
    venus: {
        id: 'venus',
        name: 'Venus',
        nameEn: 'Venus',
        type: 'Planet Terestrial',
        icon: '🟡',  // Kuning untuk awan tebal Venus
        color: '#e8d5a3',  // Kuning keemasan - awan tebal
        modelFile: 'venus.glb',  // Asset: assets/venus.glb
        description: 'Venus adalah planet terpanas dengan atmosfer tebal. Model 3D menampilkan lapisan awan kuning khas Venus.',
        shortDesc: 'Planet terpanas, kembaran Bumi',
        stats: {
            'Diameter': '12.104 km',
            'Massa': '4,87 × 10²⁴ kg',
            'Jarak ke Matahari': '108,2 juta km',
            'Periode Orbit': '225 hari',
            'Periode Rotasi': '243 hari',
            'Suhu Permukaan': '465°C'
        },
        facts: [
            'Venus berotasi berlawanan arah dengan planet lain (retrograde)',
            'Satu hari di Venus lebih lama dari satu tahunnya!',
            'Atmosfer Venus 96% karbon dioksida dengan awan asam sulfat',
            'Tekanan atmosfer Venus 90x lebih besar dari Bumi'
        ]
    },
    earth: {
        id: 'earth',
        name: 'Bumi',
        nameEn: 'Earth',
        type: 'Planet Terestrial',
        icon: '🌍',
        color: '#4da6ff',  // Biru - planet air
        modelFile: 'bumi.glb',  // Asset: assets/bumi.glb
        description: 'Bumi adalah planet kita. Model 3D menampilkan benua, samudra, dan awan dengan detail realistis.',
        shortDesc: 'Rumah kita, planet kehidupan',
        stats: {
            'Diameter': '12.742 km',
            'Massa': '5,97 × 10²⁴ kg',
            'Jarak ke Matahari': '149,6 juta km',
            'Periode Orbit': '365,25 hari',
            'Periode Rotasi': '24 jam',
            'Satelit Alami': '1 (Bulan)'
        },
        facts: [
            'Bumi adalah satu-satunya planet yang tidak dinamai dari mitologi',
            '97% air di Bumi adalah air laut, hanya 3% air tawar',
            'Atmosfer Bumi melindungi kita dari radiasi berbahaya',
            'Bumi memiliki medan magnet yang melindungi dari angin matahari'
        ]
    },
    mars: {
        id: 'mars',
        name: 'Mars',
        nameEn: 'Mars',
        type: 'Planet Terestrial',
        icon: '🔴',
        color: '#c1440e',  // Merah bata - planet merah
        modelFile: 'mars.glb',  // Asset: assets/mars.glb
        description: 'Mars adalah Planet Merah. Model 3D menampilkan permukaan merah dengan gunung dan lembah yang terlihat.',
        shortDesc: 'Planet Merah, target eksplorasi',
        stats: {
            'Diameter': '6.779 km',
            'Massa': '6,42 × 10²³ kg',
            'Jarak ke Matahari': '227,9 juta km',
            'Periode Orbit': '687 hari',
            'Periode Rotasi': '24,6 jam',
            'Satelit Alami': '2 (Phobos, Deimos)'
        },
        facts: [
            'Mars memiliki gunung tertinggi di Tata Surya: Olympus Mons (22 km)',
            'Valles Marineris adalah lembah sepanjang 4.000 km',
            'Mars memiliki es di kedua kutubnya',
            'Tiga rover aktif di Mars: Curiosity, Perseverance, dan Zhurong'
        ]
    },
    jupiter: {
        id: 'jupiter',
        name: 'Jupiter',
        nameEn: 'Jupiter',
        type: 'Planet Gas Raksasa',
        icon: '🟤',
        color: '#d4a574',  // Coklat oranye - pita atmosfer
        modelFile: 'jupiter.glb',  // Asset: assets/jupiter.glb
        description: 'Jupiter adalah planet terbesar. Model 3D menampilkan pita atmosfer warna-warni dan Great Red Spot.',
        shortDesc: 'Planet terbesar, raksasa gas',
        stats: {
            'Diameter': '139.822 km',
            'Massa': '1,90 × 10²⁷ kg',
            'Jarak ke Matahari': '778,5 juta km',
            'Periode Orbit': '11,86 tahun',
            'Periode Rotasi': '9,9 jam',
            'Satelit Alami': '95 (termasuk 4 Galilean)'
        },
        facts: [
            'Great Red Spot adalah badai raksasa 2x ukuran Bumi',
            'Jupiter memiliki cincin tipis yang tidak terlihat dari Bumi',
            'Bulan Ganymede adalah satelit terbesar di Tata Surya',
            'Jupiter melindungi Bumi dari asteroid dengan gravitasinya'
        ]
    },
    saturn: {
        id: 'saturn',
        name: 'Saturnus',
        nameEn: 'Saturn',
        type: 'Planet Gas Raksasa',
        icon: '🪐',
        color: '#f4d59e',  // Kuning pucat - dengan cincin
        modelFile: 'saturnus.glb',  // Asset: assets/saturnus.glb
        description: 'Saturnus terkenal dengan cincinnya. Model 3D menampilkan cincin es yang indah dan detail atmosfer.',
        shortDesc: 'Planet bercincin indah',
        stats: {
            'Diameter': '116.464 km',
            'Massa': '5,68 × 10²⁶ kg',
            'Jarak ke Matahari': '1,43 miliar km',
            'Periode Orbit': '29,46 tahun',
            'Periode Rotasi': '10,7 jam',
            'Satelit Alami': '146+'
        },
        facts: [
            'Cincin Saturnus terbentang 282.000 km tapi tebalnya hanya 10 meter!',
            'Saturnus bisa mengapung di air karena densitasnya rendah',
            'Titan adalah satu-satunya bulan dengan atmosfer tebal',
            'Enceladus menyemburkan air dari bawah permukaannya'
        ]
    },
    uranus: {
        id: 'uranus',
        name: 'Uranus',
        nameEn: 'Uranus',
        type: 'Planet Es Raksasa',
        icon: '🔵',  // Biru kehijauan - cocok dengan warna Uranus
        color: '#72c5d0',  // Biru kehijauan - metana
        modelFile: 'uranus.glb',  // Asset: assets/uranus.glb
        description: 'Uranus adalah planet es dengan sumbu miring. Model 3D menampilkan warna biru kehijauan khas metana.',
        shortDesc: 'Planet miring, raksasa es',
        stats: {
            'Diameter': '50.724 km',
            'Massa': '8,68 × 10²⁵ kg',
            'Jarak ke Matahari': '2,87 miliar km',
            'Periode Orbit': '84 tahun',
            'Periode Rotasi': '17,2 jam',
            'Satelit Alami': '28'
        },
        facts: [
            'Uranus memiliki kemiringan sumbu paling ekstrem di Tata Surya',
            'Warna biru kehijauan berasal dari metana di atmosfernya',
            'Uranus adalah planet terdingin dengan suhu -224°C',
            'Planet ini ditemukan oleh William Herschel pada 1781'
        ]
    },
    neptune: {
        id: 'neptune',
        name: 'Neptunus',
        nameEn: 'Neptune',
        type: 'Planet Es Raksasa',
        icon: '🔵',
        color: '#4169e1',  // Biru tua - atmosfer aktif
        modelFile: 'neptunus.glb',  // Asset: assets/neptunus.glb
        description: 'Neptunus adalah planet terjauh. Model 3D menampilkan warna biru tua dengan pola awan dan badai.',
        shortDesc: 'Planet terjauh, angin tercepat',
        stats: {
            'Diameter': '49.244 km',
            'Massa': '1,02 × 10²⁶ kg',
            'Jarak ke Matahari': '4,5 miliar km',
            'Periode Orbit': '165 tahun',
            'Periode Rotasi': '16,1 jam',
            'Satelit Alami': '16'
        },
        facts: [
            'Neptunus memiliki angin tercepat di Tata Surya (2.100 km/jam)',
            'Great Dark Spot adalah badai seukuran Bumi',
            'Triton adalah satu-satunya bulan besar yang orbit retrograde',
            'Neptunus ditemukan melalui prediksi matematika, bukan observasi'
        ]
    }
};

// Helper function to get planet by ID
window.getPlanetData = function (planetId) {
    const id = planetId.toLowerCase().replace('orbit', '');
    return window.PLANET_DATA[id] || null;
};

// Get all planets (excluding sun)
window.getAllPlanets = function () {
    return Object.values(window.PLANET_DATA).filter(p => p.id !== 'sun');
};

// Get asset file path
window.getPlanetAssetPath = function (planetId) {
    const data = window.getPlanetData(planetId);
    return data ? 'assets/' + data.modelFile : null;
};

console.log('✅ Planet data loaded:', Object.keys(window.PLANET_DATA).length, 'objects');
console.log('   Assets available:', Object.values(window.PLANET_DATA).map(p => p.modelFile).join(', '));
