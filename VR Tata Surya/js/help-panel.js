/* ============================================
   HELP PANEL - Keyboard Shortcuts & Help Guide
   ============================================ */

(function () {
  'use strict';

  function createHelpPanel() {
    const helpHTML = `
      <div id="helpPanel" class="help-panel glass-panel">
        <button class="btn-close-help" id="closeHelp">×</button>
        
        <div class="help-header">
          <h2>🎮 Panduan Kontrol</h2>
          <p>Cara menggunakan VR Tata Surya</p>
        </div>
        
        <div class="help-sections">
          <!-- Navigation Section -->
          <div class="help-section">
            <h3>🚀 Navigasi Planet</h3>
            <div class="help-grid">
              <div class="help-item">
                <kbd>1</kbd> - <kbd>8</kbd>
                <span>Terbang ke planet (Merkurius-Neptunus)</span>
              </div>
              <div class="help-item">
                <kbd>Klik Planet</kbd>
                <span>Pilih dan terbang ke planet</span>
              </div>
              <div class="help-item">
                <kbd>E</kbd>
                <span>Toggle Mode Eksplorasi (orbit planet)</span>
              </div>
              <div class="help-item">
                <kbd>S</kbd>
                <span>Stop/Hentikan navigasi</span>
              </div>
            </div>
          </div>
          
          <!-- Camera Section -->
          <div class="help-section">
            <h3>📷 Kontrol Kamera</h3>
            <div class="help-grid">
              <div class="help-item">
                <kbd>C</kbd>
                <span>Ganti mode kamera</span>
              </div>
              <div class="help-item">
                <kbd>~</kbd>
                <span>Mode Overview</span>
              </div>
              <div class="help-item">
                <kbd>R</kbd>
                <span>Reset posisi kamera</span>
              </div>
            </div>
          </div>
          
          <!-- Movement Section -->
          <div class="help-section">
            <h3>🕹️ Gerakan Kamera</h3>
            <div class="help-grid">
              <div class="help-item">
                <kbd>I</kbd> / <kbd>K</kbd>
                <span>Maju / Mundur</span>
              </div>
              <div class="help-item">
                <kbd>J</kbd> / <kbd>L</kbd>
                <span>Kiri / Kanan</span>
              </div>
              <div class="help-item">
                <kbd>U</kbd> / <kbd>O</kbd>
                <span>Naik / Turun</span>
              </div>
            </div>
          </div>
          
          <!-- Other Section -->
          <div class="help-section">
            <h3>ℹ️ Lainnya</h3>
            <div class="help-grid">
              <div class="help-item">
                <kbd>H</kbd>
                <span>Buka/tutup panduan ini</span>
              </div>
              <div class="help-item">
                <kbd>Esc</kbd>
                <span>Tutup panel info</span>
              </div>
              <div class="help-item">
                <kbd>M</kbd>
                <span>Toggle suara</span>
              </div>
              <div class="help-item">
                <kbd>P</kbd>
                <span>Toggle FPS Monitor</span>
              </div>
              <div class="help-item">
                <kbd>Shift+1-4</kbd>
                <span>Quality: Low/Med/High/Ultra</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="help-footer">
          <p>💡 Tekan <kbd>H</kbd> kapan saja untuk membuka panduan ini</p>
        </div>
      </div>
      
      <!-- Help Toggle Button -->
      <button id="helpToggle" class="help-toggle glass-panel" title="Bantuan (H)">
        <span>❓</span>
      </button>
    `;

    document.body.insertAdjacentHTML('beforeend', helpHTML);

    // Add styles
    addHelpStyles();

    // Setup events
    setupHelpEvents();
  }

  function addHelpStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .help-panel {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%) scale(0.9);
        width: 90%;
        max-width: 600px;
        max-height: 80vh;
        overflow-y: auto;
        z-index: 99997;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
      }
      
      .help-panel.visible {
        opacity: 1;
        visibility: visible;
        transform: translate(-50%, -50%) scale(1);
      }
      
      .btn-close-help {
        position: absolute;
        top: 16px;
        right: 16px;
        width: 32px;
        height: 32px;
        background: rgba(255, 255, 255, 0.1);
        border: none;
        border-radius: 50%;
        color: rgba(255, 255, 255, 0.7);
        font-size: 1.2rem;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .btn-close-help:hover {
        background: rgba(255, 255, 255, 0.2);
        color: white;
      }
      
      .help-header {
        text-align: center;
        margin-bottom: 24px;
        padding-bottom: 16px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }
      
      .help-header h2 {
        font-family: 'Orbitron', sans-serif;
        font-size: 1.5rem;
        margin-bottom: 8px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      
      .help-header p {
        color: rgba(255, 255, 255, 0.6);
        font-size: 0.9rem;
      }
      
      .help-sections {
        display: grid;
        gap: 20px;
      }
      
      .help-section h3 {
        font-size: 1rem;
        color: rgba(255, 255, 255, 0.9);
        margin-bottom: 12px;
        padding-bottom: 8px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      }
      
      .help-grid {
        display: grid;
        gap: 8px;
      }
      
      .help-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px;
        background: rgba(255, 255, 255, 0.03);
        border-radius: 8px;
        font-size: 0.85rem;
      }
      
      .help-item kbd {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 4px 10px;
        border-radius: 6px;
        font-size: 0.75rem;
        font-weight: 600;
        min-width: 40px;
        text-align: center;
        display: inline-block;
      }
      
      .help-item span {
        color: rgba(255, 255, 255, 0.7);
      }
      
      .help-footer {
        margin-top: 24px;
        padding-top: 16px;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        text-align: center;
      }
      
      .help-footer p {
        font-size: 0.8rem;
        color: rgba(255, 255, 255, 0.5);
      }
      
      .help-footer kbd {
        background: rgba(255, 255, 255, 0.15);
        padding: 2px 8px;
        border-radius: 4px;
        font-size: 0.75rem;
      }
      
      /* Help Toggle Button */
      .help-toggle {
        position: fixed;
        bottom: 20px;
        left: 20px;
        width: 48px;
        height: 48px;
        border-radius: 50%;
        border: none;
        cursor: pointer;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
        pointer-events: auto !important;
        background: rgba(15, 15, 35, 0.8);
      }
      
      .help-toggle:hover {
        transform: scale(1.1);
      }
      
      .help-toggle span {
        font-size: 1.3rem;
      }
      
      /* Responsive */
      @media (max-width: 600px) {
        .help-panel {
          width: 95%;
          max-height: 85vh;
          padding: 16px;
        }
        
        .help-item {
          flex-direction: column;
          align-items: flex-start;
          gap: 6px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function setupHelpEvents() {
    const helpPanel = document.getElementById('helpPanel');
    const helpToggle = document.getElementById('helpToggle');
    const closeHelp = document.getElementById('closeHelp');

    if (helpToggle) {
      helpToggle.addEventListener('click', toggleHelp);
    }

    if (closeHelp) {
      closeHelp.addEventListener('click', hideHelp);
    }

    // Keyboard shortcut
    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key.toLowerCase() === 'h') {
        toggleHelp();
      }

      // M for mute toggle
      if (e.key.toLowerCase() === 'm') {
        if (window.SoundFX && window.SoundFX.toggleMute) {
          const muted = window.SoundFX.toggleMute();
          showToast(muted ? '🔇 Suara dimatikan' : '🔊 Suara dinyalakan');
        }
      }
    });

    // Click outside to close
    document.addEventListener('click', (e) => {
      if (helpPanel && helpPanel.classList.contains('visible')) {
        if (!helpPanel.contains(e.target) && e.target !== helpToggle) {
          hideHelp();
        }
      }
    });
  }

  function toggleHelp() {
    const helpPanel = document.getElementById('helpPanel');
    if (helpPanel) {
      helpPanel.classList.toggle('visible');
    }
  }

  function hideHelp() {
    const helpPanel = document.getElementById('helpPanel');
    if (helpPanel) {
      helpPanel.classList.remove('visible');
    }
  }

  function showHelp() {
    const helpPanel = document.getElementById('helpPanel');
    if (helpPanel) {
      helpPanel.classList.add('visible');
    }
  }

  // Toast notification
  function showToast(message, duration = 2000) {
    const existing = document.querySelector('.toast-notification');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 80px;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(15, 15, 35, 0.9);
      backdrop-filter: blur(10px);
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      font-size: 0.9rem;
      z-index: 99999;
      animation: toastFade ${duration}ms ease forwards;
    `;

    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), duration);
  }

  // Add toast animation
  const toastStyle = document.createElement('style');
  toastStyle.textContent = `
    @keyframes toastFade {
      0% { opacity: 0; transform: translateX(-50%) translateY(20px); }
      10% { opacity: 1; transform: translateX(-50%) translateY(0); }
      90% { opacity: 1; transform: translateX(-50%) translateY(0); }
      100% { opacity: 0; transform: translateX(-50%) translateY(-10px); }
    }
  `;
  document.head.appendChild(toastStyle);

  // Initialize
  function init() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', createHelpPanel);
    } else {
      createHelpPanel();
    }
  }

  // Export
  window.HelpPanel = {
    show: showHelp,
    hide: hideHelp,
    toggle: toggleHelp,
    showToast
  };

  init();

})();
