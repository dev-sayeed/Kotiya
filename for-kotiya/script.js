document.addEventListener("DOMContentLoaded", () => {
  // =========================================================
  // INTERACTIVE CAT PETTING + SOFT PURR SOUND (Web Audio API)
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

  document.getElementById("verify-cat-stage").addEventListener("click", (e) => {
    playSoftMeow();
    spawnPetParticles(e.clientX, e.clientY, ["🌼", "💛", "🐾"]);
  });

  document.getElementById("doodle-cat-box").addEventListener("click", (e) => {
    playSoftMeow();
    spawnPetParticles(e.clientX, e.clientY, ["🌼", "💖", "🐾"]);
  });

  // =========================================================
  // PAGE 1: HEIGHT SLIDER & "KOTIYA" VERIFICATION
  // =========================================================
  // Index 6 corresponds to 4'10" (4.10 ft)
  const HEIGHT_STEPS = [
    "4'4\" (4.04 ft)", "4'5\" (4.05 ft)", "4'6\" (4.06 ft)", "4'7\" (4.07 ft)",
    "4'8\" (4.08 ft)", "4'9\" (4.09 ft)", "4'10\" (4.10 ft)", "4'11\" (4.11 ft)",
    "5'0\" (5.00 ft)", "5'1\" (5.01 ft)", "5'2\" (5.02 ft)", "5'3\" (5.03 ft)",
    "5'4\" (5.04 ft)", "5'5\" (5.05 ft)", "5'6\" (5.06 ft)", "5'7\" (5.07 ft)",
    "5'8\" (5.08 ft)", "5'9\" (5.09 ft)", "5'10\" (5.10 ft)"
  ];
  const TARGET_HEIGHT_IDX = 6; // 4'10"

  const heightSlider = document.getElementById("height-slider");
  const heightReadout = document.getElementById("height-readout");
  const heightRoast = document.getElementById("height-roast");
  const verifyCatImg = document.getElementById("verify-cat-img");
  const codenameInput = document.getElementById("codename-input");
  const nameRoast = document.getElementById("name-roast");

  function updateHeightUI() {
    const idx = Number(heightSlider.value);
    heightReadout.textContent = HEIGHT_STEPS[idx];

    if (idx === TARGET_HEIGHT_IDX) {
      verifyCatImg.src = "assets/flower-cat.png";
      heightRoast.classList.add("hidden");
    } else {
      // Bombastic side-eye on EVERY height except 4'10"
      verifyCatImg.src = "assets/side-eye-cat.jpg";
      heightRoast.classList.remove("hidden");
      heightRoast.textContent = idx > TARGET_HEIGHT_IDX
        ? `👀 Bombastic side eye... ${HEIGHT_STEPS[idx]}? Even on tiptoes you're not fooling anyone, stop capping!`
        : `👀 Bombastic side eye... ${HEIGHT_STEPS[idx]}? Okay you're smol, but don't shrink yourself even more!`;
    }
  }

  heightSlider.addEventListener("input", updateHeightUI);
  updateHeightUI();

  document.getElementById("verify-btn").addEventListener("click", () => {
    const rawName = codenameInput.value.trim();
    const idx = Number(heightSlider.value);
    let valid = true;

    if (rawName.toLowerCase() !== "kotiya") {
      valid = false;
      nameRoast.classList.remove("hidden");
      nameRoast.textContent = rawName.toLowerCase() === "naina"
        ? "🙄 'Naina' is your government name. Enter the nickname that actually suits your personality!"
        : "🤨 Nope, this doesn't suit your personality at all. Enter what I actually call you!";
      codenameInput.classList.remove("shake");
      void codenameInput.offsetWidth;
      codenameInput.classList.add("shake");
    } else {
      nameRoast.classList.add("hidden");
    }

    if (idx !== TARGET_HEIGHT_IDX) {
      valid = false;
      updateHeightUI();
      verifyCatImg.classList.remove("shake");
      void verifyCatImg.offsetWidth;
      verifyCatImg.classList.add("shake");
    }

    if (valid) {
      startSmolScan();
    }
  });

  // =========================================================
  // TRANSITION: "SMOL HUMAN" LOADING SCAN
  // =========================================================
  function startSmolScan() {
    document.getElementById("page-verify").classList.add("hidden");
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
  // PAGE 2: 7-STAGE "DO YOU LOVE ME?" ESCALATION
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

    // Play sad violin music
    sadAudio.currentTime = 0;
    sadAudio.play().catch(() => {});

    updateDoodleCryStage(noCount);

    if (noCount < 7) {
      noBtn.textContent = NO_PHRASES[noCount - 1];
      loveQuestion.textContent = noCount >= 4 ? "Why are you doing this to me?! 😭" : "Do you love me? 🥺";
      loveSubtext.textContent = `Wrong button pressed (${noCount}/7)...`;

      // Grow Yes button smoothly each time
      const scale = 1 + noCount * 0.28;
      const padV = 13 + noCount * 5;
      const padH = 26 + noCount * 10;
      yesBtn.style.padding = `${padV}px ${padH}px`;
      yesBtn.style.fontSize = `${17 + noCount * 3}px`;
      yesBtn.style.transform = `scale(${Math.min(scale, 1.45)})`;
    } else {
      // 7th No tap: Yes button takes over the entire screen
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
    // Stop sad audio immediately
    sadAudio.pause();
    sadAudio.currentTime = 0;

    // Burst pink hearts & yellow flowers across the screen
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

    // Play happy cat video with sound
    happyVideo.currentTime = 0;
    happyVideo.play().catch(() => {});
  });

  // =========================================================
  // PAGE 4: 3D "I LOVE YOU" FLOWER FINALE + RECEIPT
  // =========================================================
  const loveAudio = document.getElementById("love-audio");
  const toggleMusicBtn = document.getElementById("toggle-music-btn");

  document.getElementById("open-surprise-btn").addEventListener("click", () => {
    happyVideo.pause();
    document.getElementById("page-happy").classList.add("hidden");
    document.getElementById("page-finale").classList.remove("hidden");

    // Populate Verification Receipt dynamically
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

  // =========================================================
  // 3D BLOOMING FLOWER MADE OF "I LOVE YOU" IN MANY LANGUAGES
  // =========================================================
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
      "Ik hou van jou", "Eu te amo", "Nakupenda", "Mahal kita", "Anh yêu em",
      "ฉันรักคุณ", "Te iubesc", "Kocham Cię", "Jeg elsker dig", "Miluji tě"
    ];

    // Generate 3D lotus/rose petal points arranged in golden-angle spirals
    const points = [];
    const totalPoints = 190;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < totalPoints; i++) {
      const t = i / totalPoints;
      const radius = 14 + Math.sqrt(t) * 125;
      const angle = i * goldenAngle;
      // Cupped petal curve in 3D Z-space
      const petalWave = Math.sin(angle * 5) * 14 * t;
      const z = Math.cos(t * Math.PI * 0.85) * 55 + petalWave;

      points.push({
        x: Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        z: z,
        text: PHRASES[i % PHRASES.length],
        hue: 325 + (t * 35), // Soft blush pink to deep rose
        lightness: 88 - (t * 28)
      });
    }

    let rotY = 0;
    let rotX = 0.48;
    let bloomProgress = 0;

    function renderFrame() {
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);

      // Soft glowing core
      const grad = ctx.createRadialGradient(w / 2, h / 2, 5, w / 2, h / 2, 130);
      grad.addColorStop(0, "rgba(244, 114, 182, 0.35)");
      grad.addColorStop(1, "rgba(244, 114, 182, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      if (bloomProgress < 1) bloomProgress += 0.012;
      rotY += 0.008;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Project 3D coordinates to 2D screen space
      const projected = points.map((p) => {
        const px = p.x * bloomProgress;
        const py = p.y * bloomProgress;
        const pz = p.z * bloomProgress;

        // Rotate around Y
        const x1 = px * cosY - pz * sinY;
        const z1 = pz * cosY + px * sinY;

        // Rotate around X
        const y2 = py * cosX - z1 * sinX;
        const z2 = z1 * cosX + py * sinX;

        const fov = 320;
        const scale = fov / (fov + z2 + 120);

        return {
          sx: w / 2 + x1 * scale,
          sy: h / 2 + y2 * scale,
          z: z2,
          scale: scale,
          text: p.text,
          color: `hsl(${p.hue}, 90%, ${p.lightness}%)`
        };
      });

      // Depth-sort back to front
      projected.sort((a, b) => b.z - a.z);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const item of projected) {
        const fontSize = Math.max(8, Math.round(11 * item.scale));
        ctx.font = `700 ${fontSize}px sans-serif`;
        ctx.fillStyle = item.color;
        ctx.globalAlpha = Math.min(1, Math.max(0.25, item.scale * 1.1));
        ctx.fillText(item.text, item.sx, item.sy);
      }
      ctx.globalAlpha = 1;

      requestAnimationFrame(renderFrame);
    }

    requestAnimationFrame(renderFrame);
  }
});