/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Confetti celebration engine using Canvas
const Confetti = {
  canvas: null,
  ctx: null,
  particles: [],
  animationFrame: null,
  active: false,

  init() {
    if (this.canvas) return;
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'confetti-canvas';
    this.canvas.style.position = 'fixed';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100vw';
    this.canvas.style.height = '100vh';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '99999';
    document.body.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');

    window.addEventListener('resize', () => this.resize());
    this.resize();
  },

  resize() {
    if (this.canvas) {
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    }
  },

  burst() {
    this.init();
    this.active = true;
    
    const colors = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];
    const emojis = ['🎉', '✨', '🌟', '🤖', '🐶', '🎓', '🎈', '❤️', '🔥', '🏆'];
    
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Center burst and corner bursts
    for (let i = 0; i < 120; i++) {
      const fromLeft = i % 2 === 0;
      this.particles.push({
        x: fromLeft ? 0 : width,
        y: height * 0.9,
        vx: fromLeft ? (Math.random() * 12 + 6) : -(Math.random() * 12 + 6),
        vy: -(Math.random() * 18 + 10),
        color: colors[Math.floor(Math.random() * colors.length)],
        emoji: Math.random() < 0.25 ? emojis[Math.floor(Math.random() * emojis.length)] : null,
        size: Math.random() * 8 + 8,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 10 - 5,
        opacity: 1,
        decay: Math.random() * 0.015 + 0.008
      });
    }

    if (!this.animationFrame) {
      this.loop();
    }
  },

  loop() {
    if (!this.canvas || !this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    let alive = false;
    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      if (p.opacity > 0) {
        alive = true;
        
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.45; // gravity
        p.vx *= 0.98; // air resistance
        p.rotation += p.rotationSpeed;
        p.opacity -= p.decay;

        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.globalAlpha = Math.max(0, p.opacity);

        if (p.emoji) {
          this.ctx.font = `${p.size * 2}px serif`;
          this.ctx.textAlign = 'center';
          this.ctx.textBaseline = 'middle';
          this.ctx.fillText(p.emoji, 0, 0);
        } else {
          this.ctx.fillStyle = p.color;
          this.ctx.fillRect(-p.size, -p.size / 2, p.size * 2, p.size);
        }
        
        this.ctx.restore();
      }
    }

    if (alive && this.active) {
      this.animationFrame = requestAnimationFrame(() => this.loop());
    } else {
      this.animationFrame = null;
      this.active = false;
      this.particles = [];
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
};

// Global Sound Synthesizer using Web Audio API
const SoundSynth = {
  ctx: null,
  musicInterval: null,
  musicNodes: [],

  init() {
    if (!this.ctx) {
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      } catch (e) {
        console.warn("Web Audio API not supported in this environment");
      }
    }
  },

  playCorrect() {
    this.init();
    if (!this.ctx || !StorageManager.getSettings().sfx) return;
    const now = this.ctx.currentTime;
    
    // Play C Major Chime (C5 -> E5 -> G5 -> C6)
    const notes = [523.25, 659.25, 783.99, 1046.50];
    notes.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.08);
      
      gain.gain.setValueAtTime(0.12, now + index * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.005, now + index * 0.08 + 0.35);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now + index * 0.08);
      osc.stop(now + index * 0.08 + 0.35);
    });
  },

  playWrong() {
    this.init();
    if (!this.ctx || !StorageManager.getSettings().sfx) return;
    const now = this.ctx.currentTime;
    
    // Sad buzz down
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.linearRampToValueAtTime(70, now + 0.3);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.005, now + 0.3);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.3);
  },

  playTick() {
    this.init();
    if (!this.ctx || !StorageManager.getSettings().sfx) return;
    const now = this.ctx.currentTime;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(900, now);
    
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.05);
  },

  playClick() {
    this.init();
    if (!this.ctx || !StorageManager.getSettings().sfx) return;
    const now = this.ctx.currentTime;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(450, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.06);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.06);
  },

  playBell() {
    this.init();
    if (!this.ctx || !StorageManager.getSettings().sfx) return;
    const now = this.ctx.currentTime;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now); // A5
    
    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.6);
  },

  startBackgroundMusic() {
    this.init();
    if (!this.ctx || !StorageManager.getSettings().music) return;
    if (this.musicInterval) return;

    let beat = 0;
    // C Major Pentatonic Scale
    const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
    const pattern = [0, 2, 4, 3, 5, 4, 2, 1];

    this.musicInterval = setInterval(() => {
      const now = this.ctx.currentTime;
      const noteIdx = pattern[beat % pattern.length];
      const freq = scale[noteIdx];
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      
      // Extremely low, pleasant background hum
      gain.gain.setValueAtTime(0.015, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now);
      osc.stop(now + 1.2);
      
      this.musicNodes.push({ osc, gain });
      if (this.musicNodes.length > 20) {
        this.musicNodes.shift();
      }
      
      beat++;
    }, 1200); // Gentle 50 BPM
  },

  stopBackgroundMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
    this.musicNodes.forEach(node => {
      try {
        node.osc.stop();
      } catch (e) {}
    });
    this.musicNodes = [];
  }
};

