/* main.js loader — memuat file-file modular secara berurutan */
/* VR TATA SURYA - Media Pembelajaran Interaktif */

(function () {
  // Daftar file yang DIGUNAKAN
  // simple-orbit.js, cockpit-screen.js dimuat dari index.html (A-Frame components)

  /* 
     SEMUA FILE SCRIPT UTAMA & KOMPONEN SUDAH DIMUAT DI INDEX.HTML 
     UNTUK MENGHINDARI DUPLIKASI DAN RACE CONDITION.
  */
  const files = [];

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = () => resolve(src);
      s.onerror = (e) => reject(new Error('Failed to load ' + src));
      document.head.appendChild(s);
    });
  }

  async function loadAll() {
    console.log('🚀 VR Tata Surya - Loading modules...');

    for (const f of files) {
      try {
        await loadScript(f);
        console.log('✅ Loaded:', f);
      } catch (e) {
        console.warn('⚠️', e.message);
      }
    }

    console.log('🎉 All modules loaded! Ready to explore the Solar System!');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadAll);
  } else {
    loadAll();
  }
})();