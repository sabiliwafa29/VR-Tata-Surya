# 🌍 VR Tata Surya - Enhanced Planetary Motion System

## ✨ Fitur Baru: Rotasi & Revolusi Realistis

Sistem ini sekarang memiliki **gerakan planet yang lebih seamless dan realistis** berdasarkan data NASA!

### 🔄 Dua Jenis Gerakan Planet

#### 1. **Revolusi (Orbit mengelilingi Matahari)**

- **File**: `js/components/simple-orbit.js`
- Setiap planet bergerak mengelilingi Matahari dengan kecepatan berbeda
- Berdasarkan **Hukum Kepler III**: Planet yang lebih jauh bergerak lebih lambat
- Pergerakan smooth menggunakan `deltaTime` untuk konsistensi di semua frame rate

**Periode Orbit Realistis:**

- Merkurius: 0.24 tahun (tercepat)
- Venus: 0.62 tahun
- Bumi: 1 tahun
- Mars: 1.88 tahun
- Jupiter: 11.86 tahun
- Saturnus: 29.46 tahun
- Uranus: 84 tahun
- Neptunus: 165 tahun (terlambat)

#### 2. **Rotasi (Berputar pada sumbu sendiri)**

- **File**: `js/components/planet-rotation.js`
- Setiap planet berputar pada sumbunya sendiri dengan periode berbeda
- Memiliki **axial tilt** (kemiringan sumbu) yang akurat
- Beberapa planet memiliki rotasi **retrograde** (berlawanan arah)

**Periode Rotasi & Keunikan:**

- **Matahari**: 25 hari, tilt 7.25°
- **Merkurius**: 58.6 hari
- **Venus**: 243 hari (lebih lama dari 1 tahun Venus!), **retrograde**, tilt 177.4° (terbalik!)
- **Bumi**: 1 hari (24 jam), tilt 23.5° (penyebab musim)
- **Mars**: 24.6 jam (mirip Bumi), tilt 25.2°
- **Jupiter**: 9.9 jam (**tercepat!**)
- **Saturnus**: 10.7 jam
- **Uranus**: 17.2 jam, tilt 97.8° (**hampir tidur!**), retrograde
- **Neptunus**: 16.1 jam

### 🎯 Implementasi Teknis

#### 1. Smooth Animation

```javascript
// Menggunakan deltaTime untuk frame-rate independence
const rotationStep = this.speed * (dt / 1000);
this.el.object3D.rotation.y += rotationStep;
```

#### 2. Counter-Rotation untuk Orientasi

Planet tetap "menghadap" arah yang sama saat mengorbit (tidak menghadap Matahari terus):

```javascript
// Counter-rotate agar planet tetap upright
this.planetEl.object3D.rotation.y = -this.orbitAngle;
```

#### 3. Axial Tilt (Kemiringan Sumbu)

```javascript
const tiltRad = THREE.MathUtils.degToRad(config.axisTilt);
this.el.object3D.rotation.z = tiltRad;
```

### 📊 Perbedaan Before & After

| Aspek                | Sebelum         | Sesudah                                 |
| -------------------- | --------------- | --------------------------------------- |
| **Rotasi Planet**    | ❌ Tidak ada    | ✅ Rotasi realistis dengan axial tilt   |
| **Kecepatan Orbit**  | Arbitrary       | ✅ Berdasarkan data NASA (Kepler's Law) |
| **Smooth Motion**    | Basic           | ✅ Frame-rate independent, seamless     |
| **Orientasi Planet** | Mengikuti orbit | ✅ Tetap upright (realistis)            |
| **Retrograde**       | Tidak ada       | ✅ Venus & Uranus rotate backwards      |
| **Axial Tilt**       | Tidak ada       | ✅ Semua planet punya kemiringan akurat |

### 🎮 Penyesuaian Kecepatan

Kedua sistem menggunakan **TIME_SCALE** untuk mempercepat animasi agar lebih terlihat:

```javascript
// simple-orbit.js
const TIME_SCALE = 2.0; // Lebih kecil = lebih smooth

// planet-rotation.js
const TIME_SCALE = 0.5; // Mempercepat rotasi untuk demo
```

Ubah nilai ini untuk menyesuaikan kecepatan animasi:

- **Lebih kecil** = animasi lebih cepat (lebih dramatis)
- **Lebih besar** = animasi lebih lambat (lebih realistis, tapi mungkin terlalu lambat untuk demo)

### 🔧 File yang Dimodifikasi

1. **✨ NEW**: `js/components/planet-rotation.js` - Komponen rotasi planet
2. **📝 UPDATED**: `js/components/simple-orbit.js` - Kecepatan orbit lebih realistis
3. **📝 UPDATED**: `js/components/sun-rotation.js` - Rotasi Matahari lebih smooth
4. **📝 UPDATED**: `index.html` - Menambahkan `planet-rotation` component ke semua planet

### 🚀 Cara Menggunakan

Tidak perlu konfigurasi tambahan! Sistem sudah otomatis aktif. Cukup buka `index.html` di browser dan nikmati gerakan planet yang lebih realistis!

### 🎓 Nilai Edukatif

Fitur ini meningkatkan nilai edukatif aplikasi dengan menunjukkan:

1. **Hukum Kepler** - Planet lebih jauh = orbit lebih lambat
2. **Rotasi vs Revolusi** - Perbedaan yang jelas
3. **Axial Tilt** - Mengapa Bumi punya musim
4. **Retrograde Motion** - Venus dan Uranus yang unik
5. **Periode berbeda** - Satu "hari" berbeda di setiap planet

### 🌟 Fitur Khusus

- **Uranus**: Terlihat "tidur" karena tilt 97.8°
- **Venus**: Berputar sangat lambat dan terbalik
- **Jupiter**: Berputar sangat cepat meskipun ukurannya besar
- **Neptunus**: Orbit paling lambat (165 tahun!)

---

**Selamat menikmati simulasi Tata Surya yang lebih realistis!** 🌌🚀
