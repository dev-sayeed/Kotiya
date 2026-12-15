import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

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
  // PAGE 1: CODENAME CHECK ONLY ("Kotiya") WITH ROTATING ROASTS
  // =========================================================
  const codenameInput = document.getElementById("codename-input");
  const nameNextBtn = document.getElementById("name-next-btn");

  const NAME_ROASTS = [
    "Nope, this doesn't suit your personality at all",
    "Excuse me? Who is that stranger? Type what Sayeed actually calls you!",
    "Nice try, even your real name isn't allowed here. Try again!",
    "Are you forgetting your own nickname already? Hint: starts with K...",
    "The cat is giving you major side-eye right now. Enter your real codename!"
  ];
  let nameRoastIdx = 0;

  function checkCodename() {
    const rawName = codenameInput.value.trim();
    if (rawName.toLowerCase() === "kotiya") {
      document.getElementById("page-name").classList.add("hidden");
      document.getElementById("page-height").classList.remove("hidden");
    } else {
      const msg = NAME_ROASTS[nameRoastIdx % NAME_ROASTS.length];
      nameRoastIdx++;
      showRoastPopup(msg);
    }
  }

  nameNextBtn.addEventListener("click", checkCodename);
  codenameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      checkCodename();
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
    "Nice try stretching your height, Sayeed knows you're pocket-sized.",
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
  // PAGE 5: THREE.JS 3D PEONY-ROSE OF "I LOVE YOU" IN 117 LANGUAGES
  // =========================================================
  const loveAudio = document.getElementById("love-audio");
  const toggleMusicBtn = document.getElementById("toggle-music-btn");
  let flowerSim = null;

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
    flowerSim = initThreePeonyFlower();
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

  document.getElementById("replay-flower-btn").addEventListener("click", () => {
    if (flowerSim) flowerSim.restart();
  });

  document.getElementById("replay-all-btn").addEventListener("click", () => {
    location.reload();
  });

  function initThreePeonyFlower() {
    const container = document.getElementById("three-flower-container");
    container.innerHTML = "";

    const PHRASES = [
      "I Love You", "মই তোমাক ভাল পাওঁ", "আমি তোমাকে ভালোবাসি", "मैं तुमसे प्यार करता हूँ",
      "Je t'aime", "Te amo", "Eu te amo", "Ti amo", "Ich liebe dich", "愛してる",
      "사랑해", "我爱你", "أحبك", "Я тебя люблю", "Seni seviyorum", "ฉันรักคุณ",
      "Σ' αγαπώ", "Ik hou van jou", "Aku cinta kamu", "मी तुझ्यावर प्रेम करतो",
      "म तिमीलाई माया गर्छु", "நான் உன்னை காதலிக்கிறேன்", "నేను నిన్ను ప్రేమిస్తున్నాను",
      "હું તને પ્રેમ કરું છું", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു",
      "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ", "میں تم سے محبت کرتا ہوں", "دوستت دارم", "אני אוהב אותך",
      "Anh yêu em", "Mahal kita", "Saya cintakan awak", "Nakupenda", "Kocham cię",
      "Miluji tě", "Szeretlek", "Te iubesc", "Jag älskar dig", "Jeg elsker deg",
      "Minä rakastan sinua", "Ég elska þig", "Tá grá agam duit", "T'estimo",
      "Aloha au iā 'oe", "Kei te aroha au ki a koe", "Mi amas vin", "अहं त्वयि स्निह्यामि",
      "사랑합니다", "ຂ້ອຍຮັກເຈົ້າ", "Ek het jou lief", "Të dua", "Maite zaitut",
      "Обичам те", "Volim te", "Волим те", "Те сакам", "Ľúbim ťa", "Ljubim te",
      "Ma armastan sind", "Es tevi mīlu", "Aš tave myliu", "Quérote", "Inħobbok",
      "Tha gaol agam ort", "Mo nífẹ̀ẹ́ rẹ", "A hụrụ m gị n'anya", "Ina son ka",
      "Waan ku jeclahay", "Ndiyakuthanda", "Tiako ianao", "Ndagukunda", "Ke a go rata",
      "Ndinokuda", "Ndimakukonda", "Nalingi yo", "Sin jaalladha", "Səni sevirəm",
      "Men seni sevaman", "Ez ji te hez dikim", "Aku tresna marang kowe", "Gihigugma tika",
      "Ou te alofa ia te oe", "Au domoni iko", "Mwen renmen ou", "Munakuyki", "Rohayhu"
    ];

    // 1. Build High-Resolution Texture Atlas of all "I Love You" phrases
    const atlasCanvas = document.createElement("canvas");
    const cols = 8;
    const rows = Math.ceil(PHRASES.length / cols);
    const cellW = 512;
    const cellH = 96;
    atlasCanvas.width = cols * cellW;
    atlasCanvas.height = rows * cellH;
    const actx = atlasCanvas.getContext("2d");
    actx.clearRect(0, 0, atlasCanvas.width, atlasCanvas.height);
    actx.fillStyle = "#FFFFFF";
    actx.textAlign = "center";
    actx.textBaseline = "middle";

    PHRASES.forEach((phrase, idx) => {
      const c = idx % cols;
      const r = Math.floor(idx / cols);
      let fontSize = 44;
      actx.font = `600 ${fontSize}px "Noto Sans", "Nirmala UI", "Segoe UI", serif`;
      while (actx.measureText(phrase).width > cellW - 36 && fontSize > 20) {
        fontSize -= 2;
        actx.font = `600 ${fontSize}px "Noto Sans", "Nirmala UI", "Segoe UI", serif`;
      }
      actx.fillText(phrase, c * cellW + cellW / 2, r * cellH + cellH / 2);
    });

    const atlasTex = new THREE.CanvasTexture(atlasCanvas);
    atlasTex.colorSpace = THREE.SRGBColorSpace;
    atlasTex.needsUpdate = true;

    // 2. Scene, Camera, Renderer, OrbitControls
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#070306");
    scene.fog = new THREE.FogExp2("#070306", 0.032);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 120);
    camera.position.set(0, 5.2, 8.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.75;
    controls.target.set(0, 3.1, 0);
    controls.minDistance = 2.8;
    controls.maxDistance = 16;
    controls.maxPolarAngle = Math.PI / 2 - 0.03;

    // 3. Glossy Black Mirror Floor + Soft Contact Glow
    const floorGeo = new THREE.PlaneGeometry(60, 60);
    const floorMat = new THREE.MeshStandardMaterial({
      color: "#140c12",
      roughness: 0.22,
      metalness: 0.85
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    scene.add(floor);

    const amb = new THREE.AmbientLight("#ffe6ee", 1.2);
    const pt = new THREE.PointLight("#ff7eb3", 18, 25);
    pt.position.set(2, 6, 4);
    scene.add(amb, pt);

    // 4. Generate Instanced Sentence Quads (Stem, 3 Leaves, 72 Peony-Rose Petals, Spiral Center)
    const instances = [];
    const goldenAngle = 137.50776 * (Math.PI / 180);
    const stemCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.42, 1.3, -0.22),
      new THREE.Vector3(-0.34, 2.5, 0.22),
      new THREE.Vector3(0.03, 3.55, 0.06)
    );
    const headBase = stemCurve.getPoint(1);

    // Stem sentences (green gradient)
    const stemRows = 68;
    for (let i = 0; i < stemRows; i++) {
      const t = i / stemRows;
      const p = stemCurve.getPoint(t);
      const tangent = stemCurve.getTangent(t).normalize();
      for (let s = 0; s < 3; s++) {
        const ang = (s / 3) * Math.PI * 2 + t * 5.0;
        const pos = p.clone().add(new THREE.Vector3(Math.cos(ang) * 0.055, 0, Math.sin(ang) * 0.055));
        const col = new THREE.Color("#13492f").lerp(new THREE.Color("#4f9d6e"), t);
        instances.push({
          pos,
          euler: new THREE.Euler(0, -ang, Math.PI / 2),
          scale: new THREE.Vector3(0.36, 0.075, 1),
          color: col,
          delay: t * 0.35,
          isPetal: false
        });
      }
    }

    // 3 Serrated Leaves along stem
    const leafSpecs = [
      { t: 0.28, az: 0.4, len: 1.35 },
      { t: 0.48, az: 2.6, len: 1.2 },
      { t: 0.66, az: 4.5, len: 0.95 }
    ];
    leafSpecs.forEach((lf, li) => {
      const base = stemCurve.getPoint(lf.t);
      const dir = new THREE.Vector3(Math.cos(lf.az), 0, Math.sin(lf.az));
      const side = new THREE.Vector3(-dir.z, 0, dir.x);
      for (let u = 0.08; u <= 0.96; u += 0.085) {
        const wSpan = Math.sin(u * Math.PI) * 0.34;
        for (let v = -1; v <= 1; v += 0.5) {
          const p = base.clone()
            .addScaledVector(dir, u * lf.len)
            .add(new THREE.Vector3(0, Math.sin(u * Math.PI * 0.7) * 0.35 - u * u * 0.22, 0))
            .addScaledVector(side, v * wSpan);
          const col = new THREE.Color("#164a31").lerp(new THREE.Color("#9ad4a8"), Math.abs(v) * 0.6 + u * 0.4);
          instances.push({
            pos: p,
            euler: new THREE.Euler(-0.55, -lf.az + Math.PI / 2, v * 0.25),
            scale: new THREE.Vector3(0.42, 0.085, 1),
            color: col,
            delay: 0.22 + li * 0.08 + u * 0.15,
            isPetal: false
          });
        }
      }
    });

    // 72 Golden-Angle Peony-Rose Petals (Inner deep crimson -> Mid magenta -> Outer blush pink)
    const NP = 72;
    const petalPalette = [
      new THREE.Color("#590925"),
      new THREE.Color("#a8154c"),
      new THREE.Color("#e4517f"),
      new THREE.Color("#f799b7"),
      new THREE.Color("#fcd6e2")
    ];

    for (let i = 0; i < NP; i++) {
      const k = i / (NP - 1); // 0 = innermost bud petal, 1 = wide outer petal
      const theta = i * goldenAngle;
      const r0 = 0.14 + 0.22 * k;
      const petalL = 0.36 + 1.25 * Math.pow(k, 0.75);
      const petalW = 0.24 + 0.68 * Math.pow(k, 0.65);
      const openAngle = 0.22 + 1.18 * Math.pow(k, 1.15); // Inner petals stay cupped upright; outer petals open wide

      const er = new THREE.Vector3(Math.cos(theta), 0, Math.sin(theta));
      const et = new THREE.Vector3(-Math.sin(theta), 0, Math.cos(theta));

      const uSteps = 6;
      for (let us = 1; us <= uSteps; us++) {
        const u = us / uSteps;
        const widthProfile = Math.sin(u * Math.PI);
        const vCols = Math.max(2, Math.round(widthProfile * 5));

        for (let vc = 0; vc < vCols; vc++) {
          const v = vCols === 1 ? 0 : -1 + (vc / (vCols - 1)) * 2;
          const dist = r0 + u * petalL;
          const cupLift = Math.cos(u * openAngle) * petalL * 0.85 + (v * v) * 0.12;
          const pos = headBase.clone()
            .addScaledVector(er, Math.sin(u * openAngle) * dist)
            .add(new THREE.Vector3(0, cupLift - 0.12 * k, 0))
            .addScaledVector(et, v * petalW * widthProfile * 0.55);

          // Color gradient from deep rose base to soft pastel blush tips
          const tone = Math.min(0.99, u * 0.65 + k * 0.35);
          const scaled = tone * (petalPalette.length - 1);
          const idx0 = Math.floor(scaled);
          const idx1 = Math.min(petalPalette.length - 1, idx0 + 1);
          const col = petalPalette[idx0].clone().lerp(petalPalette[idx1], scaled - idx0);

          const dummy = new THREE.Object3D();
          dummy.position.copy(pos);
          dummy.lookAt(headBase.clone().add(new THREE.Vector3(0, 1.4, 0)));
          dummy.rotateZ(v * 0.25);

          instances.push({
            pos,
            euler: dummy.rotation.clone(),
            scale: new THREE.Vector3(0.46 + 0.22 * k, 0.095 + 0.03 * k, 1),
            color: col,
            delay: 0.35 + (1 - k) * 0.45 + u * 0.12,
            isPetal: true
          });
        }
      }
    }

    // Golden-champagne spiral stamen center
    for (let c = 0; c < 48; c++) {
      const t = c / 48;
      const a = c * goldenAngle;
      const r = 0.03 + Math.sqrt(t) * 0.18;
      const pos = headBase.clone().add(new THREE.Vector3(Math.cos(a) * r, 0.18 + (1 - t) * 0.08, Math.sin(a) * r));
      instances.push({
        pos,
        euler: new THREE.Euler(-Math.PI / 2, 0, a),
        scale: new THREE.Vector3(0.24, 0.055, 1),
        color: new THREE.Color("#fbedc8").lerp(new THREE.Color("#f59e0b"), t),
        delay: 0.82 + t * 0.12,
        isPetal: true
      });
    }

    // 5. Create InstancedMesh with UV Sub-Rects into the Language Texture Atlas
    const count = instances.length;
    const planeGeo = new THREE.PlaneGeometry(1, 1);
    const uvRectAttr = new Float32Array(count * 4);
    const startPosAttr = new Float32Array(count * 3);
    const targetPosAttr = new Float32Array(count * 3);
    const metaAttr = new Float32Array(count * 2); // [delay, isPetal]

    const dummy = new THREE.Object3D();
    const mat = new THREE.MeshBasicMaterial({
      map: atlasTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });

    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uProgress = { value: 0 };
      shader.uniforms.uTime = { value: 0 };
      mat.userData.shader = shader;

      shader.vertexShader = shader.vertexShader
        .replace(
          "#include <common>",
          `#include <common>
           attribute vec4 aUvRect;
           attribute vec3 aStartPos;
           attribute vec3 aTargetPos;
           attribute vec2 aMeta;
           uniform float uProgress;
           uniform float uTime;
           varying vec2 vAtlasUv;
           varying float vCharge;
           varying float vVis;
           varying float vIsPetal;`
        )
        .replace(
          "#include <uv_vertex>",
          `#include <uv_vertex>
           vAtlasUv = vec2(mix(aUvRect.x, aUvRect.z, uv.x), mix(aUvRect.y, aUvRect.w, uv.y));`
        )
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
           float localT = clamp((uProgress - aMeta.x * 0.78) / 0.22, 0.0, 1.0);
           float ease = 1.0 - pow(1.0 - localT, 3.0);
           vVis = smoothstep(0.01, 0.25, localT);
           vCharge = localT < 1.0 ? 1.0 : exp(-(uProgress - (aMeta.x * 0.78 + 0.22)) * 6.0);
           vIsPetal = aMeta.y;

           vec3 worldOffset = mix(aStartPos, aTargetPos, ease);
           // Gentle breathing sway once assembled
           worldOffset.x += sin(uTime * 1.4 + aTargetPos.y * 1.5) * 0.03 * ease;
           transformed *= vVis;
           transformed += worldOffset;`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <common>",
          `#include <common>
           varying vec2 vAtlasUv;
           varying float vCharge;
           varying float vVis;
           varying float vIsPetal;`
        )
        .replace(
          "#include <map_fragment>",
          `vec4 texelColor = texture2D(map, vAtlasUv);
           diffuseColor *= texelColor;
           vec3 neonCol = vIsPetal > 0.5 ? vec3(1.0, 0.22, 0.62) : vec3(0.2, 1.0, 0.5);
           diffuseColor.rgb = mix(diffuseColor.rgb, neonCol * 1.35, clamp(vCharge * 0.85, 0.0, 1.0));
           diffuseColor.a *= vVis;`
        );
    };

    const instMesh = new THREE.InstancedMesh(planeGeo, mat, count);

    instances.forEach((inst, i) => {
      // Position instance at origin; shader handles world translation smoothly
      dummy.position.set(0, 0, 0);
      dummy.rotation.copy(inst.euler);
      dummy.scale.copy(inst.scale);
      dummy.updateMatrix();
      instMesh.setMatrixAt(i, dummy.matrix);
      instMesh.setColorAt(i, inst.color);

      // Assign phrase UV rectangle
      const pIdx = i % PHRASES.length;
      const c = pIdx % cols;
      const r = Math.floor(pIdx / cols);
      const u0 = c / cols;
      const u1 = (c + 1) / cols;
      const v1 = 1 - r / rows;
      const v0 = 1 - (r + 1) / rows;
      uvRectAttr.set([u0, v0, u1, v1], i * 4);

      // Random swirling arrival origin in surrounding dark
      const randAng = Math.random() * Math.PI * 2;
      const randRad = 2.5 + Math.random() * 4.5;
      startPosAttr.set(
        [Math.cos(randAng) * randRad, 0.5 + Math.random() * 5.5, Math.sin(randAng) * randRad],
        i * 3
      );
      targetPosAttr.set([inst.pos.x, inst.pos.y, inst.pos.z], i * 3);
      metaAttr.set([inst.delay, inst.isPetal ? 1 : 0], i * 2);
    });

    planeGeo.setAttribute("aUvRect", new THREE.InstancedBufferAttribute(uvRectAttr, 4));
    planeGeo.setAttribute("aStartPos", new THREE.InstancedBufferAttribute(startPosAttr, 3));
    planeGeo.setAttribute("aTargetPos", new THREE.InstancedBufferAttribute(targetPosAttr, 3));
    planeGeo.setAttribute("aMeta", new THREE.InstancedBufferAttribute(metaAttr, 2));

    instMesh.instanceMatrix.needsUpdate = true;
    if (instMesh.instanceColor) instMesh.instanceColor.needsUpdate = true;
    scene.add(instMesh);

    // 6. Warm Floating Dust Motes (ParticleSystem from PDF)
    const dustCount = 260;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.2 + Math.random() * 6.5;
      dustPos.set([Math.cos(a) * r, Math.random() * 7.5, Math.sin(a) * r], i * 3);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: "#ffc2d9",
      size: 0.055,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // 7. Animation Loop (14-second bloom growth + continuous gentle orbit)
    let startTime = performance.now();
    let animId = null;

    function animate(now) {
      animId = requestAnimationFrame(animate);
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(1, elapsed / 12.0); // Full peony bloom unfolds over 12s

      if (mat.userData.shader) {
        mat.userData.shader.uniforms.uProgress.value = progress;
        mat.userData.shader.uniforms.uTime.value = elapsed;
      }

      dustPoints.rotation.y = elapsed * 0.06;
      controls.update();
      renderer.render(scene, camera);
    }

    animId = requestAnimationFrame(animate);

    return {
      restart() {
        startTime = performance.now();
      }
    };
  }
});