// Main App Controller
const App = {
  activeView: 'login',
  currentMateriIndex: 0,
  currentSimIndex: -1,
  currentGameMissionIndex: 0,
  currentGameHearts: 3,
  currentGameScore: 0,
  currentQuizIndex: 0,
  quizAnswers: [],
  quizCompleted: false,
    renderSimInput(item) {
  // Jika input punya audio, tampilkan emoji mikrofon yang bisa diputar
  if (item.audioSrc) {
    return `
      <div class="sim-audio-box">
        <button 
          type="button"
          class="sim-audio-emoji-btn animate-float"
          title="Klik untuk memutar suara"
          onclick="
            const audio = this.parentElement.querySelector('audio');
            if (audio) {
              audio.currentTime = 0;
              audio.play();
            }
          "
        >
          ${item.emoji || "🎙️"}
        </button>

        <audio src="${item.audioSrc}" preload="auto"></audio>

        <div style="font-size: 0.85rem; line-height: 1.3; font-weight: bold; margin-top: 8px;">
          ${item.name}
        </div>

        <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">
          ${item.inputDesc}
        </div>

        <div class="sim-audio-hint">
          ▶️ Klik mikrofon untuk mendengarkan suara
        </div>
      </div>
    `;
  }

  // Jika input punya gambar, tampilkan gambar di bagian Indera Input
  if (item.inputImage) {
    return `
      <div class="sim-input-image-box">
        <img 
          src="${item.inputImage}" 
          alt="${item.name}" 
          class="sim-input-image"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
        />

        <div class="sim-image-error" style="display:none;">
          🖼️ Gambar input tidak ditemukan. Cek folder dan nama file gambar.
        </div>

        <div style="font-size: 0.85rem; line-height: 1.3; font-weight: bold; margin-top: 8px;">
          ${item.name}
        </div>

        <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">
          ${item.inputDesc}
        </div>
      </div>
    `;
  }

  // Jika tidak ada audio/gambar, tampilkan emoji + teks biasa
  return `
    <div class="emoji-lg animate-float" style="font-size: 3rem;">
      ${item.emoji || "🧠"}
    </div>

    <div style="font-size: 0.85rem; line-height: 1.3; font-weight: bold; margin-top: 4px;">
      ${item.name}
    </div>

    <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 2px;">
      ${item.inputDesc}
    </div>
  `;
},

  renderSimOutput(item, isCorrect) {
    const outputText = isCorrect ? item.correctOutput : item.incorrectOutput;
    const outputImage = isCorrect ? item.correctImage : item.incorrectImage;
    const outputColor = isCorrect ? "#10b981" : "#f59e0b";

    if (outputImage) {
      return `
        <div class="sim-output-result">
          <img 
            src="${outputImage}" 
            alt="${outputText}" 
            class="sim-output-image"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
          />

          <div class="sim-image-error" style="display:none;">
            🖼️ Gambar output tidak ditemukan. Cek folder dan nama file gambar.
          </div>

          <div style="color: ${outputColor}; font-weight: bold; font-size: 0.95rem; line-height: 1.3; margin-top: 8px;">
            ${outputText}
          </div>

          <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">
          </div>
        </div>
      `;
    }

    return `
      <div class="sim-output-result">
        <div class="emoji-lg animate-pulse-glow" style="font-size: 3rem;">
          ${isCorrect ? "" : ""}
        </div>

        <div style="color: ${outputColor}; font-weight: bold; font-size: 0.95rem; line-height: 1.3;">
          ${outputText}
        </div>

        <div style="font-size: 0.75rem; color: var(--text-muted); margin-top: 4px;">
        </div>
      </div>
    `;
  },

  init() {
    // Initialize Theme
    ThemeManager.init();

    // Bind Core Global Events
    this.bindEvents();

    // Check user session
    const user = StorageManager.getUserInfo();
    if (user) {
      this.switchView('dashboard');
    } else {
      this.switchView('login');
    }
  },

  bindEvents() {
    // Login Submission
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nameInput = document.getElementById('input-name');
        const classSelect = document.getElementById('select-class');
        const loginError = document.getElementById('login-error');

        const name = nameInput.value.trim();
        const className = classSelect.value;

        if (!name || !className) {
          if (loginError) {
            loginError.textContent = "Isi nama dan kelas terlebih dahulu sebelum memulai pembelajaran.";
            loginError.style.display = 'block';
          }
          return;
        }

        // Save session
        StorageManager.saveUserInfo(name, className);
        
        // Start audio synth on first user interaction
        SoundSynth.init();
        SoundSynth.startBackgroundMusic();

        // Direct transition
        this.switchView('dashboard');
      });
    }

    // Nav bar / Dashboard shortcuts
    document.querySelectorAll('[data-goto]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const view = e.currentTarget.getAttribute('data-goto');
        this.switchView(view);
      });
    });

    // Reset Dialog Confirmation
    const btnReset = document.getElementById('btn-reset-data');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        this.showCustomConfirm(
          "⚠️ Reset Semua Progress",
          "Apakah kamu yakin ingin menghapus semua progress belajar? Seluruh data nama, materi, simulasi, game, dan latihan akan dihapus.",
          () => {
            StorageManager.resetAllData();
            SoundSynth.stopBackgroundMusic();
            this.switchView('login');
          }
        );
      });
    }

    // Logout Action
    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
      btnLogout.addEventListener('click', () => {
        SoundSynth.stopBackgroundMusic();
        this.switchView('login');
      });
    }

    // Print Certificate Action
    const btnPrint = document.getElementById('btn-print-cert');
    if (btnPrint) {
      btnPrint.addEventListener('click', () => {
        window.print();
      });
    }

    // Settings Inputs Listener
    const musicSwitch = document.getElementById('setting-music');
    if (musicSwitch) {
      musicSwitch.addEventListener('change', (e) => {
        StorageManager.updateSetting('music', e.target.checked);
        if (e.target.checked) {
          SoundSynth.startBackgroundMusic();
        } else {
          SoundSynth.stopBackgroundMusic();
        }
      });
    }

    const sfxSwitch = document.getElementById('setting-sfx');
    if (sfxSwitch) {
      sfxSwitch.addEventListener('change', (e) => {
        StorageManager.updateSetting('sfx', e.target.checked);
      });
    }

    const themeSwitch = document.getElementById('setting-theme');
    if (themeSwitch) {
      themeSwitch.addEventListener('change', () => {
        ThemeManager.toggleTheme();
        // Sync theme setting text
        this.renderSettings();
      });
    }

    // Global listener for button/selector click SFX
    document.addEventListener('click', (e) => {
      const target = e.target;
      // Identify clickable or interactive elements (buttons, links with .btn, menu cards, game options, switches, selects, etc.)
      const interactive = target.closest('button, .btn, .menu-card, .sim-input-btn, .option-btn, .quiz-option-btn, .switch, input[type="checkbox"], select');
      if (interactive) {
        SoundSynth.playClick();
      }
    });
  },

  switchView(viewId) {
    // Deactivate previous
    document.querySelectorAll('.view-section').forEach(section => {
      section.classList.remove('active');
    });

    // Activate next
    const targetSection = document.getElementById(`view-${viewId}`);
    if (targetSection) {
      targetSection.classList.add('active');
      this.activeView = viewId;
    }

    // Initialize/Render target view
    if (viewId === 'dashboard') {
      this.renderDashboard();
    } else if (viewId === 'materi') {
      this.initMateri();
    } else if (viewId === 'simulasi') {
      this.initSimulasi();
    } else if (viewId === 'game') {
      this.initGame();
    } else if (viewId === 'latihan') {
      this.initLatihan();
    } else if (viewId === 'sertifikat') {
      this.renderSertifikat();
    } else if (viewId === 'pengaturan') {
      this.renderSettings();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Ensure audio music is playing if enabled and user is in app
    if (viewId !== 'login') {
      SoundSynth.startBackgroundMusic();
    }
  },

  /* ==========================================
     DASHBOARD RENDERER
     ========================================== */
  renderDashboard() {
    const userInfo = StorageManager.getUserInfo();
    if (!userInfo) return;

    // Set Profile Names
    const nameHolders = document.querySelectorAll('.user-name-placeholder');
    nameHolders.forEach(el => el.textContent = userInfo.name);

    const classHolders = document.querySelectorAll('.user-class-placeholder');
    classHolders.forEach(el => el.textContent = `Kelas ${userInfo.className}`);

    // Progress percentage
    const percent = StorageManager.calculateOverallProgress();
    const progressFill = document.getElementById('dash-progress-fill');
    if (progressFill) progressFill.style.width = `${percent}%`;

    const progressPercentText = document.getElementById('dash-progress-percent');
    if (progressPercentText) progressPercentText.textContent = `${percent}%`;

    // Highlight checklist bullets
    const progress = StorageManager.getProgress();
    
    const bulletMateri = document.getElementById('bullet-materi');
    if (bulletMateri) {
      bulletMateri.classList.toggle('completed', progress.materi);
      bulletMateri.querySelector('.bullet-status').textContent = progress.materi ? "Selesai" : "Belum Selesai";
    }

    const bulletSim = document.getElementById('bullet-simulasi');
    if (bulletSim) {
      bulletSim.classList.toggle('completed', progress.simulasi);
      bulletSim.querySelector('.bullet-status').textContent = progress.simulasi ? "Selesai" : "Belum Selesai";
    }

    const completedMissions = progress.game.filter(Boolean).length;
    const bulletGame = document.getElementById('bullet-game');
    if (bulletGame) {
      bulletGame.classList.toggle('completed', completedMissions === 10);
      bulletGame.querySelector('.bullet-status').textContent = `${completedMissions}/10 Misi`;
    }

    const bulletQuiz = document.getElementById('bullet-latihan');
    if (bulletQuiz) {
      bulletQuiz.classList.toggle('completed', progress.latihan);
      bulletQuiz.querySelector('.bullet-status').textContent = progress.latihan ? `Skor: ${progress.latihanScore}` : "Belum Selesai";
    }

    // Sync menu card badges on dashboard
    const cardMateri = document.getElementById('menu-card-materi');
    if (cardMateri) cardMateri.classList.toggle('completed', progress.materi);

    const cardSim = document.getElementById('menu-card-simulasi');
    if (cardSim) cardSim.classList.toggle('completed', progress.simulasi);

    const cardGame = document.getElementById('menu-card-game');
    if (cardGame) cardGame.classList.toggle('completed', completedMissions === 10);

    const cardLatihan = document.getElementById('menu-card-latihan');
    if (cardLatihan) cardLatihan.classList.toggle('completed', progress.latihan);

    // Certificate card active/locked check
    const cardCert = document.getElementById('menu-card-sertifikat');
    if (cardCert) {
      const isEligible = StorageManager.isSertifikatEligible();
      cardCert.classList.toggle('locked', !isEligible);
      cardCert.classList.toggle('completed', isEligible);
      const lockOverlay = cardCert.querySelector('.lock-overlay');
      if (lockOverlay) {
        lockOverlay.textContent = isEligible ? "🔓" : "🔒 Terkunci";
      }
    }
  },

  /* ==========================================
     MATERI PEMBELAJARAN MODULE
     ========================================== */
  initMateri() {
    this.currentMateriIndex = 0;
    
    // Render the left chapters list
    const sidebarList = document.getElementById('materi-sidebar-list');
    if (!sidebarList) return;

    sidebarList.innerHTML = '';
    LearningData.materi.forEach((chapter, index) => {
      const item = document.createElement('div');
      item.className = `materi-item ${index === 0 ? 'active' : ''}`;
      item.id = `materi-item-${index}`;
      item.innerHTML = `
        <div class="materi-item-icon">${chapter.icon}</div>
        <div class="materi-item-text">
          <h4>${chapter.title}</h4>
          <p>${chapter.shortDesc}</p>
        </div>
      `;
      item.addEventListener('click', () => {
        SoundSynth.playTick();
        this.selectMateri(index);
      });
      sidebarList.appendChild(item);
    });

    this.selectMateri(0);
  },

  selectMateri(index) {
    this.currentMateriIndex = index;

    // Update active item styles in sidebar
    document.querySelectorAll('.materi-item').forEach((item, idx) => {
      item.classList.toggle('active', idx === index);
    });

    // Update main panel
    const chapter = LearningData.materi[index];
    const titleEl = document.getElementById('materi-content-title');
    const bodyEl = document.getElementById('materi-content-body');
    const badgeEl = document.getElementById('materi-content-badge');

    if (titleEl) titleEl.textContent = chapter.title;
    if (badgeEl) badgeEl.textContent = `Elemen: Literasi AI`;
    if (bodyEl) bodyEl.innerHTML = chapter.content;

    // Navigation buttons state
    const btnPrev = document.getElementById('materi-btn-prev');
    const btnNext = document.getElementById('materi-btn-next');
    const btnDone = document.getElementById('materi-btn-done');

    if (btnPrev) {
      btnPrev.disabled = index === 0;
    }

    if (btnNext) {
      if (index === LearningData.materi.length - 1) {
        btnNext.style.display = 'none';
        if (btnDone) btnDone.style.display = 'inline-flex';
      } else {
        btnNext.style.display = 'inline-flex';
        if (btnDone) btnDone.style.display = 'none';
      }
    }

    // Attach event click to complete reading
    if (btnDone) {
      // Re-bind to ensure single execution and clean storage
      btnDone.replaceWith(btnDone.cloneNode(true));
      const freshDoneBtn = document.getElementById('materi-btn-done');
      freshDoneBtn.addEventListener('click', () => {
        StorageManager.updateMateriStatus(true);
        SoundSynth.playBell();
        this.showCustomAlert(
          "🎉 Materi Selesai!",
          "Hebat! Kamu telah menyelesaikan membaca semua bab materi. Ayo lanjutkan ke Lab Simulasi untuk melihat cara kerjanya secara langsung!",
          () => { this.switchView('dashboard'); }
        );
      });
    }

    // Attach click events on Prev and Next
    if (btnPrev) {
      btnPrev.replaceWith(btnPrev.cloneNode(true));
      const freshPrevBtn = document.getElementById('materi-btn-prev');
      freshPrevBtn.disabled = index === 0;
      freshPrevBtn.addEventListener('click', () => {
        if (this.currentMateriIndex > 0) {
          SoundSynth.playTick();
          this.selectMateri(this.currentMateriIndex - 1);
        }
      });
    }

    if (btnNext) {
      btnNext.replaceWith(btnNext.cloneNode(true));
      const freshNextBtn = document.getElementById('materi-btn-next');
      freshNextBtn.addEventListener('click', () => {
        if (this.currentMateriIndex < LearningData.materi.length - 1) {
          SoundSynth.playTick();
          this.selectMateri(this.currentMateriIndex + 1);
        }
      });
    }
  },

  /* ==========================================
     SIMULASI INTERAKTIF MODULE
     ========================================== */
  initSimulasi() {
    this.currentSimIndex = -1;
    this.currentSimGuessIsCorrect = null;

    const listContainer = document.getElementById('sim-sidebar-list');
    if (!listContainer) return;

    listContainer.innerHTML = '';
    LearningData.simulasiItems.forEach((item, index) => {
      const btn = document.createElement('div');
      btn.className = 'sim-input-btn';
      btn.innerHTML = `
        <div class="sim-input-btn-icon">${item.emoji}</div>
        <div>
          <h4 style="font-size: 0.95rem;">${item.name}</h4>
        </div>
      `;
      btn.addEventListener('click', () => {
        if (btn.style.pointerEvents === 'none') return;
        SoundSynth.playTick();
        
        this.currentSimIndex = index;
        this.currentSimGuessIsCorrect = null; // reset for a new run

        // Highlight selected button in sidebar
        const btns = document.querySelectorAll('.sim-input-btn');
        btns.forEach((b, idx) => {
          b.classList.toggle('active', idx === index);
        });

        // Set Input View in monitor immediately
        const monitorInput = document.getElementById('sim-monitor-input');
        if (monitorInput) {
          monitorInput.innerHTML = this.renderSimInput(item);
        }

        // Reset other monitor blocks to staged state
        const monitorProcess = document.getElementById('sim-monitor-process');
        if (monitorProcess) {
          monitorProcess.innerHTML = `<div class="terminal-line" style="color: var(--color-primary); font-weight: bold;">INPUT SIAP! Silakan klik tombol "Proses Input dengan AI ⚙️🧠" di bawah untuk memulai pengolahan.</div>`;
        }

        const monitorOutput = document.getElementById('sim-monitor-output');
        if (monitorOutput) {
          monitorOutput.innerHTML = '<span style="color:#64748b">[Menunggu Proses...]</span>';
        }

        const feedbackCard = document.getElementById('sim-feedback-panel');
        if (feedbackCard) {
          feedbackCard.classList.remove('active');
        }

        // Enable Process Button
        const btnProcess = document.getElementById('sim-btn-process');
        if (btnProcess) {
          btnProcess.disabled = false;
          btnProcess.style.opacity = '1';
          btnProcess.style.cursor = 'pointer';
        }
      });
      listContainer.appendChild(btn);
    });

    // Reset Lab Monitor Screen to standby mode
    const monitorInput = document.getElementById('sim-monitor-input');
    const monitorProcess = document.getElementById('sim-monitor-process');
    const monitorOutput = document.getElementById('sim-monitor-output');
    const feedbackCard = document.getElementById('sim-feedback-panel');
    const btnProcess = document.getElementById('sim-btn-process');

    if (monitorInput) monitorInput.innerHTML = '<span style="color:#64748b">[Menunggu Input...]</span>';
    if (monitorProcess) monitorProcess.innerHTML = '<div class="terminal-line">AIBO LAB ONLINE. STANDBY. SILAKAN PILIH INPUT DI SEBELAH KIRI.</div>';
    if (monitorOutput) monitorOutput.innerHTML = '<span style="color:#64748b">[Menunggu Proses...]</span>';
    if (feedbackCard) feedbackCard.classList.remove('active');

    if (btnProcess) {
      btnProcess.disabled = true;
      btnProcess.style.opacity = '0.5';
      btnProcess.style.cursor = 'not-allowed';
      
      // Setup the click handler once
      btnProcess.replaceWith(btnProcess.cloneNode(true));
      const freshBtnProcess = document.getElementById('sim-btn-process');
      freshBtnProcess.addEventListener('click', () => {
        SoundSynth.playClick();
        this.runSimulasi(this.currentSimIndex);
      });
    }

    // Reset Aibo Node State
    const brainNode = document.getElementById('aibo-brain-node');
    if (brainNode) brainNode.classList.remove('processing');
  },

  runSimulasi(index) {
    if (index === -1 || index === undefined) return;
    this.currentSimIndex = index;
    const item = LearningData.simulasiItems[index];

    // Disable Process button and sidebar selection during execution
    const btnProcess = document.getElementById('sim-btn-process');
    if (btnProcess) {
      btnProcess.disabled = true;
      btnProcess.style.opacity = '0.5';
      btnProcess.style.cursor = 'not-allowed';
    }

    const btns = document.querySelectorAll('.sim-input-btn');
    btns.forEach(b => {
      b.style.pointerEvents = 'none';
      b.style.opacity = '0.6';
    });

    // Reset monitor screen components
    const monitorInput = document.getElementById('sim-monitor-input');
    const monitorProcess = document.getElementById('sim-monitor-process');
    const monitorOutput = document.getElementById('sim-monitor-output');
    const feedbackCard = document.getElementById('sim-feedback-panel');
    const brainNode = document.getElementById('aibo-brain-node');

    if (feedbackCard) feedbackCard.classList.remove('active');
    if (monitorOutput) monitorOutput.innerHTML = '<span style="color:#e2e8f0; animation: flash 1s infinite">PROSES SEDANG BERJALAN...</span>';

    // Set input display nicely
    if (monitorInput) {
      monitorInput.innerHTML = this.renderSimInput(item);
    }

    // Decide if Aibo guesses correctly or has a hallucinated guess
    // Only the 'teks' simulation is incorrect (hallucinating and outputting an image as requested by the user)
    if (item.id === 'teks') {
      this.currentSimGuessIsCorrect = false;
    } else {
      this.currentSimGuessIsCorrect = true;
    }

    // Start Neural processing animation
    if (brainNode) brainNode.classList.add('processing');

    // Run staggered simulation terminal updates
    if (monitorProcess) {
      monitorProcess.innerHTML = '';
      this.writeTerminalLine(monitorProcess, "Aibo AI menyalakan sensor indera...", 0);
      
      item.prosesSteps.forEach((step, stepIdx) => {
        this.writeTerminalLine(monitorProcess, step, (stepIdx + 1) * 800);
      });

      // Special check line
      const checkDelay = (item.prosesSteps.length + 1) * 800;
      setTimeout(() => {
        const checkLine = document.createElement('div');
        checkLine.className = 'terminal-line';
        checkLine.style.color = '#a78bfa';
        checkLine.style.fontWeight = 'bold';
        checkLine.textContent = "Menguji bobot kecocokan pola pada bank memori...";
        monitorProcess.appendChild(checkLine);
        monitorProcess.scrollTop = monitorProcess.scrollHeight;
        SoundSynth.playTick();
      }, checkDelay);

      // Complete process and output results
      const completeDelay = (item.prosesSteps.length + 2) * 800;
      setTimeout(() => {
        // Stop brain animation
        if (brainNode) brainNode.classList.remove('processing');

        // Play result sound
        SoundSynth.playBell();

        // Show Output block depending on the AI correctness state
        const outputText = this.currentSimGuessIsCorrect ? item.correctOutput : item.incorrectOutput;
        const outputColor = this.currentSimGuessIsCorrect ? '#10b981' : '#f59e0b'; // green if correct, orange-yellow if hallucinating

        if (monitorOutput) {
           monitorOutput.innerHTML = this.renderSimOutput(item, this.currentSimGuessIsCorrect);
          }

        // Output complete terminal line
        const successLine = document.createElement('div');
        successLine.className = 'terminal-line';
        if (this.currentSimGuessIsCorrect) {
          successLine.style.color = '#34d399';
          successLine.style.fontWeight = 'bold';
          successLine.textContent = "PROSES BERHASIL! OUTPUT SIAP DIVALIDASI.";
        } else {
          successLine.style.color = '#fbbf24';
          successLine.style.fontWeight = 'bold';
          successLine.textContent = "WARNING: PROSES SELESAI DENGAN TINGKAT AKURASI RENDAH (HALUSINASI).";
        }
        monitorProcess.appendChild(successLine);
        monitorProcess.scrollTop = monitorProcess.scrollHeight;

        // Show user judgment question card below
        if (feedbackCard) {
          feedbackCard.classList.add('active');
          const explanationBox = document.getElementById('sim-explanation');
          if (explanationBox) explanationBox.style.display = 'none';

          // Bind judgment choices
          const btnYes = document.getElementById('sim-btn-yes');
          const btnNo = document.getElementById('sim-btn-no');

          btnYes.replaceWith(btnYes.cloneNode(true));
          btnNo.replaceWith(btnNo.cloneNode(true));

          const freshBtnYes = document.getElementById('sim-btn-yes');
          const freshBtnNo = document.getElementById('sim-btn-no');

          freshBtnYes.style.display = 'inline-block';
          freshBtnNo.style.display = 'inline-block';

          freshBtnYes.addEventListener('click', () => {
            if (this.currentSimGuessIsCorrect) {
              // Student is correct, AI guess was also correct!
              SoundSynth.playCorrect();
              Confetti.burst();
              if (explanationBox) {
                explanationBox.innerHTML = `
                  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                    <span style="font-size: 1.5rem;">🎉</span>
                    <h4 style="font-weight: 700; color: #10b981; margin: 0;">Sangat Tepat! Jawaban Kamu Benar!</h4>
                  </div>
                  <p><strong>Penjelasan Lab Aibo:</strong> ${item.correctExplanation}</p>
                  <div style="margin-top: 12px; font-weight: bold; color: var(--text-primary);">
                    Hebat! Kamu sudah berhasil memvalidasi alur kerja AI dengan benar. Silakan coba data input lainnya!
                  </div>
                `;
                explanationBox.style.display = 'block';
                explanationBox.style.borderLeft = '4px solid #10b981';
                explanationBox.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)';
              }
              StorageManager.updateSimulasiStatus(true);
              
              // Enable interaction back
              btns.forEach(b => {
                b.style.pointerEvents = 'auto';
                b.style.opacity = '1';
              });
              if (btnProcess) {
                btnProcess.disabled = false;
                btnProcess.style.opacity = '1';
                btnProcess.style.cursor = 'pointer';
              }
            } else {
              // Oh no! Student accepted a WRONG guess as CORRECT.
              // We must show warnings, explanations, and force them to repeat!
              SoundSynth.playWrong();
              if (explanationBox) {
                explanationBox.innerHTML = `
                  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                    <span style="font-size: 1.5rem;">⚠️</span>
                    <h4 style="font-weight: 700; color: #ef4444; margin: 0;">Pemberitahuan & Evaluasi: Kamu Kurang Tepat!</h4>
                  </div>
                  <p style="color: #b91c1c; font-weight: bold; margin-bottom: 8px;">Opps! Kamu memvalidasi tebakan Aibo yang SALAH sebagai "Sangat Tepat". Ingat, AI bisa melakukan kesalahan (Halusinasi)!</p>
                  <p><strong>Kenapa Tebakan AI Ini Salah:</strong> ${item.incorrectExplanation}</p>
                  <div style="margin-top: 12px; font-weight: bold; color: var(--text-primary);">
                    Sebagai peneliti kritis, kamu harus memeriksa ulang data tersebut. Ayo ulangi kembali simulasi ini untuk melatih kefokusanmu!
                  </div>
                  <div style="margin-top: 14px;">
                    <button class="btn btn-primary" id="sim-btn-retry-forced" style="font-weight: bold; display: flex; align-items: center; gap: 6px; padding: 10px 18px;">
                      Ulangi Simulasi Ini 🔄
                    </button>
                  </div>
                `;
                explanationBox.style.display = 'block';
                explanationBox.style.borderLeft = '4px solid #ef4444';
                explanationBox.style.background = 'linear-gradient(135deg, rgba(239, 68, 68, 0.05) 0%, rgba(245, 158, 11, 0.05) 100%)';
              }

              // Hide decision buttons to force retry
              freshBtnYes.style.display = 'none';
              freshBtnNo.style.display = 'none';

              const retryBtn = document.getElementById('sim-btn-retry-forced');
              if (retryBtn) {
                retryBtn.addEventListener('click', () => {
                  SoundSynth.playTick();
                  this.currentSimGuessIsCorrect = null; // force re-roll state
                  
                  // Reset output and terminal to allow repeating
                  if (monitorOutput) monitorOutput.innerHTML = '<span style="color:#64748b">[Menunggu Proses...]</span>';
                  if (monitorProcess) monitorProcess.innerHTML = '<div class="terminal-line" style="color: var(--color-primary);">SIMULASI DIULANG. Silakan klik tombol "Proses Input dengan AI ⚙️🧠" kembali!</div>';
                  if (explanationBox) explanationBox.style.display = 'none';
                  
                  // Restore buttons
                  freshBtnYes.style.display = 'inline-block';
                  freshBtnNo.style.display = 'inline-block';
                  if (feedbackCard) feedbackCard.classList.remove('active');

                  // Re-enable controls so student can run again
                  if (btnProcess) {
                    btnProcess.disabled = false;
                    btnProcess.style.opacity = '1';
                    btnProcess.style.cursor = 'pointer';
                  }
                  btns.forEach(b => {
                    b.style.pointerEvents = 'auto';
                    b.style.opacity = '1';
                  });
                });
              }
            }
          });

          freshBtnNo.addEventListener('click', () => {
            if (!this.currentSimGuessIsCorrect) {
              // Student was critical and correctly detected the mistake! Great success!
              SoundSynth.playCorrect();
              Confetti.burst();
              if (explanationBox) {
                explanationBox.innerHTML = `
                  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                    <span style="font-size: 1.5rem;">🏆</span>
                    <h4 style="font-weight: 700; color: #10b981; margin: 0;">Luar Biasa! Sikap Kritismu Sangat Tepat!</h4>
                  </div>
                  <p style="color: #065f46; font-weight: bold; margin-bottom: 8px;">Hebat! Kamu berhasil mendeteksi kesalahan (halusinasi) AI Aibo dan menyadari bahwa tebakannya tidak tepat.</p>
                  <p><strong>Kenapa AI Salah & Penjelasannya:</strong> ${item.incorrectExplanation}</p>
                  <div style="margin-top: 12px; font-weight: bold; color: var(--text-primary);">
                    Inilah alasan utama mengapa kita tidak boleh percaya 100% pada AI tanpa memeriksa ulang dengan pengetahuan kita sendiri. Pekerjaan hebat, Peneliti Cilik!
                  </div>
                `;
                explanationBox.style.display = 'block';
                explanationBox.style.borderLeft = '4px solid #10b981';
                explanationBox.style.background = 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)';
              }
              StorageManager.updateSimulasiStatus(true);
              
              // Enable everything back
              btns.forEach(b => {
                b.style.pointerEvents = 'auto';
                b.style.opacity = '1';
              });
              if (btnProcess) {
                btnProcess.disabled = false;
                btnProcess.style.opacity = '1';
                btnProcess.style.cursor = 'pointer';
              }
            } else {
              // Student is critical of a correct answer (that is fine and still positive!)
              SoundSynth.playCorrect();
              if (explanationBox) {
                explanationBox.innerHTML = `
                  <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 8px;">
                    <span style="font-size: 1.5rem;">💡</span>
                    <h4 style="font-weight: 700; color: var(--color-primary); margin: 0;">Sikap Kritis yang Baik, Namun Tebakan Aibo Sebenarnya Sudah Tepat!</h4>
                  </div>
                  <p><strong>Penjelasan Lab Aibo:</strong> ${item.correctExplanation}</p>
                  <div style="margin-top: 12px; font-weight: bold; color: var(--text-primary);">
                    Meskipun tebakan Aibo kali ini 100% tepat, kebiasaanmu untuk bersikap kritis dan memeriksa ulang adalah keterampilan yang luar biasa bagus! Silakan coba input lainnya.
                  </div>
                `;
                explanationBox.style.display = 'block';
                explanationBox.style.borderLeft = '4px solid var(--color-primary)';
                explanationBox.style.background = 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(59, 130, 246, 0.05) 100%)';
              }
              StorageManager.updateSimulasiStatus(true);
              
              // Enable everything back
              btns.forEach(b => {
                b.style.pointerEvents = 'auto';
                b.style.opacity = '1';
              });
              if (btnProcess) {
                btnProcess.disabled = false;
                btnProcess.style.opacity = '1';
                btnProcess.style.cursor = 'pointer';
              }
            }
          });
        }

      }, completeDelay);
    }
  },

  writeTerminalLine(container, text, delay) {
    setTimeout(() => {
      SoundSynth.playTick();
      const line = document.createElement('div');
      line.className = 'terminal-line';
      line.textContent = text;
      container.appendChild(line);
      container.scrollTop = container.scrollHeight;
    }, delay);
  },

  /* ==========================================
     GAME INTERAKTIF MODULE
     ========================================== */
  initGame() {
    this.currentGameMissionIndex = 0;
    this.currentGameHearts = 3;
    this.currentGameScore = 0;

    // Render Progress dots 1-10
    const missionRow = document.getElementById('game-mission-dots');
    if (missionRow) {
      missionRow.innerHTML = '';
      const progress = StorageManager.getProgress();
      for (let i = 0; i < 10; i++) {
        const dot = document.createElement('div');
        dot.className = `mission-dot ${progress.game[i] ? 'completed' : ''} ${i === 0 ? 'active' : ''}`;
        dot.textContent = i + 1;
        dot.id = `mission-dot-${i}`;
        missionRow.appendChild(dot);
      }
    }

    this.loadMission(0);
  },

  loadMission(index) {
    this.currentGameMissionIndex = index;
    const mission = LearningData.gameMissions[index];

    // Highlight active dot
    for (let i = 0; i < 10; i++) {
      const dot = document.getElementById(`mission-dot-${i}`);
      if (dot) {
        dot.classList.remove('active');
        if (i === index) dot.classList.add('active');
      }
    }

    // Load visual mascot
    const mascotBox = document.getElementById('game-mascot');
    if (mascotBox) mascotBox.textContent = mission.emoji;

    // Set Titles and Badges
    const badgeEl = document.getElementById('game-mission-badge');
    if (badgeEl) badgeEl.textContent = mission.badge;

    const titleEl = document.getElementById('game-mission-title');
    if (titleEl) titleEl.textContent = mission.title;

    const instructEl = document.getElementById('game-mission-instruction');
    if (instructEl) instructEl.textContent = mission.instruction;

    // Render Question
    const questionText = document.getElementById('game-question-text');
    if (questionText) questionText.textContent = mission.question;

    // Load stats
    this.updateGameStats();

    // Hide feedback card
    const feedbackCard = document.getElementById('game-feedback-panel');
    if (feedbackCard) feedbackCard.style.display = 'none';

    // Render options list
    const optionsContainer = document.getElementById('game-options-container');
    if (optionsContainer) {
      optionsContainer.innerHTML = '';
      mission.options.forEach((opt, optIdx) => {
        const charPrefix = String.fromCharCode(65 + optIdx); // A, B, C, D
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `
          <div class="option-prefix">${charPrefix}</div>
          <div>${opt.text}</div>
        `;
        btn.addEventListener('click', () => {
          this.handleGameAnswer(opt, btn);
        });
        optionsContainer.appendChild(btn);
      });
    }
  },

  updateGameStats() {
    const heartText = document.getElementById('game-hearts-text');
    if (heartText) {
      heartText.innerHTML = `${'❤️'.repeat(this.currentGameHearts)}${'🖤'.repeat(3 - this.currentGameHearts)}`;
    }

    const scoreText = document.getElementById('game-score-text');
    if (scoreText) {
      scoreText.textContent = `Skor: ${this.currentGameScore}`;
    }
  },

  handleGameAnswer(selectedOption, clickedBtn) {
    const mission = LearningData.gameMissions[this.currentGameMissionIndex];
    const feedbackCard = document.getElementById('game-feedback-panel');
    const feedbackTitle = document.getElementById('game-feedback-title');
    const feedbackText = document.getElementById('game-feedback-text');
    const feedbackActionBox = document.getElementById('game-feedback-action');

    // Disable all options
    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.disabled = true;
    });

    if (selectedOption.isCorrect) {
      // Correct!
      clickedBtn.classList.add('correct');
      SoundSynth.playCorrect();

      this.currentGameScore += 10;
      this.updateGameStats();

      // Save mission success
      StorageManager.updateMissionStatus(this.currentGameMissionIndex, true, this.currentGameScore);

      // Light up current dot instantly
      const currentDot = document.getElementById(`mission-dot-${this.currentGameMissionIndex}`);
      if (currentDot) currentDot.classList.add('completed');

      // Setup Correct Dialog
      if (feedbackCard) {
        feedbackCard.style.display = 'flex';
        feedbackCard.className = "card game-feedback-card active";
        feedbackCard.style.background = "#ecfdf5";
        feedbackCard.style.borderColor = "var(--color-accent)";
        
        if (feedbackTitle) {
          feedbackTitle.innerHTML = `<span class="feedback-icon">🎉</span> <strong>Tepat! Kamu berhasil membantu Aibo memahami cara kerja AI.</strong>`;
          feedbackTitle.style.color = "#065f46";
        }
        
        if (feedbackText) {
          feedbackText.innerHTML = `
            <p style="color: #047857; font-size: 0.95rem;">${mission.explanation}</p>
          `;
        }

        // Action button
        if (feedbackActionBox) {
          if (this.currentGameMissionIndex < 9) {
            feedbackActionBox.innerHTML = `
              <button class="btn btn-primary" id="game-btn-next-mission">Misi Berikutnya ➡️</button>
            `;
            document.getElementById('game-btn-next-mission').addEventListener('click', () => {
              this.loadMission(this.currentGameMissionIndex + 1);
            });
          } else {
            // Burst confetti instantly upon solving the 10th mission!
            Confetti.burst();
            
            feedbackActionBox.innerHTML = `
              <button class="btn btn-success" id="game-btn-finish">Selesaikan Semua Misi 🏆</button>
            `;
            document.getElementById('game-btn-finish').addEventListener('click', () => {
              SoundSynth.playBell();
              Confetti.burst(); // Celebration burst!
              this.showCustomAlert(
                "🏆 Selamat, Peneliti AI Cilik!",
                `Kamu berhasil menyelesaikan seluruh 10 Misi Aibo dan memahami dasar cara kerja AI dengan total skor ${this.currentGameScore}! Ayo uji pengetahuanmu di Latihan Soal untuk membuka sertifikat kelulusanmu!`,
                () => { this.switchView('dashboard'); }
              );
            });
          }
        }
      }

    } else {
      // Wrong!
      clickedBtn.classList.add('wrong');
      SoundSynth.playWrong();

      this.currentGameHearts--;
      this.updateGameStats();

      // Show correct answer option in green as hint
      document.querySelectorAll('.option-btn').forEach((btn, idx) => {
        const option = mission.options[idx];
        if (option.isCorrect) {
          btn.classList.add('correct');
        }
      });

      // Setup Wrong Dialog
      if (feedbackCard) {
        feedbackCard.style.display = 'flex';
        feedbackCard.className = "card game-feedback-card active";
        feedbackCard.style.background = "#fef2f2";
        feedbackCard.style.borderColor = "var(--color-danger)";

        if (feedbackTitle) {
          feedbackTitle.innerHTML = `<span class="feedback-icon">❌</span> <strong>Belum tepat. Yuk, periksa lagi bersama Aibo.</strong>`;
          feedbackTitle.style.color = "#991b1b";
        }

        if (feedbackText) {
          feedbackText.innerHTML = `
            <p style="color: #b91c1c; font-size: 0.95rem;"><strong>Petunjuk:</strong> ${mission.explanation}</p>
          `;
        }

        // Action button depends on remaining hearts
        if (feedbackActionBox) {
          if (this.currentGameHearts > 0) {
            feedbackActionBox.innerHTML = `
              <button class="btn btn-secondary" id="game-btn-retry-mission">Ulangi Pertanyaan ini 🔄</button>
            `;
            document.getElementById('game-btn-retry-mission').addEventListener('click', () => {
              this.loadMission(this.currentGameMissionIndex);
            });
          } else {
            feedbackActionBox.innerHTML = `
              <div style="display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; width: 100%;">
                <button class="btn btn-secondary" id="game-btn-failed-back" style="font-weight: bold; font-size: 0.85rem; padding: 10px 14px;">🏛️ Dashboard</button>
                <button class="btn btn-danger" id="game-btn-failed" style="font-weight: bold; font-size: 0.85rem; padding: 10px 14px;">Misi Gagal! Coba Dari Awal 🔁</button>
              </div>
            `;
            document.getElementById('game-btn-failed').addEventListener('click', () => {
              this.initGame(); // Reset everything
            });
            document.getElementById('game-btn-failed-back').addEventListener('click', () => {
              this.switchView('dashboard');
            });
          }
        }
      }
    }
  },

  /* ==========================================
     LATIHAN SOAL MODULE
     ========================================== */
  initLatihan() {
    this.currentQuizIndex = 0;
    this.quizAnswers = Array(10).fill(-1);
    this.quizCompleted = false;

    const quizScreen = document.getElementById('quiz-question-screen');
    const resultScreen = document.getElementById('quiz-result-screen');

    if (quizScreen) {
      quizScreen.style.display = 'flex';
      quizScreen.style.flexDirection = 'column';
    }
    if (resultScreen) resultScreen.style.display = 'none';

    this.loadQuizQuestion(0);
  },

  loadQuizQuestion(index) {
    this.currentQuizIndex = index;
    const item = LearningData.latihanSoal[index];

    // Progress Bar Fill
    const quizBar = document.getElementById('quiz-progress-fill');
    if (quizBar) {
      quizBar.style.width = `${((index + 1) / 10) * 100}%`;
    }

    const quizCount = document.getElementById('quiz-count-text');
    if (quizCount) {
      quizCount.textContent = `Pertanyaan ${index + 1} dari 10`;
    }

    // Set Question Title
    const questionText = document.getElementById('quiz-question-text');
    if (questionText) {
      questionText.innerHTML = `<span style="color: var(--color-primary); font-weight: bold;">Pertanyaan:</span> ${item.question}`;
    }

    // Reset Explanation Panel
    const explanationPanel = document.getElementById('quiz-explanation-panel');
    if (explanationPanel) explanationPanel.style.display = 'none';

    // Render Options List
    const optionsBox = document.getElementById('quiz-options-container');
    if (optionsBox) {
      optionsBox.innerHTML = '';
      item.options.forEach((opt, optIdx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.innerHTML = `
          <div class="option-prefix">${String.fromCharCode(65 + optIdx)}</div>
          <div>${opt}</div>
        `;
        
        btn.addEventListener('click', () => {
          this.handleQuizAnswerSelect(optIdx, btn);
        });
        optionsBox.appendChild(btn);
      });
    }

    // Setup Navigation Area
    const navFooter = document.getElementById('quiz-nav-footer');
    if (navFooter) {
      navFooter.innerHTML = '';
    }
  },

  handleQuizAnswerSelect(selectedIdx, clickedBtn) {
    const item = LearningData.latihanSoal[this.currentQuizIndex];
    this.quizAnswers[this.currentQuizIndex] = selectedIdx;

    // Highlight clicked button
    document.querySelectorAll('.quiz-option-btn').forEach((btn, idx) => {
      btn.disabled = true; // Block multiple clicks
      if (idx === selectedIdx) {
        if (selectedIdx === item.correctIndex) {
          btn.classList.add('correct');
        } else {
          btn.classList.add('wrong');
        }
      }
      // Highlight correct answer in green
      if (idx === item.correctIndex) {
        btn.classList.add('correct');
      }
    });

    // Sound effect
    if (selectedIdx === item.correctIndex) {
      SoundSynth.playCorrect();
    } else {
      SoundSynth.playWrong();
    }

    // Show Explanation Text Box
    const explanationPanel = document.getElementById('quiz-explanation-panel');
    if (explanationPanel) {
      explanationPanel.style.display = 'block';
      explanationPanel.innerHTML = `
        <h5 style="font-weight: 700; margin-bottom: 4px; color: ${selectedIdx === item.correctIndex ? 'var(--color-accent)' : 'var(--color-danger)'};">
          ${selectedIdx === item.correctIndex ? '✔️ Jawaban Tepat!' : '❌ Belum Tepat!'}
        </h5>
        <p>${item.explanation}</p>
      `;
    }

    // Navigation trigger (Next question or finish)
    const navFooter = document.getElementById('quiz-nav-footer');
    if (navFooter) {
      if (this.currentQuizIndex < 9) {
        navFooter.innerHTML = `
          <button class="btn btn-primary" id="quiz-btn-next">Pertanyaan Berikutnya ➡️</button>
        `;
        document.getElementById('quiz-btn-next').addEventListener('click', () => {
          this.loadQuizQuestion(this.currentQuizIndex + 1);
        });
      } else {
        navFooter.innerHTML = `
          <button class="btn btn-success" id="quiz-btn-submit">Selesai & Lihat Skor 📊</button>
        `;
        document.getElementById('quiz-btn-submit').addEventListener('click', () => {
          this.evaluateQuizResults();
        });
      }
    }
  },

  evaluateQuizResults() {
    let score = 0;
    LearningData.latihanSoal.forEach((item, index) => {
      if (this.quizAnswers[index] === item.correctIndex) {
        score += 10;
      }
    });

    const quizScreen = document.getElementById('quiz-question-screen');
    const resultScreen = document.getElementById('quiz-result-screen');

    if (quizScreen) quizScreen.style.display = 'none';
    if (resultScreen) {
      resultScreen.style.display = 'flex';
      
      const scoreVal = document.getElementById('quiz-score-value');
      if (scoreVal) scoreVal.innerHTML = `${score} <span>Skor</span>`;

      const resultTitle = document.getElementById('quiz-result-title');
      const resultMsg = document.getElementById('quiz-result-message');
      const resultActions = document.getElementById('quiz-result-actions');

      if (score >= 70) {
        // Latihan passed!
        StorageManager.updateLatihanStatus(true, score);
        SoundSynth.playBell();
        Confetti.burst();

        if (resultTitle) {
          resultTitle.innerHTML = `<span style="color: var(--color-accent);">🎉 Selamat! Kamu Lulus!</span>`;
        }
        if (resultMsg) {
          resultMsg.innerHTML = `
            <p>Skormu telah mencapai batas kelulusan minimal 70. Kamu sekarang resmi menjadi Peneliti AI Cilik berprestasi!</p>
            <p style="margin-top: 10px; font-weight: bold; color: var(--color-secondary);">Sertifikat kelulusanmu kini sudah siap dicetak di Dashboard!</p>
          `;
        }
        if (resultActions) {
          resultActions.innerHTML = `
            <button class="btn btn-primary" id="quiz-goto-dash">Ke Dashboard 🏛️</button>
            <button class="btn btn-success" id="quiz-goto-cert">Cetak Sertifikat 🎓</button>
          `;
          document.getElementById('quiz-goto-dash').addEventListener('click', () => this.switchView('dashboard'));
          document.getElementById('quiz-goto-cert').addEventListener('click', () => this.switchView('sertifikat'));
        }
      } else {
        // Latihan failed
        if (resultTitle) {
          resultTitle.innerHTML = `<span style="color: var(--color-danger);">💪 Nilaimu Belum Mencapai 70</span>`;
        }
        if (resultMsg) {
          resultMsg.innerHTML = `
            <p>Nilaimu belum mencapai batas kelulusan 70. Jangan patah semangat, ayo ulangi lagi agar lebih paham bersama Aibo!</p>
          `;
        }
        if (resultActions) {
          resultActions.innerHTML = `
            <button class="btn btn-danger" id="quiz-btn-retry-all">Ulangi Latihan Soal 🔄</button>
            <button class="btn btn-secondary" id="quiz-btn-goto-dash">Kembali ke Dashboard 🏠</button>
          `;
          document.getElementById('quiz-btn-retry-all').addEventListener('click', () => this.initLatihan());
          document.getElementById('quiz-btn-goto-dash').addEventListener('click', () => this.switchView('dashboard'));
        }
      }
    }
  },

  /* ==========================================
     SERTIFIKAT KELULUSAN RENDERER
     ========================================== */
  renderSertifikat() {
    const isEligible = StorageManager.isSertifikatEligible();
    const lockedBox = document.getElementById('cert-locked-panel');
    const certFrame = document.getElementById('certificate-render-frame');

    if (!isEligible) {
      if (lockedBox) {
        lockedBox.style.display = 'flex';
        // Build dynamic checklist of what's missing
        const progress = StorageManager.getProgress();
        const completedMissions = progress.game.filter(Boolean).length;
        
        let listHtml = '<ul style="text-align: left; margin: 16px auto; max-width: 400px; display: flex; flex-direction: column; gap: 8px;">';
        listHtml += `<li>${progress.materi ? '✔️' : '❌'} Selesaikan membaca Materi Pembelajaran</li>`;
        listHtml += `<li>${progress.simulasi ? '✔️' : '❌'} Selesaikan Lab Simulasi Kerja AI</li>`;
        listHtml += `<li>${completedMissions === 10 ? '✔️' : '❌'} Selesaikan 10 Misi Game (Selesai: ${completedMissions}/10)</li>`;
        listHtml += `<li>${progress.latihanScore >= 70 ? '✔️' : '❌'} Selesaikan Latihan Soal dengan skor minimal 70 (Skor tertinggi: ${progress.latihanScore})</li>`;
        listHtml += '</ul>';
        
        document.getElementById('cert-checklist-placeholder').innerHTML = listHtml;
      }
      if (certFrame) certFrame.style.display = 'none';
    } else {
      if (lockedBox) lockedBox.style.display = 'none';
      if (certFrame) {
        certFrame.style.display = 'block';
        
        const userInfo = StorageManager.getUserInfo();
        const studentName = document.getElementById('cert-rendered-name');
        const studentClass = document.getElementById('cert-rendered-class');

        if (studentName) studentName.textContent = userInfo.name;
        if (studentClass) studentClass.textContent = `Kelas ${userInfo.className} SD - Peneliti AI Cilik`;
      }
    }
  },

  /* ==========================================
     PENGATURAN MODULE
     ========================================== */
  renderSettings() {
    const settings = StorageManager.getSettings();

    const mSwitch = document.getElementById('setting-music');
    if (mSwitch) mSwitch.checked = settings.music;

    const sSwitch = document.getElementById('setting-sfx');
    if (sSwitch) sSwitch.checked = settings.sfx;

    const tSwitch = document.getElementById('setting-theme');
    if (tSwitch) tSwitch.checked = settings.theme === 'dark';

    const themeLabel = document.getElementById('setting-theme-text');
    if (themeLabel) {
      themeLabel.textContent = `Mode Aktif: ${settings.theme === 'dark' ? 'Gelap 🌙' : 'Terang ☀️'}`;
    }
  },

  /* ==========================================
     CUSTOM DIALOGS & OVERLAY ALERTS
     ========================================== */
  showCustomAlert(title, message, onOk) {
    const modal = document.getElementById('custom-modal-alert');
    const titleEl = document.getElementById('modal-alert-title');
    const msgEl = document.getElementById('modal-alert-msg');
    const btnOk = document.getElementById('modal-alert-btn-ok');

    if (!modal) return;

    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;

    modal.classList.add('active');

    const handleOk = () => {
      modal.classList.remove('active');
      btnOk.removeEventListener('click', handleOk);
      if (onOk) onOk();
    };

    btnOk.addEventListener('click', handleOk);
  },

  showCustomConfirm(title, message, onYes, onNo) {
    const modal = document.getElementById('custom-modal-confirm');
    const titleEl = document.getElementById('modal-confirm-title');
    const msgEl = document.getElementById('modal-confirm-msg');
    const btnYes = document.getElementById('modal-confirm-btn-yes');
    const btnNo = document.getElementById('modal-confirm-btn-no');

    if (!modal) return;

    if (titleEl) titleEl.textContent = title;
    if (msgEl) msgEl.textContent = message;

    modal.classList.add('active');

    const handleYes = () => {
      modal.classList.remove('active');
      btnYes.removeEventListener('click', handleYes);
      btnNo.removeEventListener('click', handleNo);
      if (onYes) onYes();
    };

    const handleNo = () => {
      modal.classList.remove('active');
      btnYes.removeEventListener('click', handleYes);
      btnNo.removeEventListener('click', handleNo);
      if (onNo) onNo();
    };

    btnYes.addEventListener('click', handleYes);
    btnNo.addEventListener('click', handleNo);
  }
};

// Start application when fully loaded
window.addEventListener('DOMContentLoaded', () => {
  App.init();
});
