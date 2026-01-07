# VR Tata Surya — Demo

Proyek demo media pembelajaran interaktif tata surya berbasis web (A-Frame + WebXR).

Struktur:
- `index.html` — halaman utama (scene A-Frame)
- `js/main.js` — loader yang memuat skrip modular (menyisipkan file di `js/components/`, `js/utils/`, dan `js/init-ui.js`)
- `js/components/` — komponen A-Frame terpisah (mis. `orbit-rotation.js`, `ship-controller.js`, `sun-shader.js`)
- `js/utils/` — utilitas dan helper (mis. `ship-follow.js`, `camera-utils.js`, `space-utils.js`)
- `js/init-ui.js` — inisialisasi aplikasi dan handler UI
- `assets/` — tempat meletakkan model GLB/GLTF Anda (paket aset planet, matahari, pesawat, manusia)

Menjalankan (server lokal diperlukan untuk memuat GLTF):

Windows (via PowerShell):
# run application
python -m http.server 8001

Lalu buka di browser: `http://localhost:8001/index.html`.