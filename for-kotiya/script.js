import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Reflector } from "three/addons/objects/Reflector.js";
import gsap from "gsap";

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
      l1.textContent = "✅ Scanning height... 4.10 ft confirmed (smol hooman).";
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
  // PAGE 5: EXACT PDF PEONY-ROSE (117 LANGUAGES + GLSL + MIRROR)
  // =========================================================
  const loveAudio = document.getElementById("love-audio");
  const toggleMusicBtn = document.getElementById("toggle-music-btn");
  let flowerApp = null;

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
    flowerApp = buildPdfPeonyFlower();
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
    if (flowerApp) flowerApp.replay();
  });

  document.getElementById("replay-all-btn").addEventListener("click", () => {
    location.reload();
  });

  function buildPdfPeonyFlower() {
    const container = document.getElementById("three-flower-container");
    container.innerHTML = "";

    const LANGUAGES = [
      { lang: "English", text: "I Love You" },
      { lang: "Hindi", text: "मैं तुमसे प्यार करता हूँ" },
      { lang: "Assamese", text: "মই তোমাক ভাল পাওঁ" },
      { lang: "Bengali", text: "আমি তোমাকে ভালোবাসি" },
      { lang: "French", text: "Je t'aime" },
      { lang: "Spanish", text: "Te amo" },
      { lang: "Portuguese", text: "Eu te amo" },
      { lang: "Italian", text: "Ti amo" },
      { lang: "German", text: "Ich liebe dich" },
      { lang: "Japanese", text: "愛してる" },
      { lang: "Korean", text: "사랑해" },
      { lang: "Chinese", text: "我爱你" },
      { lang: "Arabic", text: "أحبك", rtl: true },
      { lang: "Russian", text: "Я тебя люблю" },
      { lang: "Turkish", text: "Seni seviyorum" },
      { lang: "Thai", text: "ฉันรักคุณ" },
      { lang: "Greek", text: "Σ' αγαπώ" },
      { lang: "Dutch", text: "Ik hou van jou" },
      { lang: "Indonesian", text: "Aku cinta kamu" },
      { lang: "Marathi", text: "मी तुझ्यावर प्रेम करतो" },
      { lang: "Nepali", text: "म तिमीलाई माया गर्छु" },
      { lang: "Tamil", text: "நான் உன்னை காதலிக்கிறேன்" },
      { lang: "Telugu", text: "నేను నిన్ను ప్రేమిస్తున్నాను" },
      { lang: "Gujarati", text: "હું તને પ્રેમ કરું છું" },
      { lang: "Kannada", text: "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ" },
      { lang: "Malayalam", text: "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു" },
      { lang: "Punjabi", text: "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ" },
      { lang: "Urdu", text: "میں تم سے محبت کرتا ہوں", rtl: true },
      { lang: "Persian", text: "دوستت دارم", rtl: true },
      { lang: "Hebrew", text: "אני אוהב אותך", rtl: true },
      { lang: "Ukrainian", text: "Я тебе кохаю" },
      { lang: "Kazakh", text: "Мен сені сүйемін" },
      { lang: "Mongolian", text: "Би чамд хайртай" },
      { lang: "Vietnamese", text: "Anh yêu em" },
      { lang: "Filipino", text: "Mahal kita" },
      { lang: "Malay", text: "Saya cintakan awak" },
      { lang: "Swahili", text: "Nakupenda" },
      { lang: "Zulu", text: "Ngiyakuthanda" },
      { lang: "Polish", text: "Kocham cię" },
      { lang: "Czech", text: "Miluji tě" },
      { lang: "Hungarian", text: "Szeretlek" },
      { lang: "Romanian", text: "Te iubesc" },
      { lang: "Swedish", text: "Jag älskar dig" },
      { lang: "Norwegian", text: "Jeg elsker deg" },
      { lang: "Danish", text: "Jeg elsker dig" },
      { lang: "Finnish", text: "Minä rakastan sinua" },
      { lang: "Icelandic", text: "Ég elska þig" },
      { lang: "Irish", text: "Tá grá agam duit" },
      { lang: "Welsh", text: "Rwy'n dy garu di" },
      { lang: "Catalan", text: "T'estimo" },
      { lang: "Hawaiian", text: "Aloha au iā 'oe" },
      { lang: "Maori", text: "Kei te aroha au ki a koe" },
      { lang: "Esperanto", text: "Mi amas vin" },
      { lang: "Sanskrit", text: "अहं त्वयि स्निह्यामि" },
      { lang: "Korean Formal", text: "사랑합니다" },
      { lang: "Lao", text: "ຂ້ອຍຮັກເຈົ້າ" },
      { lang: "Afrikaans", text: "Ek het jou lief" },
      { lang: "Albanian", text: "Të dua" },
      { lang: "Basque", text: "Maite zaitut" },
      { lang: "Belarusian", text: "Я цябе кахаю" },
      { lang: "Bulgarian", text: "Обичам те" },
      { lang: "Croatian", text: "Volim te" },
      { lang: "Serbian", text: "Волим те" },
      { lang: "Macedonian", text: "Те сакам" },
      { lang: "Slovak", text: "Ľúbim ťa" },
      { lang: "Slovenian", text: "Ljubim te" },
      { lang: "Estonian", text: "Ma armastan sind" },
      { lang: "Latvian", text: "Es tevi mīlu" },
      { lang: "Lithuanian", text: "Aš tave myliu" },
      { lang: "Galician", text: "Quérote" },
      { lang: "Luxembourgish", text: "Ech hunn dech gär" },
      { lang: "Maltese", text: "Inħobbok" },
      { lang: "Scottish Gaelic", text: "Tha gaol agam ort" },
      { lang: "Faroese", text: "Eg elski teg" },
      { lang: "Breton", text: "Da garout a ran" },
      { lang: "Corsican", text: "Ti tengu caru" },
      { lang: "Occitan", text: "T'aimi" },
      { lang: "West Frisian", text: "Ik hâld fan dy" },
      { lang: "Yoruba", text: "Mo nífẹ̀ẹ́ rẹ" },
      { lang: "Igbo", text: "A hụrụ m gị n'anya" },
      { lang: "Hausa", text: "Ina son ka" },
      { lang: "Somali", text: "Waan ku jeclahay" },
      { lang: "Xhosa", text: "Ndiyakuthanda" },
      { lang: "Malagasy", text: "Tiako ianao" },
      { lang: "Kinyarwanda", text: "Ndagukunda" },
      { lang: "Tswana", text: "Ke a go rata" },
      { lang: "Shona", text: "Ndinokuda" },
      { lang: "Chichewa", text: "Ndimakukonda" },
      { lang: "Lingala", text: "Nalingi yo" },
      { lang: "Wolof", text: "Dama la nob" },
      { lang: "Oromo", text: "Sin jaalladha" },
      { lang: "Azerbaijani", text: "Səni sevirəm" },
      { lang: "Uzbek", text: "Men seni sevaman" },
      { lang: "Turkmen", text: "Men seni söýýärin" },
      { lang: "Kyrgyz", text: "Мен сени сүйөм" },
      { lang: "Tatar", text: "Мин сине яратам" },
      { lang: "Tajik", text: "Ман туро дӯст медорам" },
      { lang: "Kurdish", text: "Ez ji te hez dikim" },
      { lang: "Javanese", text: "Aku tresna marang kowe" },
      { lang: "Sundanese", text: "Abdi bogoh ka anjeun" },
      { lang: "Cebuano", text: "Gihigugma tika" },
      { lang: "Samoan", text: "Ou te alofa ia te oe" },
      { lang: "Tongan", text: "Oku ou ofa atu" },
      { lang: "Fijian", text: "Au domoni iko" },
      { lang: "Haitian Creole", text: "Mwen renmen ou" },
      { lang: "Quechua", text: "Munakuyki" },
      { lang: "Guarani", text: "Rohayhu" }
    ];

    // ---------------------------------------------------------
    // 1. textAtlas.js: Shelf-pack every phrase into 4096px atlas
    // ---------------------------------------------------------
    const CELL = 76;
    const PAD = 14;
    const ATLAS_W = 4096;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const FALLBACK_FONT = '"Nirmala UI", "Noto Sans", "Segoe UI", "Yu Gothic", "Malgun Gothic", "Microsoft YaHei", serif';

    const measured = LANGUAGES.map((p) => {
      let px = 52;
      let m;
      for (let i = 0; i < 6; i++) {
        ctx.font = `600 ${px}px ${FALLBACK_FONT}`;
        ctx.direction = p.rtl ? "rtl" : "ltr";
        m = ctx.measureText(p.text);
        const ink = (m.actualBoundingBoxAscent || px * 0.8) + (m.actualBoundingBoxDescent || px * 0.2);
        if (ink <= CELL - PAD * 1.4) break;
        px *= (CELL - PAD * 1.4) / ink;
      }
      const inkW = Math.ceil((m.actualBoundingBoxLeft || 0) + (m.actualBoundingBoxRight || m.width));
      return { ...p, px, w: Math.max(40, inkW + PAD * 2) };
    });

    let sx = 0, sy = 0;
    for (const e of measured) {
      if (sx + e.w > ATLAS_W) { sx = 0; sy += CELL; }
      e.x = sx;
      e.y = sy;
      sx += e.w;
    }

    const H = THREE.MathUtils.ceilPowerOfTwo(sy + CELL);
    canvas.width = ATLAS_W;
    canvas.height = H;
    ctx.clearRect(0, 0, ATLAS_W, H);
    ctx.fillStyle = "#ffffff";
    ctx.textBaseline = "middle";

    const entries = measured.map((e, i) => {
      ctx.font = `600 ${e.px}px ${FALLBACK_FONT}`;
      ctx.direction = e.rtl ? "rtl" : "ltr";
      ctx.textAlign = "left";
      const m = ctx.measureText(e.text);
      const left = e.x + PAD + (m.actualBoundingBoxLeft || 0);
      ctx.fillText(e.text, e.rtl ? e.x + PAD - (m.actualBoundingBoxLeft || 0) : left, e.y + CELL / 2);
      return {
        id: i,
        lang: e.lang,
        text: e.text,
        aspect: e.w / CELL,
        uv: [e.x / ATLAS_W, 1 - (e.y + CELL) / H, (e.x + e.w) / ATLAS_W, 1 - e.y / H]
      };
    });

    const atlasTex = new THREE.CanvasTexture(canvas);
    atlasTex.generateMipmaps = true;
    atlasTex.minFilter = THREE.LinearMipmapLinearFilter;
    atlasTex.magFilter = THREE.LinearFilter;
    atlasTex.needsUpdate = true;

    // ---------------------------------------------------------
    // 2. petalCoordinates.js & typographyPlacement.js
    // ---------------------------------------------------------
    const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
    const COMP = { STEM: 0, LEAF: 1, CENTRE: 2, PETAL: 3, SEPAL: 4 };
    const DEG = Math.PI / 180;
    const GOLDEN = 137.50776 * DEG;
    const clamp = THREE.MathUtils.clamp;
    const smooth = THREE.MathUtils.smoothstep;

    function rng32(seed) {
      let a = seed >>> 0;
      return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    class Picker {
      constructor(list, rnd) {
        this.entries = list;
        this.rnd = rnd;
        this.bag = [];
      }
      refill() {
        const b = this.entries.slice();
        for (let i = b.length - 1; i > 0; i--) {
          const j = Math.floor(this.rnd() * (i + 1));
          [b[i], b[j]] = [b[j], b[i]];
        }
        this.bag.push(...b);
      }
      next(maxAspect = Infinity) {
        if (this.bag.length < 24) this.refill();
        for (let i = 0; i < 24; i++) {
          if (this.bag[i].aspect <= maxAspect) return this.bag.splice(i, 1)[0];
        }
        return null;
      }
    }

    const lerpColor = (stops, t) => {
      t = clamp(t, 0, 1);
      for (let i = 1; i < stops.length; i++) {
        if (t <= stops[i][0]) {
          const [t0, c0] = stops[i - 1], [t1, c1] = stops[i];
          return new THREE.Color(c0).lerp(new THREE.Color(c1), (t - t0) / (t1 - t0));
        }
      }
      return new THREE.Color(stops[stops.length - 1][1]);
    };

    const PAL = {
      petal: [[0, "#3f0619"], [0.2, "#7c0f38"], [0.42, "#bf1f5c"], [0.64, "#e4517f"], [0.84, "#f594b1"], [1, "#fcd6df"]],
      innerPetal: [[0, "#4a0626"], [0.4, "#9a1050"], [0.75, "#d43c78"], [1, "#f287ac"]],
      edge: [[0, "#f6a9bf"], [0.55, "#fbc9d3"], [1, "#f1cf9f"]],
      centre: [[0, "#fbedc8"], [0.5, "#ecc58a"], [1, "#c9607f"]],
      stem: [[0, "#0d3524"], [0.5, "#1d6a45"], [1, "#4f9d6e"]],
      leaf: [[0, "#13492f"], [0.45, "#2f8f5c"], [1, "#a8d8b0"]],
      sepal: [[0, "#164a31"], [1, "#86c196"]]
    };

    const STEM = {
      P0: v3(0, 0, 0),
      P1: v3(0.75, 2.2, -0.4),
      P2: v3(-0.6, 4.25, 0.4),
      P3: v3(0.05, 6.0, 0.12)
    };

    const E = 1e-3;
    function layLine(pCtx, { S, line, next, t0, t1, fill = 1.3, minH = 0.012, maxH = 1, gap = 0.2, hScale = () => 1, decorate }) {
      const { picker, rnd } = pCtx;
      const at = (t, pose = 1) => S(...line(t), pose);
      const speed = (t) => at(t).distanceTo(at(t + E)) / E;
      const heightAt = (t) => {
        if (!next) return hScale(t);
        const P = at(t), T = at(t + E).sub(at(t - E)).normalize();
        const d = S(...next(t), 1).sub(P);
        d.addScaledVector(T, -d.dot(T));
        return Math.min(maxH, d.length() * fill * hScale(t));
      };

      let t = t0 + rnd() * 0.05 * (t1 - t0);
      let guard = 0;
      while (t < t1 && guard++ < 500) {
        const sp = speed(t);
        if (sp < 1e-5) break;
        const h = heightAt(t) * (0.84 + rnd() * 0.3);
        if (h < minH) { t += (minH * 2.5) / sp; continue; }
        const ph = picker.next(((t1 - t) * sp) / h);
        if (!ph) break;
        const len = ph.aspect * h;
        let dt = len / sp;
        dt = len / speed(t + dt / 2);
        if (t + dt > t1) break;
        pushWord(pCtx, { S, line, ta: t, tb: t + dt, h, ph, decorate });
        t += dt + (gap * h) / sp;
      }
    }

    function pushWord(pCtx, { S, line, ta, tb, h, ph, decorate }) {
      const tc = (ta + tb) / 2;
      const [ac, bc] = line(tc);
      const poses = [0, 1].map((pose) => {
        const Pa = S(...line(ta), pose), Pb = S(...line(tb), pose);
        const P = S(ac, bc, pose);
        const Su = S(ac + E, bc, pose).sub(S(ac - E, bc, pose)).multiplyScalar(1 / (2 * E));
        const Sv = S(ac, bc + E, pose).sub(S(ac, bc - E, pose)).multiplyScalar(1 / (2 * E));
        const T = Pb.clone().sub(Pa).normalize();
        if (!isFinite(T.x) || T.lengthSq() < 0.5) T.set(1, 0, 0);
        const N = Su.clone().cross(Sv);
        if (N.lengthSq() < 1e-14) N.set(0, 0, 1);
        N.normalize().addScaledVector(T, -N.dot(T)).normalize();
        const cx = N.dot(Pa.clone().add(Pb).multiplyScalar(0.5).sub(P));
        const qa = Sv.dot(T), qb = Su.dot(T);
        const Wq = Su.clone().multiplyScalar(qa).addScaledVector(Sv, qb);
        let cy = 0;
        if (Wq.length() > 1e-9) {
          const s = h / 2 / Wq.length();
          const Pl = S(ac + qa * s, bc + qb * s, pose);
          const Pr = S(ac - qa * s, bc - qb * s, pose);
          cy = N.dot(Pl.add(Pr).multiplyScalar(0.5).sub(P));
        }
        return { P, T, N, cx, cy, len: Pa.distanceTo(Pb) };
      });
      const w = { pose: poses, h, ph, tc, ab: [ac, bc] };
      decorate(w);
      pCtx.out.push(w);
    }

    // Build flower guides (density 0.65 keeps mobile & desktop 60fps smooth while looking rich)
    const density = Math.min(window.innerWidth, window.innerHeight) < 700 ? 0.58 : 0.78;
    const rnd = rng32(11);
    const pCtx = { rnd, picker: new Picker(entries, rnd), out: [] };
    const sp = (x) => x / Math.sqrt(density);

    const stemCurve = new THREE.CubicBezierCurve3(STEM.P0, STEM.P1, STEM.P2, STEM.P3);
    const headBase = STEM.P3.clone();
    const axis = STEM.P3.clone().sub(STEM.P2).normalize().lerp(v3(0, 1, 0), 0.55).normalize();
    const headQ = new THREE.Quaternion().setFromUnitVectors(v3(0, 1, 0), axis);
    const headM = new THREE.Matrix4().compose(headBase, headQ, v3(1, 1, 1));
    const toWorld = (p) => p.applyMatrix4(headM);
    const sway = (P) => clamp(P.y / headBase.y, 0, 1.3);

    // Stem
    const SEG = 300;
    const frames = { normals: [], binormals: [] };
    let Nn = v3(1, 0, 0);
    for (let i = 0; i <= SEG; i++) {
      const T = stemCurve.getTangent(i / SEG).normalize();
      Nn = Nn.clone().addScaledVector(T, -Nn.dot(T)).normalize();
      frames.normals.push(Nn);
      frames.binormals.push(T.clone().cross(Nn).normalize());
    }
    const stemR = (t) => 0.075 + 0.045 * Math.pow(1 - t, 1.4) + 0.06 * Math.pow(1 - smooth(t, 0, 0.05), 2);
    const stemS = (rScale) => (t, ang) => {
      const tt = clamp(t, 0, 1);
      const c = stemCurve.getPoint(tt);
      const i = Math.round(tt * SEG);
      const r = stemR(tt) * rScale;
      return c.addScaledVector(frames.normals[i], Math.cos(ang) * r).addScaledVector(frames.binormals[i], Math.sin(ang) * r);
    };
    for (const L of [{ n: 9, r: 1, tw: 1.7, c: 1 }, { n: 7, r: 0.7, tw: 1.25, c: 0.6 }]) {
      const S = stemS(L.r);
      for (let s = 0; s < L.n; s++) {
        const a0 = (s / L.n) * Math.PI * 2 + rnd() * 0.25;
        layLine(pCtx, {
          S,
          line: (t) => [t, a0 + L.tw * Math.PI * 2 * t],
          next: (t) => [t, a0 + (Math.PI * 2) / L.n + L.tw * Math.PI * 2 * t],
          t0: 0.004, t1: 0.995, fill: 1.25, maxH: 0.14,
          decorate: (w) => {
            const c = lerpColor(PAL.stem, w.tc + (rnd() - 0.5) * 0.18).multiplyScalar(L.c * (1 - 0.45 * smooth(w.tc, 0.85, 1)));
            Object.assign(w, { comp: COMP.STEM, color: c, delay: w.tc, hinge: w.pose[1].P.clone(), sway: sway(w.pose[1].P) });
          }
        });
      }
    }

    // 3 Serrated Leaves
    const leaves = [
      { t: 0.24, az: 205, L: 2.3, W: 0.66, elev: [80, 26], droop: [4, 46], fold: [1.2, 0.34], twist: 0.35 },
      { t: 0.43, az: 28, L: 2.0, W: 0.58, elev: [82, 30], droop: [4, 42], fold: [1.2, 0.3], twist: -0.4 },
      { t: 0.62, az: 118, L: 1.45, W: 0.44, elev: [84, 36], droop: [4, 36], fold: [1.2, 0.34], twist: 0.3 }
    ];
    leaves.forEach((lf, li) => {
      const base = stemCurve.getPoint(lf.t);
      const D = v3(Math.cos(lf.az * DEG), 0, Math.sin(lf.az * DEG));
      base.addScaledVector(D, stemR(lf.t) * 0.8);
      const up = v3(0, 1, 0), Lt = D.clone().cross(up).normalize();
      const N = 72;
      const mid = [0, 1].map((pose) => {
        const arr = [];
        let x = 0, y = 0;
        for (let i = 0; i <= N; i++) {
          const e = (lf.elev[pose] - lf.droop[pose] * Math.pow(i / N, 1.4)) * DEG;
          arr.push([x, y, e]);
          x += (Math.cos(e) * lf.L) / N;
          y += (Math.sin(e) * lf.L) / N;
        }
        return arr;
      });
      const shape = (u) => Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(clamp(u, 0, 1), 0.62))), 0.85);
      const S = (u, v, pose) => {
        const f = clamp(u, 0, 1) * N, i = Math.min(N - 1, Math.floor(f)), k = f - i;
        const A = mid[pose][i], B = mid[pose][i + 1];
        const x = A[0] + (B[0] - A[0]) * k, y = A[1] + (B[1] - A[1]) * k, e = A[2] + (B[2] - A[2]) * k;
        const nUp = D.clone().multiplyScalar(-Math.sin(e)).addScaledVector(up, Math.cos(e));
        const tw = lf.twist * u;
        const lat = Lt.clone().multiplyScalar(Math.cos(tw)).addScaledVector(nUp, Math.sin(tw));
        const nn = Lt.clone().multiplyScalar(-Math.sin(tw)).addScaledVector(nUp, Math.cos(tw));
        const w = lf.W * shape(u) * (pose === 0 ? 0.4 : 1);
        return base.clone().addScaledVector(D, x).addScaledVector(up, y).addScaledVector(lat, v * w)
          .addScaledVector(nn, lf.fold[pose] * Math.abs(v) * w * 0.8 + 0.04 * lf.W * Math.sin(u * 11 + v * 3) * v * v);
      };
      const hinge = S(0, 0, 1);
      const deco = (kind) => (w) => {
        const [u, v] = w.ab;
        const tone = kind === "rib" ? 0.92 : kind === "edge" ? 0.85 : 0.38 + 0.5 * Math.abs(v);
        const c = lerpColor(PAL.leaf, tone + (rnd() - 0.5) * 0.1);
        if (kind === "rib") c.multiplyScalar(1.1);
        Object.assign(w, {
          comp: COMP.LEAF, color: c, hinge, sway: sway(hinge),
          delay: clamp(li * 0.14 + u * 0.5 + Math.abs(v) * 0.16 + rnd() * 0.08, 0, 1), open: li * 0.2
        });
      };
      layLine(pCtx, { S, line: (t) => [t, 0], t0: 0.02, t1: 0.97, hScale: (t) => 0.035 + 0.045 * Math.sin(Math.PI * Math.min(1, t * 1.2)), decorate: deco("rib") });
      const veins = Math.round(28 * Math.sqrt(density)), kk = 0.38, du = 0.98 / veins;
      for (const side of [-1, 1]) {
        for (let j = 0; j < veins; j++) {
          const u0 = j * du + 0.02;
          layLine(pCtx, {
            S, line: (t) => [u0 + kk * t, side * t], next: (t) => [u0 + du + kk * t, side * t],
            t0: 0.07, t1: Math.min(0.93, (0.995 - u0) / kk), fill: 1.6, minH: 0.014, maxH: 0.12, decorate: deco("vein")
          });
        }
        layLine(pCtx, { S, line: (t) => [t, side * 0.985], t0: 0.03, t1: 0.985, hScale: () => 0.045, gap: 0.12, decorate: deco("edge") });
      }
    });

    // Shared Petal Guide (72 Petals + 5 Sepals)
    const petalShape = (u) => {
      const x = 2 * Math.pow(clamp(u, 0, 1), 1.3) - 1;
      return Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(x), 2.4)));
    };
    const sepalShape = (u) => Math.pow(Math.max(0, Math.sin(Math.PI * Math.pow(clamp(u, 0, 1), 0.55))), 1.1);

    function petalGuide(P) {
      const N = 64;
      const er = v3(Math.cos(P.theta), 0, Math.sin(P.theta));
      const cl = [0, 1].map((pose) => {
        const phi = P.phi[pose] * DEG, bend = P.bend[pose] * DEG;
        const arr = [];
        let rho = 0, y = 0;
        for (let k = 0; k <= N; k++) {
          const a = phi + bend * Math.pow(k / N, 1.5);
          arr.push([rho, y, a]);
          rho += (Math.sin(a) * P.L) / N;
          y += (Math.cos(a) * P.L) / N;
        }
        return arr;
      });
      const up = v3(0, 1, 0);
      return (u, v, pose) => {
        const f = clamp(u, 0, 1) * N, k = Math.min(N - 1, Math.floor(f)), q = f - k;
        const A = cl[pose][k], B = cl[pose][k + 1];
        const rho = P.r0 + A[0] + (B[0] - A[0]) * q, y = A[1] + (B[1] - A[1]) * q, a = A[2] + (B[2] - A[2]) * q;
        const w = P.W * P.shape(u);
        const s = v * w;
        const Rw = Math.max(rho, 0.1) / Math.max(P.wrap[pose], 0.05);
        const al = clamp(s / Rw, -2.6, 2.6);
        const c = er.clone().multiplyScalar(rho - Rw);
        const ea = v3(Math.cos(P.theta + al), 0, Math.sin(P.theta + al));
        const nin = ea.clone().multiplyScalar(-Math.cos(a)).addScaledVector(up, Math.sin(a));
        const cup = P.cup[pose] * w * v * v * (0.4 + 0.6 * u);
        const roll = P.roll[pose] * w * (smooth(u, 0.45, 1) * Math.pow(Math.abs(v), 2.5) + 0.45 * smooth(u, 0.8, 1));
        const ruffle = 0.05 * P.W * Math.sin(u * 11 + v * 4 + P.seed) * v * v * v * u;
        return toWorld(c.addScaledVector(ea, Rw).addScaledVector(up, y + P.lift).addScaledVector(nin, cup - roll + ruffle));
      };
    }

    const TINTS = [new THREE.Color("#9e0f3e"), new THREE.Color("#c2187a"), new THREE.Color("#f7c8d2"), new THREE.Color("#f2d9bf")];
    function drawPetal(P, comp, palette, k, dBase, openDelay) {
      const S = petalGuide(P);
      const tint = TINTS[Math.floor(rnd() * TINTS.length)], tintAmt = comp === COMP.PETAL ? 0.12 + rnd() * 0.22 : 0;
      const hinge = S(0, 0, 1);
      const K = Math.round(clamp((2 * P.W) / sp(0.082), 5, 30));
      const sheets = k > 0.35 || comp === COMP.SEPAL ? [0, 1] : [0];
      for (const sheet of sheets) {
        const off = -0.024 * P.W;
        const Ss = sheet
          ? (u, v, pose) => {
              const p = S(u, v, pose);
              const n = S(u + 1e-3, v, pose).sub(S(u - 1e-3, v, pose)).cross(S(u, v + 1e-3, pose).sub(S(u, v - 1e-3, pose))).normalize();
              return p.addScaledVector(n, off);
            }
          : S;
        for (let j = 0; j < K; j++) {
          const v0 = -1 + ((j + 0.5 + sheet * 0.5) * 2) / K;
          if (v0 >= 0.999) continue;
          layLine(pCtx, {
            S: Ss, line: (t) => [t, v0], next: (t) => [t, v0 + 2 / K], t0: 0.03, t1: 0.985,
            fill: 1.42, minH: 0.012, maxH: 0.13,
            decorate: (w) => {
              const u = w.tc;
              const tone = 0.06 + u * 0.78 + Math.abs(v0) * 0.08 + (rnd() - 0.5) * 0.12;
              const c = lerpColor(palette, tone);
              c.lerp(tint, tintAmt).multiplyScalar((0.55 + 0.45 * smooth(u, 0, 0.55)) * (sheet ? 0.55 : 1));
              Object.assign(w, { comp, color: c, hinge, delay: clamp(dBase + u * 0.06 + rnd() * 0.04, 0, 1), open: openDelay, sway: 1, aux: k });
            }
          });
        }
      }
      for (const side of [-1, 1]) {
        layLine(pCtx, {
          S, line: (t) => [t, side * 0.975], t0: 0.04, t1: 0.995, hScale: () => (comp === COMP.SEPAL ? 0.04 : 0.032 + 0.03 * k), gap: 0.1,
          decorate: (w) => {
            const c = comp === COMP.SEPAL ? lerpColor(PAL.sepal, 0.9) : lerpColor(PAL.edge, rnd() * 0.7 + 0.3 * w.tc).lerp(tint, tintAmt).multiplyScalar(0.62 + 0.18 * k);
            Object.assign(w, { comp, color: c, hinge, delay: clamp(dBase + 0.03 + w.tc * 0.05, 0, 1), open: openDelay, sway: 1, aux: k });
          }
        });
      }
    }

    for (let i = 0; i < 5; i++) {
      drawPetal({
        theta: (i / 5) * Math.PI * 2 + 0.3, r0: 0.34, L: 1.05 + rnd() * 0.2, W: 0.3, lift: -0.12, seed: rnd() * 6,
        shape: sepalShape, phi: [12, 118 + rnd() * 10], bend: [-14, 26], wrap: [0.9, 0.2], cup: [0.6, 0.3], roll: [0, 0]
      }, COMP.SEPAL, PAL.sepal, 0.5, 0.16 + rnd() * 0.06, rnd() * 0.04);
    }

    const NP = 72;
    for (let i = 0; i < NP; i++) {
      const k = i / (NP - 1);
      const j = () => rnd() - 0.5;
      drawPetal({
        theta: i * GOLDEN + j() * 0.15,
        r0: 0.26 + 0.34 * k,
        L: (0.5 + 1.9 * Math.pow(k, 0.75)) * (0.92 + rnd() * 0.16),
        W: (0.34 + 0.98 * Math.pow(k, 0.62)) * (0.9 + rnd() * 0.2),
        lift: 0.16 * (1 - k) - 0.04,
        seed: rnd() * 6,
        shape: petalShape,
        phi: [3 + 16 * k, 5 + 100 * Math.pow(k, 1.3) + j() * 10],
        bend: [-(8 + 58 * Math.pow(k, 1.2)), 14 + 52 * k + j() * 8],
        wrap: [1.0, Math.max(0.12, 0.95 - 0.8 * k)],
        cup: [1.0, 0.95 - 0.5 * k],
        roll: [0, 0.4 * k]
      }, COMP.PETAL, k < 0.3 ? PAL.innerPetal : PAL.petal, k, (1 - k) * 0.66, clamp((1 - k) * 0.72 + rnd() * 0.05, 0, 1));
    }

    // Spiral Center Domes
    const domes = [
      { R: 0.27, hgt: 0.16, lift: 0.08, arms: 5, turns: 3.6, dir: 1 },
      { R: 0.17, hgt: 0.12, lift: 0.17, arms: 4, turns: 2.6, dir: -1 }
    ];
    domes.forEach((d, di) => {
      const dome = (r) => d.hgt * Math.pow(Math.max(0, 1 - (r / d.R) ** 2), 0.7);
      const S = (r, ang) => toWorld(v3(r * Math.cos(ang), d.lift + dome(r), r * Math.sin(ang)));
      for (let a = 0; a < d.arms; a++) {
        const a0 = (a / d.arms) * Math.PI * 2 + di;
        layLine(pCtx, {
          S,
          line: (t) => [d.R * t, a0 + d.dir * d.turns * Math.PI * 2 * t],
          next: (t) => [d.R * t, a0 + (d.dir * Math.PI * 2) / d.arms + d.dir * d.turns * Math.PI * 2 * t],
          t0: 0.06, t1: 0.99, fill: 1.4, minH: 0.006, maxH: 0.05,
          hScale: (t) => 0.55 + 0.45 * t,
          decorate: (w) => {
            const t = w.ab[0] / d.R;
            const c = lerpColor(PAL.centre, t * 0.9 + (rnd() - 0.5) * 0.12).multiplyScalar(0.8 + 0.2 * t);
            Object.assign(w, { comp: COMP.CENTRE, color: c, hinge: w.pose[1].P.clone(), delay: clamp(0.92 - 0.14 - di * 0.02 + rnd() * 0.02, 0, 1), sway: 1 });
          }
        });
      }
    });

    // Pack into GPU InstancedBufferGeometry attributes
    const words = pCtx.out;
    const count = words.length;
    document.getElementById("lang-counter").textContent = `${count.toLocaleString()} words • 117 languages`;

    const A = (k) => new Float32Array(count * k);
    const at = {
      iPos0: A(3), iPos1: A(3), iTan0: A(3), iTan1: A(3), iNrm0: A(3), iNrm1: A(3), iHinge: A(3),
      iUV: A(4), iShape: A(4), iFrom: A(4), iColor: A(4), iMeta: A(4)
    };
    words.forEach((w, i) => {
      const [p0, p1] = w.pose;
      p0.P.toArray(at.iPos0, i * 3); p1.P.toArray(at.iPos1, i * 3);
      p0.T.toArray(at.iTan0, i * 3); p1.T.toArray(at.iTan1, i * 3);
      p0.N.toArray(at.iNrm0, i * 3); p1.N.toArray(at.iNrm1, i * 3);
      w.hinge.toArray(at.iHinge, i * 3);
      at.iUV.set(w.ph.uv, i * 4);
      at.iShape.set([p1.len, w.h, p1.cx, p1.cy], i * 4);
      const a = rnd() * Math.PI * 2, el = (rnd() - 0.35) * 1.1, rad = 1.4 + rnd() * 2.8;
      at.iFrom.set([Math.cos(a) * Math.cos(el) * rad, Math.sin(el) * rad, Math.sin(a) * Math.cos(el) * rad, w.delay], i * 4);
      at.iColor.set([w.color.r, w.color.g, w.color.b, rnd()], i * 4);
      at.iMeta.set([w.comp, w.open ?? 0, w.sway ?? 0, w.aux ?? 0], i * 4);
    });

    // ---------------------------------------------------------
    // 3. Exact GLSL Shaders from wordShaders.js
    // ---------------------------------------------------------
    const vertexShader = /* glsl */ `
      attribute vec3 iPos0, iPos1, iTan0, iTan1, iNrm0, iNrm1, iHinge;
      attribute vec4 iUV, iShape, iFrom, iColor, iMeta;

      uniform float uTime, uGrow, uAssemble, uBudScale, uBloom, uLeaf, uLeafOpen, uSway;
      uniform vec3 uB0, uB1, uB2, uB3, uHeadBase;

      varying vec2 vUv;
      varying vec4 vRect;
      varying vec3 vColor;
      varying float vVis, vFly, vElec;
      varying vec3 vNeon;

      vec3 bez(float t) {
        float s = 1.0 - t;
        return s*s*s*uB0 + 3.0*s*s*t*uB1 + 3.0*s*t*t*uB2 + t*t*t*uB3;
      }

      mat3 rotZX(float az, float ax) {
        float cz = cos(az), sz = sin(az), cx = cos(ax), sx = sin(ax);
        return mat3(cz, sz, 0., -sz, cz, 0., 0., 0., 1.) * mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx);
      }

      void main() {
        float comp = iMeta.x;
        float seed = iColor.w;
        vUv = uv;
        vRect = iUV;
        vec2 p = position.xy;
        float len = iShape.x, h = iShape.y;

        float local, uo, raw, rate;
        if (comp < 0.5) {
          raw = (uGrow * 1.07 - iFrom.w) / 0.07;
          rate = 1.5;
          uo = 1.0;
        } else if (comp < 1.5) {
          raw = (uLeaf - iFrom.w * 0.72) / 0.28;
          rate = 3.5;
          uo = smoothstep(0.0, 1.0, clamp((uLeafOpen - iMeta.y * 0.6) / 0.4, 0.0, 1.0));
        } else {
          raw = (uAssemble - iFrom.w * 0.94) / 0.06;
          rate = 1.8;
          uo = comp < 2.5 ? 1.0 : smoothstep(0.0, 1.0, clamp((uBloom - iMeta.y) / 0.26, 0.0, 1.0));
        }
        local = clamp(raw, 0.0, 1.0);
        vElec = raw < 1.0 ? 1.0 : exp(-(raw - 1.0) * rate);
        vNeon = comp < 1.5 ? vec3(0.18, 1.0, 0.42) : mix(vec3(1.0, 0.1, 0.5), vec3(1.0, 0.28, 0.78), seed);

        vec3 d0 = iPos0 - iHinge, d1 = iPos1 - iHinge;
        vec3 target = iHinge + normalize(mix(d0, d1, uo) + 1e-6) * mix(length(d0), length(d1), uo);
        vec3 T = normalize(mix(iTan0, iTan1, uo));
        vec3 N = normalize(mix(iNrm0, iNrm1, uo));
        N = normalize(N - dot(N, T) * T);

        float scale = 1.0;
        if (comp > 1.5) {
          target = bez(uGrow) + uBudScale * (target - uHeadBase);
          scale = uBudScale;
        }

        float sw = iMeta.z * uSway;
        mat3 R = rotZX(sw * 0.028 * sin(uTime * 0.5), sw * 0.02 * sin(uTime * 0.37 + 1.3));
        target = R * target;
        T = R * T;
        N = R * N;
        vec3 B = cross(N, T);

        len *= scale;
        h *= scale;
        vec3 surf = T * (p.x * len) + B * (p.y * h) + N * (iShape.z * scale * 4.0 * p.x * p.x + iShape.w * scale * 4.0 * p.y * p.y);

        float e = 1.0 - pow(1.0 - local, 3.0);
        vec3 O = target + iFrom.xyz;
        if (O.y < 0.2) O.y = 0.2 + fract(seed * 13.0);
        vec3 swirl = vec3(sin(seed * 81.0), 0.4 + cos(seed * 37.0) * 0.5, cos(seed * 53.0)) * 0.9;
        vec3 C = mix(O, target, 0.45) + swirl + cross(normalize(target - O + 1e-5), vec3(0.0, 1.0, 0.0)) * 1.1;
        vec3 pos = (1.0 - e) * (1.0 - e) * O + 2.0 * (1.0 - e) * e * C + e * e * target;

        vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
        vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
        float settle = smoothstep(0.55, 1.0, local);
        vec3 bill = (camRight * p.x * len + camUp * p.y * h) * mix(0.35, 1.0, e);
        vec3 wp = pos + mix(bill, surf, settle);

        vVis = smoothstep(0.02, 0.45, local);
        vFly = 1.0 - settle;

        vec3 V = normalize(cameraPosition - wp);
        vec3 L = normalize(vec3(0.45, 0.85, 0.55));
        float diff = abs(dot(N, L));
        float rim = pow(1.0 - abs(dot(N, V)), 3.0);
        vec3 base = iColor.rgb;
        vColor = base * (0.35 + 0.85 * diff) * vec3(1.0, 0.95, 0.97) + vec3(1.0, 0.86, 0.62) * rim * 0.16 * (0.3 + dot(base, vec3(0.33)));
        if (wp.y < 0.0) vVis = 0.0;

        gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
      }
    `;

    const solidFragment = /* glsl */ `
      uniform sampler2D uMap;
      varying vec2 vUv;
      varying vec4 vRect;
      varying vec3 vColor;
      varying float vVis, vFly, vElec;
      varying vec3 vNeon;

      void main() {
        if (vVis < 0.002) discard;
        float x = gl_FrontFacing ? vUv.x : 1.0 - vUv.x;
        vec2 uv = vec2(mix(vRect.x, vRect.z, x), mix(vRect.y, vRect.w, vUv.y));
        float a = texture2D(uMap, uv).a;
        float th = mix(0.95, 0.38, vVis);
        float cov = smoothstep(th - 0.16, th + 0.16, a);
        if (cov < 0.01) discard;
        vec3 col = vColor * (1.0 + 0.45 * vFly) + vec3(1.0, 0.9, 0.75) * 0.1 * vFly;
        col = mix(col, vNeon * 1.45, vElec * 0.92);
        gl_FragColor = vec4(col, cov);
      }
    `;

    // ---------------------------------------------------------
    // 4. Three.js Scene, Reflective Mirror Floor & GSAP Timeline
    // ---------------------------------------------------------
    const width = container.clientWidth || 360;
    const height = container.clientHeight || 380;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#070306");
    scene.fog = new THREE.FogExp2("#070306", 0.025);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 250);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enabled = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.45;
    controls.minDistance = 2.5;
    controls.maxDistance = 28;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.enablePan = false;

    // Glossy Black Planar Mirror Floor
    const mirror = new Reflector(new THREE.PlaneGeometry(80, 80), {
      clipBias: 0.003,
      textureWidth: Math.floor(width * 1.5),
      textureHeight: Math.floor(height * 1.5),
      color: 0x22171e
    });
    mirror.rotation.x = -Math.PI / 2;
    scene.add(mirror);

    // Instanced Typography Mesh
    const basePlane = new THREE.PlaneGeometry(1, 1, 8, 1);
    const instGeo = new THREE.InstancedBufferGeometry();
    instGeo.index = basePlane.index;
    instGeo.setAttribute("position", basePlane.getAttribute("position"));
    instGeo.setAttribute("uv", basePlane.getAttribute("uv"));
    const four = new Set(["iUV", "iShape", "iFrom", "iColor", "iMeta"]);
    for (const [k, arr] of Object.entries(at)) {
      instGeo.setAttribute(k, new THREE.InstancedBufferAttribute(arr, four.has(k) ? 4 : 3));
    }
    instGeo.instanceCount = count;

    const uniforms = {
      uTime: { value: 0 },
      uGrow: { value: 0.06 },
      uAssemble: { value: 0 },
      uBudScale: { value: 0.16 },
      uBloom: { value: 0 },
      uLeaf: { value: 0 },
      uLeafOpen: { value: 0 },
      uSway: { value: 0 },
      uB0: { value: STEM.P0 },
      uB1: { value: STEM.P1 },
      uB2: { value: STEM.P2 },
      uB3: { value: STEM.P3 },
      uHeadBase: { value: headBase },
      uMap: { value: atlasTex }
    };

    const solidMat = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader: solidFragment,
      side: THREE.DoubleSide,
      transparent: true
    });

    const flowerMesh = new THREE.Mesh(instGeo, solidMat);
    flowerMesh.frustumCulled = false;
    scene.add(flowerMesh);

    // Warm Floating Air Motes
    const dustCount = 350;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.5 + Math.pow(Math.random(), 0.7) * 12;
      dustPos.set([Math.cos(a) * r, Math.random() * 11, Math.sin(a) * r], i * 3);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    const dustPoints = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: "#ffb8d0", size: 0.06, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending })
    );
    scene.add(dustPoints);

    // GSAP Master Growth Timeline (Compressed smoothly to 18s so she sees full bloom quickly, then free orbit)
    const cam = { radius: 4.5, az: 32, el: 14, follow: 1, ty: 1.2 };
    const camTarget = new THREE.Vector3(0, 1, 0);
    const tmp = new THREE.Vector3();
    let freeOrbit = false;
    let tl = null;

    function startTimeline() {
      if (tl) tl.kill();
      freeOrbit = false;
      controls.enabled = false;
      Object.assign(uniforms, {
        uGrow: { value: 0.06 }, uAssemble: { value: 0 }, uBudScale: { value: 0.16 },
        uBloom: { value: 0 }, uLeaf: { value: 0 }, uLeafOpen: { value: 0 }, uSway: { value: 0 }
      });
      solidMat.uniforms = uniforms;
      Object.assign(cam, { radius: 4.5, az: 32, el: 14, follow: 1, ty: 1.2 });

      tl = gsap.timeline({
        onComplete: () => {
          freeOrbit = true;
          controls.target.copy(camTarget);
          controls.enabled = true;
          controls.update();
        }
      });

      tl.to(uniforms.uAssemble, { value: 1, duration: 13, ease: "none" }, 4.5)
        .to(uniforms.uBudScale, { value: 1, duration: 6.5, ease: "power1.inOut" }, 0.3)
        .to(uniforms.uGrow, { value: 1, duration: 8.5, ease: "sine.inOut" }, 0.6)
        .to(uniforms.uLeaf, { value: 1, duration: 5.5, ease: "sine.inOut" }, 2.5)
        .to(uniforms.uLeafOpen, { value: 1, duration: 5.0, ease: "sine.inOut" }, 5.0)
        .to(uniforms.uBloom, { value: 1, duration: 8.5, ease: "sine.inOut" }, 6.0)
        .to(uniforms.uSway, { value: 1, duration: 3.0, ease: "sine.inOut" }, 13.0)
        .to(cam, { radius: 7.4, az: 68, el: 15, duration: 6.5, ease: "sine.inOut" }, 0)
        .to(cam, { radius: 9.6, az: 118, el: 22, duration: 4.5, ease: "sine.inOut" }, 6.5)
        .to(cam, { radius: 11.2, az: 172, el: 28, follow: 0.55, ty: 5.4, duration: 4.5, ease: "sine.inOut" }, 11.0)
        .to(cam, { radius: 15.5, az: 220, el: 12, follow: 0, ty: 3.6, duration: 3.0, ease: "sine.inOut" }, 15.5);
    }

    startTimeline();

    let lastTime = performance.now();
    function animate(now) {
      requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      uniforms.uTime.value += dt;
      dustPoints.rotation.y += dt * 0.06;

      if (!freeOrbit) {
        stemCurve.getPoint(uniforms.uGrow.value, tmp);
        tmp.y += 0.3 + 0.5 * uniforms.uBudScale.value;
        const fixed = new THREE.Vector3(0, cam.ty, 0);
        camTarget.copy(fixed).lerp(tmp, cam.follow);
        const aspect = width / height;
        const r = cam.radius / Math.min(1, aspect * 0.95);
        const az = cam.az * DEG, el = cam.el * DEG;
        camera.position.set(
          camTarget.x + r * Math.cos(el) * Math.sin(az),
          Math.max(0.3, camTarget.y + r * Math.sin(el)),
          camTarget.z + r * Math.cos(el) * Math.cos(az)
        );
        camera.lookAt(camTarget);
      } else {
        controls.update();
      }

      renderer.render(scene, camera);
    }
    requestAnimationFrame(animate);

    return { replay: startTimeline };
  }
});
