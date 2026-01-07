/* ============================================
   SHIP GLASS FIX - Membuat Kaca Pesawat Lebih Jernih
   ============================================ */

AFRAME.registerComponent('ship-glass-fix', {
    init: function () {
        const el = this.el;

        // Tunggu model dimuat
        el.addEventListener('model-loaded', () => {
            console.log('🔧 Fixing ship glass materials...');

            const mesh = el.getObject3D('mesh');
            if (!mesh) return;

            // Traverse semua children untuk cari material kaca
            mesh.traverse((node) => {
                if (!node.isMesh || !node.material) return;

                const mat = node.material;
                const name = (mat.name || '').toLowerCase();

                // Deteksi material kaca berdasarkan nama atau properti
                const isGlass = name.includes('glass') ||
                    name.includes('window') ||
                    name.includes('cockpit') ||
                    name.includes('canopy') ||
                    name.includes('kaca') ||
                    (mat.transparent && mat.opacity < 0.9);

                if (isGlass) {
                    console.log(`  ✨ Found glass material: ${mat.name || 'unnamed'}`);

                    // Buat kaca lebih jernih
                    mat.transparent = true;
                    mat.opacity = 0.1; // Sangat transparan
                    mat.roughness = 0.0; // Sangat halus (reflektif)
                    mat.metalness = 0.1; // Sedikit metalik untuk refleksi
                    mat.color.setHex(0xffffff); // Warna putih bersih
                    mat.emissive = new THREE.Color(0x111122); // Sedikit glow biru
                    mat.emissiveIntensity = 0.1;
                    mat.side = THREE.DoubleSide; // Render kedua sisi
                    mat.depthWrite = false; // Hindari z-fighting
                    mat.needsUpdate = true;
                }
            });

            console.log('✅ Ship glass fix applied!');
        });
    }
});

console.log('🪟 Ship Glass Fix Component Loaded');
