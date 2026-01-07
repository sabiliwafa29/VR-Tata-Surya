/* ============================================
   SOUND EFFECTS - Efek Suara untuk VR Tata Surya
   ============================================ */

(function () {
    'use strict';

    console.log('🔊 Sound Effects loading...');

    // Audio context
    var audioContext = null;

    // Sound buffers
    var sounds = {
        flyStart: null,
        whoosh: null,
        arrive: null,
        success: null,
        click: null,
        hover: null
    };

    // Initialize audio context
    function initAudio() {
        try {
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            console.log('🔊 Audio context initialized');
        } catch (e) {
            console.warn('🔇 Audio not supported:', e);
        }
    }

    // Create simple tone
    function createTone(frequency, duration, type) {
        type = type || 'sine';

        if (!audioContext) return null;

        var oscillator = audioContext.createOscillator();
        var gainNode = audioContext.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);

        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        return {
            oscillator: oscillator,
            gainNode: gainNode,
            duration: duration
        };
    }

    // Play sound effects
    function playSound(name) {
        if (!audioContext) {
            initAudio();
        }

        if (!audioContext) return;

        // Resume audio context if suspended
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }

        try {
            switch (name) {
                case 'flyStart':
                    // Ascending tone - pesawat berangkat
                    playAscendingTone();
                    break;

                case 'whoosh':
                    // Whoosh sound - terbang
                    playWhoosh();
                    break;

                case 'arrive':
                    // Arrival sound - sampai di planet
                    playArrivalSound();
                    break;

                case 'success':
                    // Success chime
                    playSuccessChime();
                    break;

                case 'click':
                    // Button click
                    playClick();
                    break;

                case 'hover':
                    // Hover sound
                    playHover();
                    break;

                default:
                    console.log('Unknown sound:', name);
            }
        } catch (e) {
            console.warn('Sound error:', e);
        }
    }

    // Ascending tone for takeoff (Futuristic Engine buildup)
    function playAscendingTone() {
        var osc = audioContext.createOscillator();
        var gain = audioContext.createGain();

        osc.type = 'triangle'; // Lebih lembut dari sine untuk engine
        // Frekuensi mulai rendah ke menengah (humming)
        osc.frequency.setValueAtTime(120, audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(300, audioContext.currentTime + 1.0);

        // Volume ramp in and out smooth
        gain.gain.setValueAtTime(0, audioContext.currentTime);
        gain.gain.linearRampToValueAtTime(0.1, audioContext.currentTime + 0.2);
        gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 1.2);

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + 1.2);
    }

    // Whoosh effect
    function playWhoosh() {
        var bufferSize = audioContext.sampleRate * 0.5;
        var buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        var data = buffer.getChannelData(0);

        for (var i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
        }

        var source = audioContext.createBufferSource();
        source.buffer = buffer;

        var filter = audioContext.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1000, audioContext.currentTime);
        filter.frequency.exponentialRampToValueAtTime(200, audioContext.currentTime + 0.5);

        var gain = audioContext.createGain();
        gain.gain.setValueAtTime(0.3, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

        source.connect(filter);
        filter.connect(gain);
        gain.connect(audioContext.destination);

        source.start();
    }

    // Arrival sound (Soft Chime Ethereal)
    function playArrivalSound() {
        // Chord Major 7th yang dreamy (Cmaj7: C, E, G, B)
        var frequencies = [523.25, 659.25, 783.99, 987.77];

        frequencies.forEach(function (freq, i) {
            var osc = audioContext.createOscillator();
            var gain = audioContext.createGain();

            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, audioContext.currentTime);

            // Staggered entry (arpeggio cepat)
            var startTime = audioContext.currentTime + (i * 0.08);

            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(0.08, startTime + 0.1); // Volume kecil (0.08)
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.5); // Decay panjang

            osc.connect(gain);
            gain.connect(audioContext.destination);

            osc.start(startTime);
            osc.stop(startTime + 1.5);
        });
    }

    // Success chime
    function playSuccessChime() {
        var osc = audioContext.createOscillator();
        var gain = audioContext.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, audioContext.currentTime);

        gain.gain.setValueAtTime(0.15, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + 0.3);
    }

    // Click sound
    function playClick() {
        var osc = audioContext.createOscillator();
        var gain = audioContext.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(1000, audioContext.currentTime);

        gain.gain.setValueAtTime(0.1, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + 0.05);
    }

    // Hover sound
    function playHover() {
        var osc = audioContext.createOscillator();
        var gain = audioContext.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, audioContext.currentTime);

        gain.gain.setValueAtTime(0.05, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.start(audioContext.currentTime);
        osc.stop(audioContext.currentTime + 0.1);
    }

    // Initialize on first user interaction
    document.addEventListener('click', function initOnClick() {
        if (!audioContext) {
            initAudio();
        }
        document.removeEventListener('click', initOnClick);
    }, { once: true });

    // Export
    window.SoundFX = {
        play: playSound,
        init: initAudio
    };

    console.log('✅ Sound Effects ready');
    console.log('   Use: SoundFX.play("flyStart"), SoundFX.play("arrive"), etc.');

})();
