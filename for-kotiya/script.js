document.addEventListener("DOMContentLoaded", () => {
  // =========================================================
  // INTERACTIVE CAT PETTING + SOFT PURR SOUND
  // =========================================================
  const particleLayer = document.getElementById("pet-particles");
  let audioCtx = null;

  function playSoftMeow() {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      const now = audioCtx.currentTime;
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.12);
      osc.frequency.exponentialRampToValueAtTime(440, now + 0.32);

      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } catch (e) {}
  }

  function spawnPetParticles(x, y, symbols = ["🌼", "💛", "🌸", "✨"]) {
    for (let i = 0; i < 6; i++) {
      const span = document.createElement("span");
      span.className = "floating-petal";
      span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      span.style.left = `${x + (Math.random() * 70 - 35)}px`;
      span.style.top = `${y + (Math.random() * 30 - 15)}px`;
      particleLayer.appendChild(span);
      setTimeout(() => span.remove(), 1500);
    }
  }

  ["cat-stage-1", "cat-stage-2", "doodle-cat-box"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("click", (e) => {
        playSoftMeow();
        spawnPetParticles(e.clientX, e.clientY, ["🌼", "💛", "🐾"]);
      });
    }
  });

  // =========================================================
  // BOMBASTIC SIDE-EYE POP-UP HELPER
  // =========================================================
  const roastModal = document.getElementById("roast-modal");
  const roastModalMsg = document.getElementById("roast-modal-msg");
  const tryAgainBtn = document.getElementById("try-again-btn");

  function showRoastPopup(message) {
    roastModalMsg.textContent = message;
    roastModal.classList.remove("hidden");
  }

  tryAgainBtn.addEventListener("click", () => {
    roastModal.classList.add("hidden");
  });

  // =========================================================
  // PAGE 1: CODENAME CHECK ONLY ("Kotiya")
  // =========================================================
  const codenameInput = document.getElementById("codename-input");
  const NAME_ROASTS = [
    "Nope, this doesn't suit your personality at all",
    "Excuse me? Who is that stranger? Type what I actually call you!",
    "Nice try, even your government name isn't allowed here. Try again!",
    "Are you forgetting your own nickname already? Hint: starts with K...",
    "The cat is judging you hard right now. Enter your real codename!"
  ];
  let nameRoastIdx = 0;

  document.getElementById("name-next-btn").addEventListener("click", () => {
    const rawName = codenameInput.value.trim();
    if (rawName.toLowerCase() === "kotiya") {
      document.getElementById("page-name").classList.add("hidden");
      document.getElementById("page-height").classList.remove("hidden");
    } else {
      const msg = NAME_ROASTS[nameRoastIdx % NAME_ROASTS.length];
      nameRoastIdx++;
      showRoastPopup(msg);
    }
  });

  // =========================================================
  // PAGE 2: HEIGHT SLIDER ONLY (Starts at 4.1 -> 5.5)
  // =========================================================
  const HEIGHT_VALUES = [
    "4.1", "4.2", "4.3", "4.4", "4.5",
    "4.6", "4.7", "4.8", "4.9", "4.10",
    "5.1", "5.2", "5.3", "5.4", "5.5"
  ];
  const CORRECT_HEIGHT = "4.10";

  const HEIGHT_ROASTS = [
    "Stop lying, even with heels on you're nowhere near that tall.",
    "Why are you capping so hard? Slide to your real height.",
    "Nice try stretching your height, I know you're pocket-sized.",
    "Caught in 4K lying about your height. Try again, shorty."
  ];
  let heightRoastIdx = 0;

  const heightSlider = document.getElementById("height-slider");
  const heightReadout = document.getElementById("height-readout");

  function updateHeightLabel() {
    const val = HEIGHT_VALUES[Number(heightSlider.value)];
    heightReadout.textContent = `${val} ft`;
  }

  heightSlider.addEventListener("input", updateHeightLabel);
  updateHeightLabel();

  document.getElementById("height-next-btn").addEventListener("click", () => {
    const chosen = HEIGHT_VALUES[Number(heightSlider.value)];
    if (chosen === CORRECT_HEIGHT) {
      startSmolScan();
    } else {
      const roast = HEIGHT_ROASTS[heightRoastIdx % HEIGHT_ROASTS.length];
      heightRoastIdx++;
      showRoastPopup(roast);
    }
  });

  // =========================================================
  // TRANSITION: "SMOL HUMAN" LOADING SCAN
  // =========================================================
  function startSmolScan() {
    document.getElementById("page-height").classList.add("hidden");
    document.getElementById("page-scan").classList.remove("hidden");

    const bar = document.getElementById("scan-bar-fill");
    const l1 = document.getElementById("scan-line-1");
    const l2 = document.getElementById("scan-line-2");
    const l3 = document.getElementById("scan-line-3");

    setTimeout(() => {
      bar.style.width = "35%";
      l1.textContent = "✅ Scanning height... 4.10 ft confirmed (Pocket-sized).";
      l1.classList.add("done");
    }, 450);

    setTimeout(() => {
      bar.style.width = "72%";
      l2.textContent = "✅ Checking attitude levels... Dangerously high.";
      l2.classList.add("done");
    }, 1150);

    setTimeout(() => {
      bar.style.width = "100%";
      l3.textContent = "✅ Verifying cuteness... 100% Kotiya.";
      l3.classList.add("done");
    }, 1850);

    setTimeout(() => {
      document.getElementById("page-scan").classList.add("hidden");
      document.getElementById("page-love-check").classList.remove("hidden");
    }, 2500);
  }

  // =========================================================
  // PAGE 3: 7-STAGE "DO YOU LOVE ME?" ESCALATION
  // =========================================================
  let noCount = 0;
  const noBtn = document.getElementById("no-btn");
  const yesBtn = document.getElementById("yes-btn");
  const loveQuestion = document.getElementById("love-question");
  const loveSubtext = document.getElementById("love-subtext");
  const sadAudio = document.getElementById("sad-audio");
  const doodleBox = document.getElementById("doodle-cat-box");

  const NO_PHRASES = [
    "Are you sure?",
    "Think again Kotiya",
    "My heart is cracking",
    "Error 404: 'No' not supported for 4'10\" cuties",
    "Okay I'm calling the cat police",
    "Last chance before I flood the screen 😭"
  ];

  function updateDoodleCryStage(stage) {
    const browL = document.getElementById("brow-left");
    const browR = document.getElementById("brow-right");
    const glintL = document.getElementById("glint-left");
    const glintR = document.getElementById("glint-right");
    const tearDrop = document.getElementById("tear-drop");
    const streamL = document.getElementById("tear-stream-left");
    const streamR = document.getElementById("tear-stream-right");
    const puddle = document.getElementById("tear-puddle");
    const mouth = document.getElementById("cat-mouth");
    const heart = document.getElementById("cracked-heart");

    if (stage >= 1) {
      browL.setAttribute("opacity", "1");
      browR.setAttribute("opacity", "1");
      mouth.setAttribute("d", "M102 108 Q110 101 118 108");
    }
    if (stage >= 2) {
      glintL.setAttribute("opacity", "1");
      glintR.setAttribute("opacity", "1");
      tearDrop.setAttribute("r", "4.5");
    }
    if (stage >= 3) {
      heart.setAttribute("opacity", "1");
      streamL.setAttribute("stroke-width", "4");
    }
    if (stage >= 4) {
      streamR.setAttribute("stroke-width", "4");
      mouth.setAttribute("d", "M100 110 Q105 103 110 108 Q115 103 120 110");
    }
    if (stage >= 5) {
      streamL.setAttribute("stroke-width", "7");
      streamR.setAttribute("stroke-width", "7");
      puddle.setAttribute("rx", "48");
      puddle.setAttribute("ry", "9");
      doodleBox.classList.add("cat-cry-shake");
    }
    if (stage >= 6) {
      streamL.setAttribute("stroke-width", "10");
      streamR.setAttribute("stroke-width", "10");
      puddle.setAttribute("rx", "72");
      puddle.setAttribute("ry", "13");
    }
  }

  noBtn.addEventListener("click", () => {
    noCount++;

    sadAudio.currentTime = 0;
    sadAudio.play().catch(() => {});

    updateDoodleCryStage(noCount);

    if (noCount < 7) {
      noBtn.textContent = NO_PHRASES[noCount - 1];
      loveQuestion.textContent = noCount >= 4 ? "Why are you doing this to me?! 😭" : "Do you love me? 🥺";
      loveSubtext.textContent = `Wrong button pressed (${noCount}/7)...`;

      const scale = 1 + noCount * 0.28;
      const padV = 13 + noCount * 5;
      const padH = 26 + noCount * 10;
      yesBtn.style.padding = `${padV}px ${padH}px`;
      yesBtn.style.fontSize = `${17 + noCount * 3}px`;
      yesBtn.style.transform = `scale(${Math.min(scale, 1.45)})`;
    } else {
      yesBtn.classList.add("fullscreen-takeover");
      yesBtn.textContent = "YES I LOVE YOU! 💖";
      noBtn.classList.add("hidden");
    }
  });

  // =========================================================
  // YES CLICKED -> HAPPY CAT VIDEO + HEART/FLOWER BURST
  // =========================================================
  const happyVideo = document.getElementById("happy-cat-video");

  yesBtn.addEventListener("click", () => {
    sadAudio.pause();
    sadAudio.currentTime = 0;

    for (let i = 0; i < 36; i++) {
      setTimeout(() => {
        spawnPetParticles(
          Math.random() * window.innerWidth,
          Math.random() * window.innerHeight,
          ["💖", "🌼", "🌸", "💛", "✨"]
        );
      }, i * 35);
    }

    document.getElementById("page-love-check").classList.add("hidden");
    document.getElementById("page-happy").classList.remove("hidden");

    happyVideo.currentTime = 0;
    happyVideo.play().catch(() => {});
  });

  // =========================================================
  // PAGE 5: 3D BLOOMING ROSE FLOWER MADE OF "I LOVE YOU"
  // =========================================================
  const loveAudio = document.getElementById("love-audio");
  const toggleMusicBtn = document.getElementById("toggle-music-btn");

  document.getElementById("open-surprise-btn").addEventListener("click", () => {
    happyVideo.pause();
    document.getElementById("page-happy").classList.add("hidden");
    document.getElementById("page-finale").classList.remove("hidden");

    const receiptField = document.getElementById("no-attempts-display");
    if (noCount === 0) {
      receiptField.innerHTML = `<strong class="instant-yes">0 times — Said YES at once! 💖</strong>`;
    } else {
      receiptField.innerHTML = `<del class="struck-no">${noCount} ${noCount === 1 ? "time" : "times"}</del><strong class="instant-yes">Said YES at once! 💖</strong>`;
    }

    loveAudio.currentTime = 0;
    loveAudio.play().catch(() => {});
    startLoveFlowerAnimation();
  });

  toggleMusicBtn.addEventListener("click", () => {
    if (loveAudio.paused) {
      loveAudio.play();
      toggleMusicBtn.textContent = "🔊 Music Playing";
    } else {
      loveAudio.pause();
      toggleMusicBtn.textContent = "🔇 Music Paused";
    }
  });

  document.getElementById("replay-all-btn").addEventListener("click", () => {
    location.reload();
  });

  function startLoveFlowerAnimation() {
    const canvas = document.getElementById("love-flower-canvas");
    const ctx = canvas.getContext("2d");

    function resize() {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0);
    }
    resize();

    const PHRASES = [
      "I love you", "মই তোমাক ভালপাওঁ", "আমি তোমাকে ভালোবাসি", "मैं तुमसे प्यार करता हूँ",
      "사랑해", "愛してる", "Je t'aime", "Te amo", "Ti amo", "Ich liebe dich",
      "أحبك", "Я тебя люблю", "我爱你", "Σ'αγαπώ", "Seni seviyorum",
      "Ik hou van jou", "Eu te amo", "Nakupenda", "Mahal kita", "Anh yêu em"
    ];

    // Build real 3D blooming flower petals (5 inner petals, 7 middle petals, 9 outer petals)
    const nodes = [];
    const layers = [
      { count: 5,  rMin: 18, rMax: 58,  tilt: 0.72, zOffset: 24,  hue: 345, light: 92 },
      { count: 7,  rMin: 42, rMax: 96,  tilt: 0.48, zOffset: 6,   hue: 338, light: 84 },
      { count: 9,  rMin: 70, rMax: 132, tilt: 0.24, zOffset: -14, hue: 332, light: 76 }
    ];

    let phraseIndex = 0;

    layers.forEach((layer, lIdx) => {
      for (let p = 0; p < layer.count; p++) {
        const baseAngle = (p / layer.count) * Math.PI * 2 + lIdx * 0.45;
        // Trace the rounded outline and inner veins of each individual petal
        const steps = 11;
        for (let s = 0; s <= steps; s++) {
          const u = s / steps; // 0 (base) -> 0.5 (tip) -> 1 (base)
          const petalWidth = Math.sin(u * Math.PI) * 0.34;
          const angle = baseAngle + (u - 0.5) * petalWidth * 2;
          const dist = layer.rMin + Math.sin(u * Math.PI) * (layer.rMax - layer.rMin);

          // Cupped 3D curve so petals curl upward like a real rose
          const curlZ = Math.sin(u * Math.PI) * 32 * layer.tilt + layer.zOffset;

          nodes.push({
            x: Math.cos(angle) * dist,
            y: Math.sin(angle) * dist,
            z: curlZ,
            text: PHRASES[phraseIndex % PHRASES.length],
            hue: layer.hue,
            light: layer.light,
            isTip: Math.abs(u - 0.5) < 0.15
          });
          phraseIndex++;
        }
      }
    });

    // Add glowing golden stamen particles in the center
    const stamens = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r = 6 + (i % 3) * 5;
      stamens.push({
        x: Math.cos(a) * r,
        y: Math.sin(a) * r,
        z: 30 + (i % 2) * 5
      });
    }

    let rotY = 0;
    const rotX = 0.52; // Tilted slightly forward so you see the full 3D flower cup
    let bloom = 0.05;

    function renderFrame() {
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);

      // Soft warm pink halo behind the flower
      const grad = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, 145);
      grad.addColorStop(0, "rgba(251, 207, 232, 0.38)");
      grad.addColorStop(0.6, "rgba(244, 166, 193, 0.14)");
      grad.addColorStop(1, "rgba(244, 166, 193, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (bloom < 1) bloom += 0.015;
      rotY += 0.007;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      function project(pt) {
        const px = pt.x * bloom;
        const py = pt.y * bloom;
        const pz = pt.z * bloom;

        const x1 = px * cosY - pz * sinY;
        const z1 = pz * cosY + px * sinY;

        const y2 = py * cosX - z1 * sinX;
        const z2 = z1 * cosX + py * sinX;

        const fov = 340;
        const scale = fov / (fov + z2 + 130);
        return {
          sx: w / 2 + x1 * scale,
          sy: h / 2 + y2 * scale,
          z: z2,
          scale: scale
        };
      }

      // Project & sort all text nodes back-to-front
      const projectedNodes = nodes.map(n => ({ ...n, ...project(n) }));
      projectedNodes.sort((a, b) => b.z - a.z);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const item of projectedNodes) {
        const fontSize = Math.max(8, Math.round((item.isTip ? 11.5 : 9.5) * item.scale));
        ctx.font = `700 ${fontSize}px sans-serif`;
        ctx.fillStyle = `hsl(${item.hue}, 88%, ${item.light}%)`;
        ctx.globalAlpha = Math.min(1, Math.max(0.3, item.scale * 1.15));
        ctx.fillText(item.text, item.sx, item.sy);
      }

      // Draw glowing golden flower core
      ctx.globalAlpha = 1;
      for (const st of stamens) {
        const p = project(st);
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 2.4 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = "#FDE68A";
        ctx.fill();
      }

      requestAnimationFrame(renderFrame);
    }

    requestAnimationFrame(renderFrame);
  }
});
