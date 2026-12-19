
    /* ============================================================
       DON'T DIE - Web Audio Procedural Sound Engine
       ============================================================ */
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    let audioCtx = null;
    let isAudioMuted = false; // Sound starts with the first game interaction.

    function initAudio() {
      if (isAudioMuted) return;
      if (!audioCtx) {
        audioCtx = new AudioContext();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
    }

    function toggleAudioMute() {
      isAudioMuted = !isAudioMuted;
      const btn = document.getElementById('btn-sound-toggle');
      if (btn) btn.textContent = isAudioMuted ? '🔇' : '🔊';
      if (!isAudioMuted) {
        if (!audioCtx) audioCtx = new AudioContext();
        if (audioCtx.state === 'suspended') audioCtx.resume();
      }
    }

    function playSound(type) {
      if (isAudioMuted || !audioCtx) return;
      try {
        const now = audioCtx.currentTime;
        if (type === 'jump') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(140, now);
          osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
          gain.gain.setValueAtTime(0.2, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.15);
        } else if (type === 'doublejump') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(320, now);
          osc.frequency.exponentialRampToValueAtTime(680, now + 0.16);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.16);
        } else if (type === 'triplejump') {
          [523, 659, 784].forEach((freq, idx) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + idx * 0.05);
            gain.gain.setValueAtTime(0.18, now + idx * 0.05);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.05 + 0.18);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + idx * 0.05);
            osc.stop(now + idx * 0.05 + 0.18);
          });
        } else if (type === 'spacewalk_float') {
          [440, 554, 659].forEach(freq => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now);
            osc.stop(now + 0.6);
          });
        } else if (type === 'sniper_pow') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(1200, now);
          osc.frequency.exponentialRampToValueAtTime(60, now + 0.22);
          gain.gain.setValueAtTime(0.6, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.25);
        } else if (type === 'laser_charge') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(110, now);
          osc.frequency.exponentialRampToValueAtTime(800, now + 0.85);
          gain.gain.setValueAtTime(0.3, now);
          gain.gain.linearRampToValueAtTime(0.5, now + 0.85);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.95);
        } else if (type === 'laser_blast') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(260, now);
          osc.frequency.exponentialRampToValueAtTime(40, now + 0.5);
          gain.gain.setValueAtTime(0.7, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.55);
        } else if (type === 'troll_buzz') {
          const osc1 = audioCtx.createOscillator();
          const osc2 = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc1.type = 'sawtooth';
          osc2.type = 'sawtooth';
          osc1.frequency.setValueAtTime(140, now);
          osc2.frequency.setValueAtTime(195, now);
          gain.gain.setValueAtTime(0.28, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
          osc1.connect(gain);
          osc2.connect(gain);
          gain.connect(audioCtx.destination);
          osc1.start(now);
          osc2.start(now);
          osc1.stop(now + 0.25);
          osc2.stop(now + 0.25);
        } else if (type === 'coin_hiss') {
          const bufferSize = audioCtx.sampleRate * 0.2;
          const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.05));
          }
          const noise = audioCtx.createBufferSource();
          noise.buffer = buffer;
          const filter = audioCtx.createBiquadFilter();
          filter.type = 'bandpass';
          filter.frequency.setValueAtTime(2400, now);
          const gain = audioCtx.createGain();
          gain.gain.setValueAtTime(0.4, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
          noise.connect(filter);
          filter.connect(gain);
          gain.connect(audioCtx.destination);
          noise.start(now);
        } else if (type === 'platform_tick') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'square';
          osc.frequency.setValueAtTime(400, now);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.04);
        } else if (type === 'grenade_tick') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(750, now);
          gain.gain.setValueAtTime(0.15, now);
          gain.gain.exponentialRampToValueAtTime(0.01, now + 0.04);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.04);
        } else if (type === 'explosion') {
          const bufferSize = audioCtx.sampleRate * 0.45;
          const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
          const data = buffer.getChannelData(0);
          for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audioCtx.sampleRate * 0.09));
          }
          const noise = audioCtx.createBufferSource();
          noise.buffer = buffer;
          const filter = audioCtx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(900, now);
          filter.frequency.linearRampToValueAtTime(40, now + 0.4);
          const gain = audioCtx.createGain();
          gain.gain.setValueAtTime(0.6, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
          noise.connect(filter);
          filter.connect(gain);
          gain.connect(audioCtx.destination);
          noise.start(now);
        } else if (type === 'coin') {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(987, now);
          osc.frequency.setValueAtTime(1318, now + 0.08);
          gain.gain.setValueAtTime(0.22, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(now);
          osc.stop(now + 0.28);
        }
      } catch (e) {}
    }

    /* ============================================================
       DEATH CAUSES
       ============================================================ */
    const DEATH_MESSAGES = [
      "Don't worry, you did nothing wrong. How does that make you feel?",
      "That coin can't be trusted.",
      "The Green Space Laser granted you mercy from your doomed existence.",
      "SPLAT! Space Walk accelerated you sideways into the wall at Mach 5.",
      "POW! Sniper bullet from out of the blue. You stood still for 3.5 seconds.",
      "The fake coin sprouted teeth and chased you down!",
      "The feeble platform broke under your feet. You lingered for more than 0.5 seconds.",
      "The trapdoor rotated 90 degrees and dumped you into the abyss.",
      "That wasn't a trampoline. That was an explosive landmine. Boom.",
      "A surprise pineapple (grenade) bounced into your lap. KABOOM!",
      "The 16-ton ACME anvil had your exact name and address on it.",
      "Impaled. The rising spikes send their regards.",
      "Gravity works. You just tested it thoroughly.",
      "Skill issue #404: Survival instincts not found.",
      "Out of nowhere: POW! The sniper gives zero warnings.",
      "The floor was literally spikes and you decided to take a nap."
    ];

    /* ============================================================
       GAME ENGINE & STATE
       ============================================================ */
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    const deathScreenEl = document.getElementById('death-screen');
    const startScreenEl = document.getElementById('start-screen');
    const pauseScreenEl = document.getElementById('pause-screen');
    const trollToastEl = document.getElementById('pause-troll-toast');
    const doomedBannerEl = document.getElementById('doomed-banner');
    const hudCoinsBox = document.getElementById('hud-coins-box');
    const hudCoinsVal = document.getElementById('hud-val-coins');
    const hudSpaceWalkEl = document.getElementById('hud-val-spacewalk');

    const W = canvas.width;
    const H = canvas.height;

    let gameState = 'start';
    let scoreHeight = 0;
    let bestHeight = parseInt(localStorage.getItem('dontdie_best_height') || '0', 10);
    let deathsCount = parseInt(localStorage.getItem('dontdie_deaths') || '0', 10);
    let coinsCollected = 0;
    let totalCoinsCollected = 0;
    let tripleJumpTimer = 0;
    let deathScreenTimeout = null;
    let tripleJumpToastTimeout = null;

    document.getElementById('hud-val-best').innerText = `${bestHeight}m`;
    document.getElementById('hud-val-deaths').innerText = deathsCount;

    const keys = { left: false, right: false, up: false };

    // Player Ball
    const player = {
      x: W / 2,
      y: H - 110,
      radius: 16,
      vx: 0,
      vy: 0,
      speed: 0.34,         // Reduced by 20% (was 0.42) for smooth, non-twitchy steering
      friction: 0.84,      // Smooth, responsive stopping
      baseGravity: 0.30,   // Floaty, forgiving gravity
      gravity: 0.30,
      jumpForce: -8.2,     // Elegant jump arc with plenty of reaction/steering time
      grounded: false,
      maxJumps: 2,
      jumpsLeft: 2,
      scaleX: 1,
      scaleY: 1,
      lookDir: 0,
      // Anti-camp
      lastX: W / 2,
      lastY: H - 110,
      idleTimer: 0,
      maxIdleTime: 3.6,
      // Space Walk powerup / Abduction
      spaceWalkActive: false,
      spaceWalkTimer: 0,
      abducted: false,
      abductDir: 1, // -1 left, 1 right
      reset(startX, startY) {
        this.x = startX;
        this.y = startY;
        this.vx = 0;
        this.vy = 0;
        this.gravity = this.baseGravity;
        this.grounded = false;
        this.maxJumps = tripleJumpTimer > 0 ? 3 : 2;
        this.jumpsLeft = this.maxJumps;
        this.scaleX = 1;
        this.scaleY = 1;
        this.idleTimer = 0;
        this.spaceWalkActive = false;
        this.spaceWalkTimer = 0;
        this.abducted = false;
        this.abductDir = 1;
        this.lastX = startX;
        this.lastY = startY;
      }
    };

    // Camera & Level
    let cameraY = 0;
    let maxPlayerY = H - 140;
    let spikeY = H + 400;
    let spikeSpeed = 0.20;
    let spikeDelay = 3.0;

    // Entities
    let platforms = [];
    let items = [];
    let particles = [];
    let hazards = [];
    let grenades = [];
    let grenadeTimer = 0;
    let nextGrenadeTime = 8.0;
    let screenShake = 0;
    let sniperBulletTrail = null;

    // Doomed / Green Space Laser System
    let doomedTimer = 0;
    let spaceLaserSequence = null;

    // Secret Fate Coin Flip (50% chance of assassination once you pass 100m with < 20 coins)
    // "Don't worry, you did nothing wrong. How does that make you feel?"
    let fateDoomed = false;
    let fateTriggered = false;

    /* ============================================================
       TROLL PAUSE SYSTEM (50% Chance)
       ============================================================ */
    let toastTimeout = null;

    function showTrollToast(msg) {
      trollToastEl.innerText = msg;
      trollToastEl.classList.add('show');
      if (toastTimeout) clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        trollToastEl.classList.remove('show');
      }, 2200);
    }

    function handlePauseClick() {
      initAudio();
      if (gameState === 'start' || gameState === 'dead') return;

      if (gameState === 'paused') {
        resumeGame();
        return;
      }

      const works = Math.random() < 0.50;
      if (works) {
        gameState = 'paused';
        pauseScreenEl.style.display = 'flex';
      } else {
        playSound('troll_buzz');
        showTrollToast("Life doesn't have a pause button. KEEP RUNNING!");
      }
    }

    function resumeGame() {
      if (gameState === 'paused') {
        pauseScreenEl.style.display = 'none';
        gameState = 'playing';
      }
    }

    /* ============================================================
       PROCEDURAL LEVEL GENERATION
       ============================================================ */
    let highestGeneratedY = H - 80;
    let lastPlatX = W / 2 - 40;
    let lastPlatW = 85;

    function resetWorld() {
      scoreHeight = 0;
      coinsCollected = 0;
      totalCoinsCollected = 0;
      tripleJumpTimer = 0;
      highestGeneratedY = H - 80;
      lastPlatX = W / 2 - 40;
      lastPlatW = 85;
      // Ball at bottom 76%: gives generous view ahead to see falling anvils & platforms!
      cameraY = (H - 110) - H * 0.76;
      maxPlayerY = H - 140;
      spikeY = H + 400; // Spikes start 400px below screen, giving safe spawn breathing room
      spikeSpeed = 0.20; // Slower, steady spike pressure
      spikeDelay = 3.0; // Spikes remain dormant for 3 seconds at spawn
      platforms = [];
      items = [];
      hazards = [];
      grenades = [];
      grenadeTimer = 0;
      nextGrenadeTime = 7.0 + Math.random() * 6.0;
      particles = [];
      screenShake = 0;
      sniperBulletTrail = null;
      doomedTimer = 0;
      spaceLaserSequence = null;
      doomedBannerEl.style.display = 'none';
      hudSpaceWalkEl.style.display = 'none';

      // Secret Fate Coin Flip (50% chance safe, 50% cursed by fate if scoreHeight >= 200 & coins < 20)
      fateDoomed = Math.random() < 0.50;
      fateTriggered = false;

      updateCoinsHUD();

      // Safe full-width starting ground (no side gaps to fall through!)
      platforms.push({
        x: 0,
        y: H - 80,
        w: W,
        h: 24,
        type: 'solid',
        color: '#4b6584',
        rotAngle: 0
      });

      // Spawn initial platforms upwards
      for (let y = H - 160; y > -H * 2; y -= Math.floor(Math.random() * 25 + 75)) {
        spawnPlatformRow(y);
      }

      player.reset(W / 2, H - 110);
    }

    // Update Coins HUD (cleanly updates text without glitched DOM reflow)
    function updateCoinsHUD() {
      if (hudCoinsVal) {
        hudCoinsVal.innerText = coinsCollected;
      }
      if (hudCoinsBox) {
        hudCoinsBox.classList.remove('boosted');
      }
    }

    function spawnPlatformRow(y) {
      highestGeneratedY = Math.min(highestGeneratedY, y);
      const platWidth = Math.floor(Math.random() * 35 + 75);

      const minX = Math.max(25, lastPlatX - 130);
      const maxX = Math.min(W - platWidth - 25, lastPlatX + 130);
      const platX = Math.floor(Math.random() * (maxX - minX + 1) + minX);

      lastPlatX = platX;
      lastPlatW = platWidth;

      const roll = Math.random();
      let type = 'solid';
      let color = '#3867d6';
      const approxHeight = Math.floor((H - 140 - y) / 18);

      // First few platforms above ground are ALWAYS guaranteed safe solid platforms
      if (approxHeight > 5) {
        if (roll < 0.20) {
          type = 'feeble';
          color = '#eb3b5a';
        } else if (roll < 0.30) {
          type = 'rotating';
          color = '#3867d6'; // Looks identical to safe platforms!
        } else if (roll < 0.44) {
          if (approxHeight >= 40 && Math.random() < 0.30) {
            type = 'mine_spring';
            color = '#20bf6b';
          } else {
            type = 'spring';
            color = '#20bf6b';
          }
        }
      }

      platforms.push({
        x: platX,
        y: y,
        w: platWidth,
        h: 16,
        type: type,
        color: color,
        triggered: false,
        collapseTimer: 0.5, // 0.5 second stand time!
        collapsed: false,
        dropVy: 0,
        // Rotating trapdoor properties (0.5s stand timer, lever pivot)
        rotState: 'closed',
        rotTimer: 0.5,
        rotAngle: 0,
        openTimer: 1.0,
        blinkAnim: 0
      });

      // 45% chance for Coin or Space Walk
      if (Math.random() < 0.45 && type !== 'feeble') {
        const itemRoll = Math.random();
        if (itemRoll < 0.18 && approxHeight > 15) {
          // Space Walk orb
          items.push({
            x: platX + platWidth / 2,
            y: y - 22,
            radius: 13,
            type: 'space_walk',
            anim: Math.random() * Math.PI
          });
        } else {
          // USER REQUEST: Defective coins ONLY 2% OF THE TIME! (98% safe)
          const isTroll = (approxHeight > 10) && (Math.random() < 0.02);
          items.push({
            x: platX + platWidth / 2,
            y: y - 18,
            radius: 11,
            type: isTroll ? 'troll_coin' : 'real_coin',
            anim: Math.random() * Math.PI,
            stalkTimer: 0,
            lunging: false,
            falling: false,
            vx: 0,
            vy: 0
          });
        }
      }

      // Overhead anvil hazard (only spawns after climbing out of spawn area)
      if (Math.random() < 0.16 && approxHeight > 12) {
        hazards.push({
          x: platX + platWidth / 2,
          y: y - 260,
          w: 36,
          h: 28,
          type: 'falling_anvil',
          vy: 0,
          delay: 0,
          wobble: 0,
          triggered: false,
          triggerX: platX + platWidth / 2,
          triggerY: y
        });
      }
    }

    function spawnSurpriseGrenade() {
      const fromLeft = Math.random() < 0.5;
      const startX = fromLeft ? -20 : W + 20;
      const startY = player.y - Math.random() * 200 - 150;
      const vx = fromLeft ? (Math.random() * 2.0 + 1.2) : -(Math.random() * 2.0 + 1.2);
      const vy = -(Math.random() * 2.2 + 0.8);

      grenades.push({
        x: startX,
        y: startY,
        vx: vx,
        vy: vy,
        radius: 10,
        fuse: 2.5,
        tickTimer: 0,
        rotation: 0
      });
    }

    /* ============================================================
       PARTICLES
       ============================================================ */
    function createDebris(x, y, count = 25, color = '#fed330') {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const spd = Math.random() * 8 + 2;
        particles.push({
          x: x,
          y: y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd - 3,
          radius: Math.random() * 4 + 2,
          color: color,
          alpha: 1,
          decay: Math.random() * 0.03 + 0.015
        });
      }
    }

    /* ============================================================
       DEATH HANDLER
       ============================================================ */
    function triggerDeath(reason) {
      if (gameState !== 'playing') return;
      gameState = 'dead';
      deathsCount++;
      localStorage.setItem('dontdie_deaths', deathsCount);
      document.getElementById('hud-val-deaths').innerText = deathsCount;

      doomedBannerEl.style.display = 'none';
      hudSpaceWalkEl.style.display = 'none';

      playSound('explosion');
      createDebris(player.x, player.y, 40, '#fed330');
      createDebris(player.x, player.y, 25, '#ff4757');
      screenShake = 22;

      if (scoreHeight > bestHeight) {
        bestHeight = scoreHeight;
        localStorage.setItem('dontdie_best_height', bestHeight);
        document.getElementById('hud-val-best').innerText = `${bestHeight}m`;
      }

      const msg = reason || DEATH_MESSAGES[Math.floor(Math.random() * DEATH_MESSAGES.length)];
      document.getElementById('death-reason-text').innerText = `"${msg}"`;
      document.getElementById('death-stat-height').innerText = `${scoreHeight}m`;
      document.getElementById('death-stat-best').innerText = `${bestHeight}m`;

      if (deathScreenTimeout) clearTimeout(deathScreenTimeout);
      deathScreenTimeout = setTimeout(() => {
        if (gameState === 'dead') {
          deathScreenEl.style.display = 'flex';
        }
      }, 400);
    }

    /* ============================================================
       INPUT EVENT LISTENERS
       ============================================================ */
    window.addEventListener('keydown', (e) => {
      initAudio();
      if (e.code === 'KeyP' || e.code === 'Escape') {
        handlePauseClick();
        return;
      }

      if (gameState === 'paused' && (e.code === 'Space' || e.code === 'KeyP')) {
        resumeGame();
        return;
      }

      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = true;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        if (!keys.up) {
          if (gameState === 'playing') {
            doJump();
          } else if (gameState === 'start') {
            startGame();
          } else if (gameState === 'dead' && e.code === 'Space') {
            // USER REQUEST: Only clicking or SPACE to restart! Never Arrow keys/W so players don't miss why they died
            restartGame();
          }
        }
        keys.up = true;
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keys.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keys.right = false;
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') keys.up = false;
    });

    // Touch controls
    const btnLeft = document.getElementById('btn-left');
    const btnRight = document.getElementById('btn-right');
    const btnJump = document.getElementById('btn-jump');

    const handleTouch = (elem, pressAction, releaseAction) => {
      elem.addEventListener('touchstart', (e) => {
        e.preventDefault();
        initAudio();
        pressAction();
      });
      elem.addEventListener('touchend', (e) => {
        e.preventDefault();
        releaseAction();
      });
    };

    handleTouch(btnLeft, () => { keys.left = true; }, () => { keys.left = false; });
    handleTouch(btnRight, () => { keys.right = true; }, () => { keys.right = false; });
    handleTouch(btnJump, () => {
      if (gameState === 'playing') doJump();
      else if (gameState === 'start') startGame();
      else if (gameState === 'paused') resumeGame();
      // When dead, player taps TRY AGAIN button to avoid accidental respawn
    }, () => {});

    function doJump() {
      if (player.jumpsLeft > 0) {
        if (player.spaceWalkActive) {
          playSound('spacewalk_float');
          player.vy = -7.5;
        } else if (player.jumpsLeft === player.maxJumps) {
          playSound('jump');
          player.scaleY = 1.35;
          player.scaleX = 0.75;
          player.vy = player.jumpForce;
        } else if (player.jumpsLeft === 1 && player.maxJumps === 3) {
          playSound('triplejump');
          player.scaleY = 1.5;
          player.scaleX = 0.65;
          createDebris(player.x, player.y + 10, 14, '#ffd700');
          createDebris(player.x, player.y + 10, 10, '#00f0ff');
          player.vy = player.jumpForce;
        } else {
          playSound('doublejump');
          player.scaleY = 1.4;
          player.scaleX = 0.7;
          createDebris(player.x, player.y + 10, 8, '#00f0ff');
          player.vy = player.jumpForce;
        }
        player.jumpsLeft--;
        player.grounded = false;
      }
    }

    function startGame() {
      initAudio();
      if (deathScreenTimeout) clearTimeout(deathScreenTimeout);
      startScreenEl.style.display = 'none';
      deathScreenEl.style.display = 'none';
      pauseScreenEl.style.display = 'none';
      resetWorld();
      gameState = 'playing';
    }

    function restartGame() {
      initAudio();
      if (deathScreenTimeout) clearTimeout(deathScreenTimeout);
      deathScreenEl.style.display = 'none';
      pauseScreenEl.style.display = 'none';
      resetWorld();
      gameState = 'playing';
    }

    /* ============================================================
       MAIN UPDATE LOOP
       ============================================================ */
    function update(dt) {
      if (gameState === 'paused') return;

      if (gameState !== 'playing') {
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.25;
          p.alpha -= p.decay;
          if (p.alpha <= 0) particles.splice(i, 1);
        }
        return;
      }

      // ============================================================
      // USER REQUEST: FAKE SPACE WALK SLAMS YOU INTO THE WALL -> SPLAT!
      // ============================================================
      if (player.abducted) {
        player.vx = player.abductDir * 28; // Pulled violently sideways!
        player.x += player.vx;
        player.vy = 0;
        screenShake = 18;
        createDebris(player.x, player.y, 8, '#00f0ff');

        const hitLeft = (player.abductDir === -1 && player.x - player.radius <= 0);
        const hitRight = (player.abductDir === 1 && player.x + player.radius >= W);

        if (hitLeft || hitRight) {
          player.x = hitLeft ? player.radius : (W - player.radius);
          player.scaleX = 0.2; // Flattened pancake against wall
          player.scaleY = 2.2;
          playSound('explosion');
          screenShake = 28;
          createDebris(player.x, player.y, 45, '#00f0ff');
          createDebris(player.x, player.y, 35, '#ff4757');
          createDebris(player.x, player.y, 25, '#ffffff');
          triggerDeath("SPLAT! Space Walk accelerated you sideways into the wall at Mach 5.");
          return;
        }
        return; // Don't run normal physics/controls while being abducted
      } else if (player.spaceWalkActive) {
        player.spaceWalkTimer -= dt;
        hudSpaceWalkEl.style.display = 'inline-block';
        hudSpaceWalkEl.innerHTML = `🌌 <b>${player.spaceWalkTimer.toFixed(1)}s</b>`;
        player.gravity = 0.04;

        // USER REQUEST: Hold UP/Jump to fly straight to the sky!
        if (keys.up) {
          player.vy -= 0.65;
          if (player.vy < -7.5) player.vy = -7.5;
        } else {
          player.vy *= 0.94; // Floaty zero-gravity drift
        }

        if (player.spaceWalkTimer <= 0) {
          player.spaceWalkActive = false;
          player.gravity = player.baseGravity;
          hudSpaceWalkEl.style.display = 'none';
          playSound('troll_buzz');
        }
      }

      // Horizontal controls
      if (keys.left) {
        player.vx -= player.speed;
        player.lookDir = -1;
      }
      if (keys.right) {
        player.vx += player.speed;
        player.lookDir = 1;
      }
      player.vx *= player.friction;
      player.x += player.vx;

      // Screen boundaries
      if (player.x - player.radius < 0) {
        player.x = player.radius;
        player.vx = -player.vx * 0.4;
      }
      if (player.x + player.radius > W) {
        player.x = W - player.radius;
        player.vx = -player.vx * 0.4;
      }

      // Gravity
      player.vy += player.gravity;
      player.y += player.vy;

      // Platform collision & Logic
      let standingPlat = null;
      player.grounded = false;

      for (let plat of platforms) {
        plat.blinkAnim = (plat.blinkAnim || 0) + 0.1;

        // FEEBLE PLATFORM (Holds for 0.5s then collapses)
        if (plat.type === 'feeble') {
          if (plat.triggered && !plat.collapsed) {
            plat.collapseTimer -= dt;
            if (plat.collapseTimer <= 0) {
              plat.collapsed = true;
              playSound('troll');
              createDebris(plat.x + plat.w / 2, plat.y, 14, '#eb3b5a');
              screenShake = 14;

              // USER REQUEST: Chain reaction! When the first red platform breaks,
              // ALL other red platforms visible on screen break as well (regardless of whether stepped on or not)!
              for (let other of platforms) {
                if (other !== plat && other.type === 'feeble' && !other.collapsed) {
                  if (other.y - cameraY >= -100 && other.y - cameraY <= H + 50) {
                    other.collapsed = true;
                    other.dropVy = 0.5;
                    createDebris(other.x + other.w / 2, other.y, 14, '#eb3b5a');
                  }
                }
              }
            }
          }
          if (plat.collapsed) {
            plat.dropVy += 0.5;
            plat.y += plat.dropVy;
            continue;
          }
        }

        // Landing collision check
        if (
          player.vy > 0 &&
          player.y + player.radius >= plat.y &&
          player.y - player.radius < plat.y + 12 &&
          player.x + player.radius * 0.6 >= plat.x &&
          player.x - player.radius * 0.6 <= plat.x + plat.w &&
          (plat.rotAngle || 0) < 0.12
        ) {
          if (plat.type === 'feeble') {
            if (!plat.triggered) {
              plat.triggered = true;
              playSound('platform_tick');
            }
            player.y = plat.y - player.radius;
            player.vy = 0;
            player.grounded = true;
            standingPlat = plat;
            player.jumpsLeft = player.maxJumps;
          } else if (plat.type === 'rotating') {
            player.y = plat.y - player.radius;
            player.vy = 0;
            player.grounded = true;
            standingPlat = plat;
            player.jumpsLeft = player.maxJumps;
          } else if (plat.type === 'mine_spring' || plat.type === 'spring') {
            player.y = plat.y - player.radius;
            player.vy = 0;
            player.grounded = true;
            standingPlat = plat;
            player.jumpsLeft = player.maxJumps;

            // USER REQUEST: Only the small center trampoline area (pad) triggers jump or explosion!
            const padCx = plat.x + plat.w / 2;
            const onPad = Math.abs(player.x - padCx) < 15;

            if (onPad) {
              if (plat.type === 'mine_spring') {
                playSound('explosion');
                createDebris(padCx, plat.y - 4, 35, '#ff4757');
                createDebris(padCx, plat.y - 4, 25, '#ffa502');
                triggerDeath("That wasn't a trampoline. That was an explosive landmine. Boom.");
                return;
              } else {
                player.vy = -12.5;
                player.scaleY = 1.6;
                player.scaleX = 0.6;
                playSound('jump');
                createDebris(padCx, plat.y - 4, 15, '#20bf6b');
                player.grounded = false;
                standingPlat = null;
              }
            }
          } else {
            player.y = plat.y - player.radius;
            player.vy = 0;
            player.grounded = true;
            standingPlat = plat;
            player.jumpsLeft = player.maxJumps;
          }
        }

        // ============================================================
        // USER REQUEST: ROTATING LEVER PLATFORM (0.5s stand timer, pivots down, drops you, then resets)
        // ============================================================
        if (plat.type === 'rotating') {
          if (!plat.rotState) {
            plat.rotState = 'closed';
            plat.rotTimer = 0.5;
            plat.rotAngle = 0;
            plat.openTimer = 1.0;
          }

          if (plat.rotState === 'closed') {
            const isPlayerStandingOnIt = (standingPlat === plat);
            if (isPlayerStandingOnIt) {
              plat.rotTimer -= dt;
              if (plat.rotTimer <= 0.22 && plat.rotTimer > 0) {
                // Subtle warning shudder before drop
                plat.rotAngle = Math.sin(Date.now() / 25) * 0.05;
              }
              if (plat.rotTimer <= 0) {
                plat.rotState = 'opening';
                plat.rotAngle = 0.06;
                playSound('platform_tick');
              }
            } else {
              // Hopped off before 0.5s: timer resets!
              plat.rotTimer = 0.5;
              plat.rotAngle = 0;
            }
          } else if (plat.rotState === 'opening') {
            plat.rotAngle += dt * 8.5; // Swings down rapidly like a trapdoor lever!
            if (plat.rotAngle >= Math.PI * 0.48) {
              plat.rotAngle = Math.PI * 0.48; // Almost straight down (~86 degrees)
              plat.rotState = 'open';
              plat.openTimer = 1.0; // Hangs open for 1 second!
            }
          } else if (plat.rotState === 'open') {
            plat.openTimer -= dt;
            if (plat.openTimer <= 0) {
              plat.rotState = 'closing';
            }
          } else if (plat.rotState === 'closing') {
            plat.rotAngle -= dt * 6.0; // Swings back up smoothly
            if (plat.rotAngle <= 0) {
              plat.rotAngle = 0;
              plat.rotState = 'closed';
              plat.rotTimer = 0.5; // Ready to trigger again if jumped on!
              plat.openTimer = 1.0;
            }
          }
        }
      }

      // USER REQUEST: If player walks into the small center pad on a spring/mine platform, trigger it!
      if (standingPlat && (standingPlat.type === 'mine_spring' || standingPlat.type === 'spring')) {
        const padCx = standingPlat.x + standingPlat.w / 2;
        const onPad = Math.abs(player.x - padCx) < 15;
        if (onPad) {
          if (standingPlat.type === 'mine_spring') {
            playSound('explosion');
            createDebris(padCx, standingPlat.y - 4, 35, '#ff4757');
            createDebris(padCx, standingPlat.y - 4, 25, '#ffa502');
            triggerDeath("That wasn't a trampoline. That was an explosive landmine. Boom.");
            return;
          } else {
            player.vy = -12.5;
            player.scaleY = 1.6;
            player.scaleX = 0.6;
            playSound('jump');
            createDebris(padCx, standingPlat.y - 4, 15, '#20bf6b');
            player.grounded = false;
            standingPlat = null;
          }
        }
      }

      // Triple Jump timer countdown (USER REQUEST: lasts 10 seconds, ring around ball indicates active status)
      if (tripleJumpTimer > 0) {
        tripleJumpTimer -= dt;
        player.maxJumps = 3;
        if (tripleJumpTimer <= 0) {
          tripleJumpTimer = 0;
          player.maxJumps = 2;
          player.jumpsLeft = Math.min(player.jumpsLeft, 2);
          playSound('troll_buzz');
        }
      }

      // Squishy recovery
      player.scaleX += (1 - player.scaleX) * 0.15;
      player.scaleY += (1 - player.scaleY) * 0.15;

      // Track height progress
      if (player.y < maxPlayerY) {
        maxPlayerY = player.y;
        scoreHeight = Math.max(scoreHeight, Math.floor((H - 140 - maxPlayerY) / 18));
        document.getElementById('hud-val-height').innerText = `${scoreHeight}m`;
      }

      // Camera keeps player at the bottom 76% of the screen
      // Gives panoramic view ahead to see falling anvils & platforms, while spikes lurk beneath
      const targetCamY = player.y - H * 0.76;
      cameraY += (targetCamY - cameraY) * 0.08;

      // Spawn ahead
      while (highestGeneratedY > cameraY - H) {
        spawnPlatformRow(highestGeneratedY - Math.floor(Math.random() * 25 + 75));
      }

      // Rising spikes with 3.0s spawn grace period and steady, controllable speed
      if (spikeDelay > 0) {
        spikeDelay -= dt;
      } else {
        spikeSpeed = 0.20 + Math.min(1.0, scoreHeight * 0.0035);
        spikeY -= spikeSpeed;
      }

      // Touching true spikes = DEATH
      if (player.y + player.radius >= spikeY) {
        triggerDeath("Impaled by the rising spikes. Move faster!");
        return;
      }

      // ============================================================
      // SECRET FATE COIN FLIP ASSASSINATION
      // Decided silently at game start: if cursed, you die once you pass 200m with < 20 coins!
      // "Don't worry, you did nothing wrong. How does that make you feel?"
      // ============================================================
      if (fateDoomed && !fateTriggered && !player.abducted && scoreHeight >= 200 && totalCoinsCollected < 20) {
        fateTriggered = true;
        sniperBulletTrail = {
          startX: (Math.random() < 0.5) ? -60 : W + 60,
          startY: player.y - 40 - Math.random() * 60,
          endX: player.x,
          endY: player.y,
          alpha: 1.0
        };
        playSound('sniper_pow');
        triggerDeath("Don't worry, you did nothing wrong. How does that make you feel?");
        return;
      }

      // ZERO-WARNING SNIPER
      const distFromLastPos = Math.hypot(player.x - player.lastX, player.y - player.lastY);
      if (distFromLastPos < 15 && !player.spaceWalkActive) {
        player.idleTimer += dt;
        if (player.idleTimer >= player.maxIdleTime) {
          sniperBulletTrail = {
            startX: (Math.random() < 0.5) ? -50 : W + 50,
            startY: player.y - 120,
            endX: player.x,
            endY: player.y,
            alpha: 1.0
          };
          playSound('sniper_pow');
          triggerDeath("POW! Sniper bullet from out of the blue. You stood still for 3.5 seconds.");
          return;
        }
      } else {
        player.idleTimer = 0;
        player.lastX = player.x;
        player.lastY = player.y;
      }

      if (sniperBulletTrail) {
        sniperBulletTrail.alpha -= 0.08;
        if (sniperBulletTrail.alpha <= 0) sniperBulletTrail = null;
      }

      // DOOMED DETECTOR & GREEN SPACE LASER
      // USER REQUEST: If player has Triple Jump, the green space laser does NOT come!
      if (player.grounded && !spaceLaserSequence && !player.spaceWalkActive && tripleJumpTimer <= 0) {
        let maxVerticalJump = player.maxJumps === 3 ? 245 : 190;
        let maxHorizontalJump = 210;

        let hasReachablePlatform = false;
        for (let plat of platforms) {
          if (plat.y < player.y && (!plat.collapsed)) {
            const dy = player.y - plat.y;
            const dx = Math.abs(player.x - (plat.x + plat.w / 2));
            if (dy <= maxVerticalJump && dx <= maxHorizontalJump) {
              hasReachablePlatform = true;
              break;
            }
          }
        }

        if (!hasReachablePlatform) {
          doomedTimer += dt;
          if (doomedTimer > 0.8) {
            spaceLaserSequence = {
              state: 'charging',
              timer: 0,
              targetX: player.x,
              targetY: player.y
            };
            doomedBannerEl.style.display = 'block';
            playSound('laser_charge');
          }
        } else {
          doomedTimer = 0;
        }
      }

      if (spaceLaserSequence) {
        spaceLaserSequence.timer += dt;
        spaceLaserSequence.targetX = player.x;
        spaceLaserSequence.targetY = player.y;

        if (spaceLaserSequence.state === 'charging' && spaceLaserSequence.timer >= 0.85) {
          spaceLaserSequence.state = 'firing';
          spaceLaserSequence.timer = 0;
          playSound('laser_blast');
          screenShake = 30;
          createDebris(player.x, player.y, 45, '#2ed573');
          createDebris(player.x, player.y, 30, '#7bed9f');
          createDebris(player.x, player.y, 20, '#ffffff');

          setTimeout(() => {
            triggerDeath("The Green Space Laser granted you mercy from your doomed existence.");
          }, 120);
        }
      }

      // Surprise Grenades
      grenadeTimer += dt;
      if (grenadeTimer >= nextGrenadeTime && scoreHeight > 10) {
        grenadeTimer = 0;
        nextGrenadeTime = 8.0 + Math.random() * 8.0;
        spawnSurpriseGrenade();
      }

      for (let i = grenades.length - 1; i >= 0; i--) {
        const g = grenades[i];
        g.fuse -= dt;
        g.tickTimer += dt;
        g.vy += 0.35;
        g.x += g.vx;
        g.y += g.vy;
        g.rotation += g.vx * 0.1;

        if (g.x - g.radius < 0 || g.x + g.radius > W) {
          g.vx = -g.vx * 0.7;
        }

        for (let plat of platforms) {
          if (
            g.vy > 0 &&
            g.y + g.radius >= plat.y &&
            g.y - g.radius < plat.y + 12 &&
            g.x >= plat.x &&
            g.x <= plat.x + plat.w &&
            !plat.collapsed && (plat.rotAngle || 0) < 0.1
          ) {
            g.y = plat.y - g.radius;
            g.vy = -g.vy * 0.65;
            g.vx *= 0.85;
          }
        }

        if (g.tickTimer > (g.fuse > 0.8 ? 0.35 : 0.12)) {
          g.tickTimer = 0;
          playSound('grenade_tick');
        }

        if (g.fuse <= 0) {
          playSound('explosion');
          createDebris(g.x, g.y, 35, '#ff4757');
          createDebris(g.x, g.y, 25, '#ffa502');
          screenShake = 16;

          const distToPlayer = Math.hypot(player.x - g.x, player.y - g.y);
          if (distToPlayer < 65) {
            triggerDeath("A surprise pineapple (grenade) bounced into your lap. KABOOM!");
            return;
          }
          grenades.splice(i, 1);
        }
      }

      // ============================================================
      // USER REQUEST: FAKE COIN LUNGES ONLY AFTER 1.0s & 1 BALL DISTANCE AWAY (~59px)!
      // ============================================================
      for (let i = items.length - 1; i >= 0; i--) {
        const item = items[i];
        item.anim += 0.06;

        if (item.type === 'troll_coin') {
          const distToP = Math.hypot(player.x - item.x, player.y - item.y);
          // 1 ball distance gap: player radius 16 + ball diameter 32 + coin radius 11 = 59px
          if (!item.lunging && !item.falling) {
            if (distToP <= 60) {
              item.stalkTimer += dt;
              if (item.stalkTimer >= 1.0) { // 1.0 SECOND STAND TIME!
                item.lunging = true;
                playSound('coin_hiss');
                const angle = Math.atan2(player.y - item.y, player.x - item.x);
                item.vx = Math.cos(angle) * 7.5;
                item.vy = Math.sin(angle) * 7.5;
              }
            } else {
              // Player moved away: reset timer!
              item.stalkTimer = 0;
            }
          } else if (item.lunging) {
            item.stalkTimer += dt;
            item.x += item.vx;
            item.y += item.vy;

            // If player evades it, it falls down!
            if (distToP > 95 || item.stalkTimer > 1.8) {
              item.lunging = false;
              item.falling = true;
              item.vx = 0;
              item.vy = 2;
            }
          } else if (item.falling) {
            item.vy += 0.45;
            item.y += item.vy;
            if (item.y - cameraY > H + 50) {
              items.splice(i, 1);
              continue;
            }
          }
        }

        const dist = Math.hypot(player.x - item.x, player.y - item.y);
        if (dist < player.radius + item.radius) {
          if (item.type === 'troll_coin') {
            playSound('troll');
            if (item.lunging) {
              triggerDeath("The fake coin sprouted teeth and chased you down!");
            } else {
              triggerDeath("That coin can't be trusted.");
            }
            return;
          } else if (item.type === 'space_walk') {
            // Space Walk collected!
            const isAbduction = Math.random() < 0.30;
            if (isAbduction) {
              player.abducted = true;
              player.abductDir = Math.random() < 0.5 ? -1 : 1; // Pull sideways!
              playSound('laser_blast');
            } else {
              player.spaceWalkActive = true;
              player.spaceWalkTimer = 5.0;
              playSound('spacewalk_float');
            }
            createDebris(item.x, item.y, 20, '#e0f7fa');
            items.splice(i, 1);
          } else {
            playSound('coin');
            totalCoinsCollected++;
            coinsCollected++;
            if (coinsCollected >= 3) {
              coinsCollected = 0;
              tripleJumpTimer = 10.0; // USER REQUEST: Triple Jump lasts for 10 seconds!
              player.maxJumps = 3;
              player.jumpsLeft = 3;
              playSound('triplejump');
              // Abort alien space laser if it was charging!
              if (spaceLaserSequence) {
                spaceLaserSequence = null;
                doomedBannerEl.style.display = 'none';
              }
            }
            updateCoinsHUD();
            scoreHeight += 5;
            createDebris(item.x, item.y, 16, '#ffd700');
            items.splice(i, 1);
          }
        }
      }

      // Falling Anvils (with 0.35s warning rattle and 30% slower, telegraphed drop speed)
      for (let h of hazards) {
        if (!h.triggered) {
          if (Math.abs(player.x - h.triggerX) < 30 && player.y > h.y && player.y < h.triggerY + 20) {
            h.triggered = true;
            h.delay = 0.35; // 0.35s warning rattle before drop
            createDebris(h.x, h.y, 6, '#a4b0be');
          }
        } else if (h.delay > 0) {
          h.delay -= dt;
          h.wobble = Math.sin(Date.now() / 18) * 3.0; // Clear comical rattle
        } else {
          h.wobble = 0;
          h.vy += 0.26; // Reduced by 30% (was 0.38)
          if (h.vy > 5.2) h.vy = 5.2; // Reduced terminal velocity cap (was 7.5)
          h.y += h.vy;
          if (
            player.x + player.radius > h.x - h.w / 2 &&
            player.x - player.radius < h.x + h.w / 2 &&
            player.y + player.radius > h.y - h.h / 2 &&
            player.y - player.radius < h.y + h.h / 2
          ) {
            triggerDeath("A 16-ton ACME anvil crushed you like a bug.");
            return;
          }
        }
      }

      // Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22;
        p.alpha -= p.decay;
        if (p.alpha <= 0) particles.splice(i, 1);
      }
    }

    /* ============================================================
       RENDER ENGINE
       ============================================================ */
    function render() {
      ctx.save();

      if (screenShake > 0) {
        ctx.translate((Math.random() - 0.5) * screenShake, (Math.random() - 0.5) * screenShake);
        screenShake *= 0.88;
        if (screenShake < 0.5) screenShake = 0;
      }

      ctx.fillStyle = '#101420';
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridOffset = (-cameraY * 0.5) % 40;
      for (let y = gridOffset; y < H; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }

      ctx.save();
      ctx.translate(0, -cameraY);

      // Draw Platforms
      for (let plat of platforms) {
        if (plat.y - cameraY > H + 50 || plat.y - cameraY < -80) continue;

        ctx.save();
        if (plat.type === 'rotating') {
          // USER REQUEST: Pinned on the left side like a lever trapdoor!
          ctx.translate(plat.x, plat.y + plat.h / 2);
          if ((plat.rotAngle || 0) !== 0) {
            ctx.rotate(plat.rotAngle);
          }
          ctx.fillStyle = plat.color;
          ctx.shadowColor = plat.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.roundRect(0, -plat.h / 2, plat.w, plat.h, 6);
          ctx.fill();

          ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
          ctx.fillRect(4, -plat.h / 2 + 2, plat.w - 8, 3);
          ctx.shadowBlur = 0;

          // Hinge pin at left pivot
          ctx.fillStyle = '#2f3640';
          ctx.beginPath();
          ctx.arc(6, 0, 3.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.translate(plat.x + plat.w / 2, plat.y + plat.h / 2);

          // Feeble platform shake
          if (plat.type === 'feeble' && plat.triggered && !plat.collapsed) {
            ctx.translate(Math.sin(Date.now() / 25) * 2.5, 0);
          }

          ctx.fillStyle = plat.color;
          ctx.shadowColor = plat.color;
          ctx.shadowBlur = plat.type === 'feeble' ? 6 : 10;

          ctx.beginPath();
          ctx.roundRect(-plat.w / 2, -plat.h / 2, plat.w, plat.h, 6);
          ctx.fill();

          ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
          ctx.fillRect(-plat.w / 2 + 4, -plat.h / 2 + 2, plat.w - 8, 3);
          ctx.shadowBlur = 0;

          if (plat.type === 'feeble') {
            ctx.strokeStyle = 'rgba(0,0,0,0.6)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-plat.w / 2 + 15, -plat.h / 2 + 3);
            ctx.lineTo(-plat.w / 2 + 25, plat.h / 2 - 2);
            ctx.moveTo(plat.w / 2 - 20, -plat.h / 2 + 2);
            ctx.lineTo(plat.w / 2 - 32, plat.h / 2 - 3);
            ctx.stroke();
          } else if (plat.type === 'spring' || plat.type === 'mine_spring') {
            // USER REQUEST: Trampolines and mine trampolines are 100% identical!
            // Small 24px pad in the center of the platform
            const padW = 24;
            // Spring coil / bracket base beneath pad
            ctx.fillStyle = '#4a6572';
            ctx.fillRect(-padW / 2 + 3, -plat.h / 2 - 2, padW - 6, 2);
            // White bounce pad top
            ctx.fillStyle = '#ffffff';
            ctx.shadowColor = '#20bf6b';
            ctx.shadowBlur = 6;
            ctx.beginPath();
            ctx.roundRect(-padW / 2, -plat.h / 2 - 6, padW, 5, 2);
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }

        ctx.restore();
      }

      // Draw Items
      for (let item of items) {
        if (item.y - cameraY > H + 50 || item.y - cameraY < -80) continue;
        const bob = Math.sin(item.anim) * 3;
        const cy = item.y + bob;

        if (item.type === 'space_walk') {
          ctx.fillStyle = '#e0f7fa';
          ctx.shadowColor = '#00f0ff';
          ctx.shadowBlur = 18;
          ctx.beginPath();
          ctx.arc(item.x, cy, item.radius, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = 'rgba(0, 240, 255, 0.7)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.ellipse(item.x, cy, item.radius + 6, 5, item.anim, 0, Math.PI * 2);
          ctx.stroke();
          ctx.shadowBlur = 0;
        } else {
          const isLunge = item.lunging;
          ctx.fillStyle = isLunge ? '#ff4757' : '#ffd700';
          ctx.shadowColor = isLunge ? '#ff4757' : '#ffd700';
          ctx.shadowBlur = 14;
          ctx.beginPath();
          ctx.arc(item.x, cy, item.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          if (isLunge) {
            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(item.x - 4, cy - 2, 2, 0, Math.PI * 2);
            ctx.arc(item.x + 4, cy - 2, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(item.x - 6, cy + 2);
            ctx.lineTo(item.x - 3, cy + 6);
            ctx.lineTo(item.x, cy + 2);
            ctx.lineTo(item.x + 3, cy + 6);
            ctx.lineTo(item.x + 6, cy + 2);
            ctx.stroke();
          } else {
            ctx.fillStyle = '#8c7b00';
            ctx.beginPath();
            ctx.arc(item.x - 3, cy - 2, 1.5, 0, Math.PI * 2);
            ctx.arc(item.x + 3, cy - 2, 1.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(item.x, cy + 1, 4, 0, Math.PI);
            ctx.stroke();
          }
        }
      }

      // Draw Grenades
      for (let g of grenades) {
        ctx.save();
        ctx.translate(g.x, g.y);
        ctx.rotate(g.rotation);

        const isUrgent = g.fuse < 0.8;
        ctx.fillStyle = (isUrgent && Math.floor(Date.now() / 80) % 2 === 0) ? '#ff4757' : '#2f3542';
        ctx.beginPath();
        ctx.arc(0, 0, g.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffa502';
        ctx.fillRect(-2, -g.radius - 5, 4, 5);
        ctx.fillStyle = '#ff4757';
        ctx.beginPath();
        ctx.arc(0, -g.radius - 7, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // Draw Anvils
      for (let h of hazards) {
        if (h.y - cameraY > H + 100 || h.y - cameraY < -100) continue;
        const hx = h.x + (h.wobble || 0);
        ctx.fillStyle = '#718093';
        ctx.shadowColor = '#000';
        ctx.shadowBlur = 8;
        ctx.fillRect(hx - h.w / 2, h.y - h.h / 2, h.w, h.h);
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#2f3640';
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('16 TON', hx, h.y + 3);
      }

      // Draw Particles
      for (let p of particles) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Draw Sniper Bullet Trail
      if (sniperBulletTrail) {
        ctx.strokeStyle = `rgba(255, 71, 87, ${sniperBulletTrail.alpha})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(sniperBulletTrail.startX, sniperBulletTrail.startY);
        ctx.lineTo(sniperBulletTrail.endX, sniperBulletTrail.endY);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${sniperBulletTrail.alpha * 0.9})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // Draw Green Space Laser
      if (spaceLaserSequence) {
        const lx = spaceLaserSequence.targetX;
        const ly = spaceLaserSequence.targetY;

        if (spaceLaserSequence.state === 'charging') {
          const chargePulse = Math.sin(spaceLaserSequence.timer * 30) * 0.5 + 0.5;
          ctx.strokeStyle = `rgba(46, 213, 115, ${0.4 + chargePulse * 0.5})`;
          ctx.lineWidth = 2 + chargePulse * 4;
          ctx.shadowColor = '#2ed573';
          ctx.shadowBlur = 15;
          ctx.beginPath();
          ctx.moveTo(lx, cameraY - 100);
          ctx.lineTo(lx, ly);
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.strokeStyle = '#7bed9f';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(lx, ly, player.radius + 8 + chargePulse * 4, 0, Math.PI * 2);
          ctx.stroke();
        } else if (spaceLaserSequence.state === 'firing') {
          ctx.fillStyle = 'rgba(46, 213, 115, 0.4)';
          ctx.fillRect(lx - 45, cameraY - 100, 90, H + 200);

          ctx.fillStyle = '#2ed573';
          ctx.shadowColor = '#2ed573';
          ctx.shadowBlur = 35;
          ctx.fillRect(lx - 25, cameraY - 100, 50, H + 200);

          ctx.fillStyle = '#ffffff';
          ctx.fillRect(lx - 10, cameraY - 100, 20, H + 200);
          ctx.shadowBlur = 0;
        }
      }

      // Draw Player Ball
      if (gameState === 'playing' || gameState === 'paused') {
        ctx.save();
        ctx.translate(player.x, player.y);
        ctx.scale(player.scaleX, player.scaleY);

        // Triple Jump Ring (USER REQUEST: As long as you have the ring, you can 3x jump; disappears when expired)
        if (tripleJumpTimer > 0) {
          const pulse = Math.sin(Date.now() / 120) * 1.5;
          const ringR = player.radius + 6 + pulse;

          ctx.save();
          // Vibrant glowing cyan halo ring
          ctx.shadowColor = '#00f0ff';
          ctx.shadowBlur = 14;
          ctx.strokeStyle = '#00f0ff';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(0, 0, ringR, 0, Math.PI * 2);
          ctx.stroke();

          // 3 orbiting golden spark dots representing the 3 jump charges
          const spin = Date.now() / 220;
          for (let s = 0; s < 3; s++) {
            const sparkAngle = spin + (s * (Math.PI * 2 / 3));
            const sx = Math.cos(sparkAngle) * ringR;
            const sy = Math.sin(sparkAngle) * ringR;
            ctx.fillStyle = '#ffd700';
            ctx.shadowColor = '#ffd700';
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        if (player.spaceWalkActive) {
          ctx.fillStyle = 'rgba(224, 247, 250, 0.75)';
          ctx.shadowColor = '#00f0ff';
          ctx.shadowBlur = 18;
        } else {
          const grad = ctx.createRadialGradient(-3, -4, 2, 0, 0, player.radius);
          grad.addColorStop(0, '#fff275');
          grad.addColorStop(1, '#ff9f1a');
          ctx.fillStyle = grad;
          ctx.shadowColor = '#ff9f1a';
          ctx.shadowBlur = 14;
        }

        ctx.beginPath();
        ctx.arc(0, 0, player.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        // Animated eyes
        const eyeOffset = player.lookDir * 4;
        const eyeY = -3;
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.ellipse(-5 + eyeOffset, eyeY, 4, 6, 0, 0, Math.PI * 2);
        ctx.ellipse(5 + eyeOffset, eyeY, 4, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Pupils
        ctx.fillStyle = '#1e272e';
        ctx.beginPath();
        ctx.arc(-4 + eyeOffset + player.lookDir * 1.5, eyeY, 2.2, 0, Math.PI * 2);
        ctx.arc(6 + eyeOffset + player.lookDir * 1.5, eyeY, 2.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // Draw Rising Spikes
      ctx.fillStyle = '#ff4757';
      ctx.shadowColor = '#ff4757';
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.moveTo(0, spikeY);
      const spikeCount = 24;
      const spikeW = W / spikeCount;
      for (let i = 0; i <= spikeCount; i++) {
        const sx = i * spikeW;
        const tipY = (i % 2 === 0) ? spikeY - 26 : spikeY;
        ctx.lineTo(sx, tipY);
      }
      ctx.lineTo(W, spikeY + 600);
      ctx.lineTo(0, spikeY + 600);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.restore();
      ctx.restore();
    }

    /* ============================================================
       MAIN GAME LOOP (Fixed 60 FPS Timestep Normalized)
       ============================================================ */
    let lastTime = performance.now();
    let accumulator = 0;
    const FIXED_STEP = 1 / 60; // Exact 60 updates per second (16.66ms)

    function loop(now) {
      let dt = (now - lastTime) / 1000;
      lastTime = now;
      if (dt > 0.1) dt = 0.1; // Protect against tab switching or background hitch

      accumulator += dt;
      // Fixed 60 FPS physics updates regardless of display refresh rate (60Hz, 120Hz ProMotion, 144Hz)
      while (accumulator >= FIXED_STEP) {
        update(FIXED_STEP);
        accumulator -= FIXED_STEP;
      }

      render();
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);


/* ============================================================
   EMBERNOTE INTEGRATION & CSP-COMPLIANT EVENT LISTENERS
   ============================================================ */
document.getElementById('btn-start')?.addEventListener('click', startGame);
document.getElementById('btn-restart')?.addEventListener('click', restartGame);
document.getElementById('btn-pause')?.addEventListener('click', handlePauseClick);
document.getElementById('btn-resume')?.addEventListener('click', resumeGame);
document.getElementById('btn-sound-toggle')?.addEventListener('click', toggleAudioMute);

// Add desktop mouse click support to on-screen touch buttons
if (typeof btnLeft !== 'undefined' && btnLeft) {
  btnLeft.addEventListener('mousedown', (e) => { e.preventDefault(); keys.left = true; });
  btnLeft.addEventListener('mouseup', (e) => { e.preventDefault(); keys.left = false; });
  btnLeft.addEventListener('mouseleave', () => { keys.left = false; });
}
if (typeof btnRight !== 'undefined' && btnRight) {
  btnRight.addEventListener('mousedown', (e) => { e.preventDefault(); keys.right = true; });
  btnRight.addEventListener('mouseup', (e) => { e.preventDefault(); keys.right = false; });
  btnRight.addEventListener('mouseleave', () => { keys.right = false; });
}
if (typeof btnJump !== 'undefined' && btnJump) {
  btnJump.addEventListener('mousedown', (e) => {
    e.preventDefault();
    if (gameState === 'playing') doJump();
    else if (gameState === 'start') startGame();
    else if (gameState === 'paused') resumeGame();
  });
}
