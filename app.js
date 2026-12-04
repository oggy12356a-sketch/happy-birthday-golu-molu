(() => {
  "use strict";

  const FILM_DURATION = 9.8;

  const THEMES = {
    sakura: {
      treeTrunk: "#3f1c19",
      treeTwig: "#5a2b26",
      heartHighlight: "#ffb6cf",
      heartMid: "#eb3f79",
      heartDeep: "#a91448",
      heartGlow: "rgba(232, 92, 134, 0.30)",
      bowWood: "#3b1b16",
      bowHighlight: "#7b4338",
      arrowShaft: "#5e2d26",
      arrowFletch: "#d63164",
      petals: [
        "#f9a8c4",
        "#f582a9",
        "#ec5487",
        "#ffc7da",
        "#df326b",
        "#f796b7"
      ]
    },
    crimson: {
      treeTrunk: "#391718",
      treeTwig: "#552325",
      heartHighlight: "#ff9bb0",
      heartMid: "#d9214b",
      heartDeep: "#8a0c2a",
      heartGlow: "rgba(214, 40, 79, 0.30)",
      bowWood: "#351615",
      bowHighlight: "#703832",
      arrowShaft: "#542423",
      arrowFletch: "#be193e",
      petals: [
        "#f26a88",
        "#e03b60",
        "#c51d44",
        "#ff9bb2",
        "#a81337",
        "#f57f9b"
      ]
    },
    peach: {
      treeTrunk: "#44221c",
      treeTwig: "#63362c",
      heartHighlight: "#ffd0ba",
      heartMid: "#eb5e5a",
      heartDeep: "#b52d34",
      heartGlow: "rgba(235, 118, 96, 0.28)",
      bowWood: "#422119",
      bowHighlight: "#864b3a",
      arrowShaft: "#633226",
      arrowFletch: "#de504d",
      petals: [
        "#ffbfa6",
        "#f8937c",
        "#eb6b62",
        "#ffd9c8",
        "#dd4d4a",
        "#fca88e"
      ]
    }
  };

  const DEDICATED_PROFILE = Object.freeze({
    name: "Yashwini",
    role: "bestie",
    dateShort: "Dec 6",
    dateLong: "December 6"
  });

  const DEFAULTS = {
    name: DEDICATED_PROFILE.name,
    lead: "A whole new year ahead... make it count",
    title: "Happy Birthday",
    note: "To the bestie who turns ordinary days into core memories — December 6 belongs to you.",
    from: "Always your bestie ♥",
    theme: "sakura"
  };

  // Exclusive 3-track birthday playlist (no other songs)
  const PLAYLIST_TRACKS = [
    {
      id: 0,
      title: "Reflections (Sped Up)",
      artist: "The Neighbourhood",
      stepMs: 200,
      filterHz: 2900,
      wave: "triangle",
      // F#m -> D -> A -> E dreamy sped-up arpeggio
      arp: [
        369.99, 440.0, 554.37, 659.25, 554.37, 440.0, 369.99, 554.37,
        293.66, 369.99, 440.0, 587.33, 440.0, 369.99, 293.66, 440.0,
        220.0, 329.63, 440.0, 554.37, 440.0, 329.63, 220.0, 440.0,
        329.63, 415.3, 493.88, 659.25, 493.88, 415.3, 329.63, 493.88
      ],
      lead: {
        0: 739.99, 3: 880.0, 6: 659.25,
        8: 739.99, 11: 880.0, 14: 587.33,
        16: 659.25, 19: 880.0, 22: 554.37,
        24: 659.25, 27: 830.61, 30: 739.99
      },
      bass: { 0: 185.0, 8: 146.83, 16: 110.0, 24: 164.81 }
    },
    {
      id: 1,
      title: "Sweater Weather (Sped Up)",
      artist: "The Neighbourhood",
      stepMs: 208,
      filterHz: 2500,
      wave: "sine",
      // Cm -> Ab -> Eb -> Bb warm sped-up indie progression
      arp: [
        261.63, 311.13, 392.0, 466.16, 392.0, 311.13, 261.63, 392.0,
        207.65, 261.63, 311.13, 392.0, 311.13, 261.63, 207.65, 311.13,
        311.13, 392.0, 466.16, 622.25, 466.16, 392.0, 311.13, 466.16,
        233.08, 293.66, 349.23, 466.16, 349.23, 293.66, 233.08, 349.23
      ],
      lead: {
        0: 523.25, 2: 622.25, 5: 587.33,
        8: 622.25, 11: 783.99, 14: 622.25,
        16: 622.25, 19: 698.46, 22: 587.33,
        24: 587.33, 27: 698.46, 30: 523.25
      },
      bass: { 0: 130.81, 8: 103.83, 16: 155.56, 24: 116.54 }
    },
    {
      id: 2,
      title: "Blue",
      artist: "Billie Eilish",
      stepMs: 263,
      filterHz: 2100,
      wave: "sine",
      // Dm -> Bb -> F -> C dreamy atmospheric mix
      arp: [
        293.66, 349.23, 440.0, 523.25, 440.0, 349.23, 293.66, 440.0,
        233.08, 293.66, 349.23, 440.0, 349.23, 293.66, 233.08, 349.23,
        174.61, 261.63, 349.23, 440.0, 349.23, 261.63, 174.61, 349.23,
        261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 261.63, 392.0
      ],
      lead: {
        0: 698.46, 4: 659.25, 8: 587.33, 12: 523.25,
        16: 698.46, 20: 659.25, 24: 587.33, 28: 523.25
      },
      bass: { 0: 146.83, 8: 116.54, 16: 174.61, 24: 130.81 }
    }
  ];

  // DOM References: Chapter I (Film)
  const filmSection = document.getElementById("filmSection");
  const canvas = document.getElementById("filmCanvas");
  const ctx = canvas.getContext("2d");

  const poemGlow = document.getElementById("poemGlow");
  const poemLead = document.getElementById("poemLead");
  const poemTitle = document.getElementById("poemTitle");
  const poemRecipient = document.getElementById("poemRecipient");
  const poemNote = document.getElementById("poemNote");
  const stageHint = document.getElementById("stageHint");
  const continueToCakeBtn = document.getElementById("continueToCakeBtn");
  const filmProgress = document.getElementById("filmProgress");
  const progressFill = document.getElementById("progressFill");

  // Shared Nav Controls
  const chapterNav = document.getElementById("chapterNav");
  const musicBtn = document.getElementById("musicBtn");
  const musicBtnLabel = document.getElementById("musicBtnLabel");
  const playlistToggleBtn = document.getElementById("playlistToggleBtn");
  const musicDrawer = document.getElementById("musicDrawer");
  const trackList = document.getElementById("trackList");
  const musicSourceStatus = document.getElementById("musicSourceStatus");
  const replayBtn = document.getElementById("replayBtn");

  // DOM References: Chapter II (Cake Salon)
  const cakeSection = document.getElementById("cakeSection");
  const cakeEffectsCanvas = document.getElementById("cakeEffectsCanvas");
  const cakeCtx = cakeEffectsCanvas.getContext("2d");
  const cakeAmbientGlow = document.getElementById("cakeAmbientGlow");
  const cakeSvgWrap = document.getElementById("cakeSvgWrap");
  const cakeKnife = document.getElementById("cakeKnife");
  const cakeCutGap = document.getElementById("cakeCutGap");
  const cakeSubHint = document.getElementById("cakeSubHint");
  const cakePanelTitle = document.getElementById("cakePanelTitle");
  const cakePanelDesc = document.getElementById("cakePanelDesc");

  const stepLightControls = document.getElementById("stepLightControls");
  const stepWishControls = document.getElementById("stepWishControls");
  const stepCutControls = document.getElementById("stepCutControls");
  const stepCelebrateControls = document.getElementById("stepCelebrateControls");

  const litCounter = document.getElementById("litCounter");
  const lightAllBtn = document.getElementById("lightAllBtn");
  const secretWishInput = document.getElementById("secretWishInput");
  const breathStatusText = document.getElementById("breathStatusText");
  const breathFill = document.getElementById("breathFill");
  const blowHoldBtn = document.getElementById("blowHoldBtn");
  const micBlowBtn = document.getElementById("micBlowBtn");
  const savedWishBadge = document.getElementById("savedWishBadge");
  const cutCakeBtn = document.getElementById("cutCakeBtn");
  const resetCakeBtn = document.getElementById("resetCakeBtn");
  const toLetterBtn = document.getElementById("toLetterBtn");

  const platedSliceCard = document.getElementById("platedSliceCard");
  const sliceBody = document.getElementById("sliceBody");
  const slicePlateNote = document.getElementById("slicePlateNote");
  const biteBtn = document.getElementById("biteBtn");

  // DOM References: Chapter III (Letter & Wish Cards)
  const letterSection = document.getElementById("letterSection");
  const envelopeCard = document.getElementById("envelopeCard");
  const envelopeHint = document.getElementById("envelopeHint");
  const letterSalutation = document.getElementById("letterSalutation");
  const letterBody = document.getElementById("letterBody");
  const letterSignoff = document.getElementById("letterSignoff");
  const wishCardsGrid = document.getElementById("wishCardsGrid");
  const wishesCollectedText = document.getElementById("wishesCollectedText");
  const replayJourneyBtn = document.getElementById("replayJourneyBtn");

  // Film State
  let config = loadConfigFromURL();
  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  let filmStartMs = performance.now();
  let lastFrameMs = filmStartMs;
  let elapsed = 0;
  let isFilmVisible = true;

  let treeModel = null;
  let breezePetals = [];
  let burstPetals = [];
  let miniHearts = [];
  let impactTriggered = false;
  let seedPopTriggered = false;
  let arrowAudioPlayed = false;

  // Cake State
  const candleEls = Array.from(document.querySelectorAll(".candle"));
  const flavorChips = Array.from(document.querySelectorAll(".flavor-chip"));
  const ritualStepEls = Array.from(document.querySelectorAll(".ritual-step"));

  let cakePhase = "light"; // light | wish | cut | celebrate
  let litStates = [false, false, false, false, false];
  let blownStates = [false, false, false, false, false];
  let breathLevel = 0;
  let isHoldingBlow = false;
  let sliceBites = 0;
  let cakeConfetti = [];
  let lastCakeFrameMs = performance.now();
  let micStream = null;
  let micAnalyser = null;
  let micAudioCtx = null;

  // Letter State
  let flippedWishes = new Set();

  // Deterministic PRNG for balanced organic branches & canopy
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function easeOutCubic(t) {
    const x = clamp(t, 0, 1);
    return 1 - Math.pow(1 - x, 3);
  }

  function easeInOutCubic(t) {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  }

  function easeOutBack(t) {
    const x = clamp(t, 0, 1);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  }

  // Exclusive 3-Track Audio Engine (Autoplay + Local MP3 + Built-in Synth Mix)
  class BirthdayPlaylistEngine {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.delay = null;
      this.filterNode = null;
      this.isPlaying = false;
      this.userMuted = false;
      this.awaitingGesture = false;
      this.gestureBound = false;
      this.timer = null;
      this.step = 0;
      this.currentTrackIndex = 0;
      this.audioEl = typeof Audio === "function" ? new Audio() : null;
      if (this.audioEl) {
        this.audioEl.loop = true;
        this.audioEl.volume = 0.72;
      }
      this.customTrackUrls = { 0: "", 1: "", 2: "" };
      this.customTrackLabels = { 0: "", 1: "", 2: "" };
    }

    ensureContext() {
      if (this.ctx) {
        if (this.ctx.state === "suspended" && typeof this.ctx.resume === "function") {
          this.ctx.resume().catch(() => {});
        }
        return true;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      this.ctx = new AudioCtx();
      this.ctx.onstatechange = () => {
        if (this.ctx && this.ctx.state === "running" && this.isPlaying && !this.userMuted) {
          this.awaitingGesture = false;
          if (!this.customTrackUrls[this.currentTrackIndex] && this.timer === null) {
            this.startSynthInterval(this.getCurrentTrack());
          }
          updateMusicButtonUI();
        }
      };
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.22;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 2600;

      this.delay = this.ctx.createDelay(1.0);
      this.delay.delayTime.value = 0.28;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.26;
      const delayMix = this.ctx.createGain();
      delayMix.gain.value = 0.28;

      filter.connect(this.master);
      filter.connect(this.delay);
      this.delay.connect(delayFeedback);
      delayFeedback.connect(this.delay);
      this.delay.connect(delayMix);
      delayMix.connect(this.master);
      this.master.connect(this.ctx.destination);
      this.filterNode = filter;
      return true;
    }

    bindGestureUnlocker() {
      if (this.gestureBound) return;
      this.gestureBound = true;
      // Only events that browsers treat as valid user activation for audio
      const events = ["click", "touchend", "pointerup", "keydown"];
      const detach = () => {
        events.forEach((evt) => window.removeEventListener(evt, unlock, true));
        this.gestureBound = false;
      };
      const unlock = () => {
        if (!this.awaitingGesture || this.userMuted) {
          detach();
          return;
        }
        const customUrl = this.customTrackUrls[this.currentTrackIndex];
        if (customUrl && this.audioEl) {
          const p = this.audioEl.play();
          if (p && typeof p.then === "function") {
            p.then(() => {
              this.awaitingGesture = false;
              detach();
              updateMusicButtonUI();
            }).catch(() => {});
          }
          return;
        }
        if (this.ctx && typeof this.ctx.resume === "function") {
          this.ctx.resume().then(() => {
            if (this.ctx && this.ctx.state === "running") {
              this.awaitingGesture = false;
              detach();
              if (this.isPlaying && !this.userMuted && this.timer === null) {
                this.startSynthInterval(this.getCurrentTrack());
              }
              updateMusicButtonUI();
            }
          }).catch(() => {});
        }
      };
      events.forEach((evt) => window.addEventListener(evt, unlock, { capture: true, passive: true }));
    }

    playTone(freq, duration = 1.1, volume = 0.12, type = "sine") {
      if (!this.ensureContext()) return;
      if (this.ctx.state === "suspended") return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(freq * 2, now);

      const harmonicGain = this.ctx.createGain();
      harmonicGain.gain.value = 0.12;

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      harmonic.connect(harmonicGain);
      harmonicGain.connect(gain);
      gain.connect(this.filterNode);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + duration + 0.05);
      harmonic.stop(now + duration + 0.05);
    }

    playSFX(freq, duration = 0.9, volume = 0.13) {
      this.playTone(freq, duration, volume, "sine");
    }

    playArrowTwang() {
      if (!this.isPlaying || this.awaitingGesture || !this.ensureContext()) return;
      if (this.ctx.state === "suspended") return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.24);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
      osc.connect(gain);
      gain.connect(this.filterNode);
      osc.start(now);
      osc.stop(now + 0.3);
    }

    playHeartChime() {
      if (!this.isPlaying || this.awaitingGesture) return;
      this.playTone(698.46, 1.4, 0.12);
      setTimeout(() => {
        if (this.isPlaying) this.playTone(880.0, 1.5, 0.1);
      }, 90);
      setTimeout(() => {
        if (this.isPlaying) this.playTone(1046.5, 1.8, 0.09);
      }, 190);
    }

    playCutAccent() {
      this.playSFX(739.99, 1.0, 0.11);
      setTimeout(() => this.playSFX(987.77, 1.2, 0.1), 110);
      if (!this.isPlaying && !this.userMuted) {
        this.start();
      }
    }

    getCurrentTrack() {
      return PLAYLIST_TRACKS[this.currentTrackIndex] || PLAYLIST_TRACKS[0];
    }

    setLocalTrackUrl(index, url, label) {
      this.customTrackUrls[index] = url;
      this.customTrackLabels[index] = label || "MP3 Loaded";
      updateMusicButtonUI();
      if (this.isPlaying && this.currentTrackIndex === index) {
        this.stopPlaybackOnly();
        this.start();
      }
    }

    selectTrack(index) {
      const nextIdx = clamp(Number(index) || 0, 0, PLAYLIST_TRACKS.length - 1);
      this.currentTrackIndex = nextIdx;
      this.userMuted = false;
      this.step = 0;
      if (this.audioEl) {
        this.audioEl.currentTime = 0;
      }
      updateMusicButtonUI();
      this.stopPlaybackOnly();
      this.start();
    }

    restartFromBeginning() {
      this.step = 0;
      if (this.audioEl) {
        try {
          this.audioEl.currentTime = 0;
        } catch (_) {
          // Ignore if metadata not loaded yet
        }
      }
      if (!this.userMuted) {
        this.start();
      }
    }

    stopPlaybackOnly() {
      if (this.timer !== null) {
        clearInterval(this.timer);
        this.timer = null;
      }
      if (this.audioEl) {
        this.audioEl.pause();
      }
    }

    start() {
      const track = this.getCurrentTrack();
      const customUrl = this.customTrackUrls[track.id];
      if (customUrl && this.audioEl) {
        if (this.timer !== null) {
          clearInterval(this.timer);
          this.timer = null;
        }
        if (this.audioEl.getAttribute("src") !== customUrl) {
          this.audioEl.setAttribute("src", customUrl);
        }
        this.isPlaying = true;
        this.userMuted = false;
        if (this.audioEl.paused) {
          const playPromise = this.audioEl.play();
          if (playPromise && typeof playPromise.then === "function") {
            playPromise
              .then(() => {
                this.awaitingGesture = false;
                updateMusicButtonUI();
              })
              .catch(() => {
                this.awaitingGesture = true;
                this.bindGestureUnlocker();
                updateMusicButtonUI();
              });
          }
        }
        updateMusicButtonUI();
        return;
      }

      this.stopPlaybackOnly();
      this.isPlaying = true;
      this.userMuted = false;
      this.startSynthLoop(track);
      updateMusicButtonUI();
    }

    startSynthInterval(track) {
      if (this.timer !== null) {
        clearInterval(this.timer);
        this.timer = null;
      }
      if (this.filterNode && this.ctx) {
        this.filterNode.frequency.setValueAtTime(track.filterHz, this.ctx.currentTime);
      }
      this.tick();
      this.timer = window.setInterval(() => this.tick(), track.stepMs);
    }

    startSynthLoop(track) {
      if (!this.ensureContext()) return;
      if (this.ctx.state === "suspended") {
        this.awaitingGesture = true;
        this.bindGestureUnlocker();
        if (typeof this.ctx.resume === "function") {
          this.ctx.resume()
            .then(() => {
              if (this.ctx.state === "running" && this.isPlaying && !this.userMuted) {
                this.awaitingGesture = false;
                this.startSynthInterval(track);
                updateMusicButtonUI();
              }
            })
            .catch(() => {});
        }
        return;
      }
      this.awaitingGesture = false;
      this.startSynthInterval(track);
    }

    tick() {
      if (!this.isPlaying || this.awaitingGesture) return;
      if (this.ctx && this.ctx.state === "suspended") {
        this.awaitingGesture = true;
        this.bindGestureUnlocker();
        return;
      }
      const track = this.getCurrentTrack();
      const idx = this.step % track.arp.length;
      this.playTone(track.arp[idx], 0.9, 0.085, track.wave);
      if (track.lead[idx]) {
        this.playTone(track.lead[idx], 1.25, 0.07, "sine");
      }
      if (track.bass[idx]) {
        this.playTone(track.bass[idx], 1.4, 0.065, "sine");
      }
      this.step += 1;
    }

    stop() {
      this.isPlaying = false;
      this.userMuted = true;
      this.awaitingGesture = false;
      this.stopPlaybackOnly();
      updateMusicButtonUI();
    }

    toggle() {
      if (this.isPlaying && !this.awaitingGesture) {
        this.stop();
      } else {
        this.start();
      }
    }
  }

  const music = new BirthdayPlaylistEngine();

  function updateMusicButtonUI() {
    const track = music.getCurrentTrack();
    const audiblyPlaying = music.isPlaying && !music.awaitingGesture;
    musicBtn.setAttribute("aria-pressed", String(audiblyPlaying));
    musicBtnLabel.textContent = audiblyPlaying
      ? `${track.title} (Playing)`
      : track.title;
    if (stageHint) {
      stageHint.classList.toggle("is-visible", music.awaitingGesture && !music.userMuted);
    }

    const rows = Array.from(trackList.querySelectorAll(".track-row"));
    rows.forEach((row) => {
      const idx = Number(row.dataset.trackIndex);
      row.classList.toggle("is-selected", idx === music.currentTrackIndex);
      const uploadLabel = row.querySelector(".track-upload-btn");
      if (uploadLabel) {
        const hasFile = Boolean(music.customTrackUrls[idx]);
        uploadLabel.classList.toggle("has-file", hasFile);
        const span = uploadLabel.querySelector("span");
        if (span) span.textContent = hasFile ? "MP3 ✓" : "MP3";
      }
    });

    const activeCustom = Boolean(music.customTrackUrls[track.id]);
    musicSourceStatus.textContent = activeCustom
      ? `Track ${track.id + 1}: Playing attached MP3 (${music.customTrackLabels[track.id]})`
      : `Track ${track.id + 1}: ${track.title} · built-in synth mix (attach MP3 anytime)`;
  }

  // IndexedDB persistence for user-attached MP3 files (zero backend needed)
  function openAudioDB() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open("yashwiniBirthdayAudio", 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("tracks")) {
          db.createObjectStore("tracks");
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveTrackBlobToDB(trackIndex, file) {
    try {
      const db = await openAudioDB();
      const tx = db.transaction("tracks", "readwrite");
      tx.objectStore("tracks").put({ name: file.name, blob: file }, String(trackIndex));
    } catch (_) {
      // Ignore storage errors in private browsing
    }
  }

  async function restoreSavedAudioTracks() {
    // 1. Check optional audio/manifest.json over HTTP without 404 errors
    if (window.location.protocol && window.location.protocol.startsWith("http") && typeof fetch === "function") {
      try {
        const resp = await fetch("audio/manifest.json", { cache: "no-store" });
        if (resp.ok) {
          const manifest = await resp.json();
          [0, 1, 2].forEach((idx) => {
            const filename = manifest[String(idx)];
            if (typeof filename === "string" && filename.trim()) {
              music.setLocalTrackUrl(idx, `audio/${filename.trim()}`, filename.trim());
            }
          });
        }
      } catch (_) {
        // Ignore if offline or manifest absent
      }
    }

    // 2. Restore user-picked MP3 files from IndexedDB
    try {
      const db = await openAudioDB();
      const tx = db.transaction("tracks", "readonly");
      const store = tx.objectStore("tracks");
      [0, 1, 2].forEach((idx) => {
        const req = store.get(String(idx));
        req.onsuccess = () => {
          const rec = req.result;
          if (rec && rec.blob) {
            const url = URL.createObjectURL(rec.blob);
            music.setLocalTrackUrl(idx, url, rec.name);
          }
        };
      });
    } catch (_) {
      // Ignore storage unavailable
    }
  }

  // URL Parameter Configuration (Yashwini's name & Dec 6 dedication remain unchangeable)
  function loadConfigFromURL() {
    const params = new URLSearchParams(window.location.search);
    const theme = params.get("theme");
    const rawTrack = params.get("track");
    const parsedTrack = rawTrack !== null ? Number(rawTrack) : 0;
    const trackIndex =
      !Number.isNaN(parsedTrack) && parsedTrack >= 0 && parsedTrack < PLAYLIST_TRACKS.length
        ? parsedTrack
        : 0;
    return {
      name: DEDICATED_PROFILE.name,
      lead: (params.get("lead") || DEFAULTS.lead).slice(0, 90),
      title: (params.get("title") || DEFAULTS.title).slice(0, 48),
      note: (params.get("note") || DEFAULTS.note).slice(0, 220),
      from: (params.get("from") || DEFAULTS.from).slice(0, 40),
      theme: THEMES[theme] ? theme : DEFAULTS.theme,
      trackIndex
    };
  }

  function applyConfigToDOM() {
    document.body.setAttribute("data-theme", config.theme);
    poemLead.textContent = config.lead || DEFAULTS.lead;
    poemTitle.textContent = config.title || DEFAULTS.title;
    poemNote.textContent = config.note || DEFAULTS.note;

    // Name is permanently locked to Yashwini (bestie · Dec 6)
    poemRecipient.hidden = false;
    poemRecipient.textContent = `for my bestie ${DEDICATED_PROFILE.name} · ${DEDICATED_PROFILE.dateShort} ♥`;
    document.title = `Happy Birthday, ${DEDICATED_PROFILE.name} ♥ — ${DEDICATED_PROFILE.dateShort} · a little film`;
    letterSalutation.textContent = `Dearest Bestie ${DEDICATED_PROFILE.name},`;

    letterBody.textContent =
      `Happy ${DEDICATED_PROFILE.dateLong}! ${config.note || DEFAULTS.note} Here is to another luminous year of laughs, memories, and cheering each other on.`;
    letterSignoff.textContent = config.from || DEFAULTS.from;
  }

  // ======================================================
  // CHAPTER I: FILM ENGINE (Bow -> Heart -> Growing Tree)
  // ======================================================
  function getSceneLayout() {
    const phone = width <= 600;
    const compact = width <= 860;
    if (phone) {
      return {
        compact: true,
        bowPos: { x: width * 0.21, y: height * 0.72 },
        heartPos: { x: width * 0.77, y: height * 0.49 },
        heartSize: clamp(Math.min(width, height) * 0.085, 26, 40),
        bowScale: clamp(Math.min(width, height) * 0.0014, 0.54, 0.85),
        treeBase: { x: width * 0.56, y: height * 1.015 },
        treeScale: Math.min(height * 0.39, width * 0.72)
      };
    }
    if (compact) {
      return {
        compact: true,
        bowPos: { x: width * 0.23, y: height * 0.74 },
        heartPos: { x: width * 0.74, y: height * 0.45 },
        heartSize: clamp(Math.min(width, height) * 0.085, 28, 46),
        bowScale: clamp(Math.min(width, height) * 0.0014, 0.58, 0.95),
        treeBase: { x: width * 0.56, y: height * 1.01 },
        treeScale: Math.min(height * 0.44, width * 0.76)
      };
    }
    return {
      compact: false,
      bowPos: { x: width * 0.33, y: height * 0.64 },
      heartPos: { x: width * 0.65, y: height * 0.34 },
      heartSize: clamp(Math.min(width, height) * 0.068, 34, 54),
      bowScale: clamp(Math.min(width, height) * 0.00118, 0.72, 1.15),
      treeBase: { x: width * 0.705, y: height * 1.015 },
      treeScale: Math.min(height * 0.62, width * 0.45)
    };
  }

  function buildTreeModel() {
    const layout = getSceneLayout();
    const rng = mulberry32(20261204);
    const branches = [];
    const blossoms = [];
    const palette = THEMES[config.theme].petals;

    const baseX = layout.treeBase.x;
    const baseY = layout.treeBase.y;
    const scale = layout.treeScale;

    const trunkTopX = baseX - scale * 0.025;
    const trunkTopY = baseY - scale * 0.44;
    const trunkCtrlX = baseX + scale * 0.018;
    const trunkCtrlY = baseY - scale * 0.22;
    const baseWidth = clamp(scale * 0.036, 12, 24);

    branches.push({
      p0: { x: baseX, y: baseY },
      cp: { x: trunkCtrlX, y: trunkCtrlY },
      p1: { x: trunkTopX, y: trunkTopY },
      w0: baseWidth,
      w1: baseWidth * 0.52,
      depth: 0,
      startT: 2.5,
      endT: 3.4
    });

    function addBranch(x0, y0, angle, length, width0, depth, startT) {
      const endX = x0 + Math.cos(angle) * length;
      const endY = y0 + Math.sin(angle) * length;
      const bend = (rng() - 0.5) * length * 0.24;
      const perpAngle = angle + Math.PI / 2;
      const cpX = (x0 + endX) * 0.5 + Math.cos(perpAngle) * bend;
      const cpY = (y0 + endY) * 0.5 + Math.sin(perpAngle) * bend;
      const width1 = width0 * (depth >= 4 ? 0.46 : 0.6);
      const growDur = 0.5 + depth * 0.06;
      const endT = startT + growDur;

      branches.push({
        p0: { x: x0, y: y0 },
        cp: { x: cpX, y: cpY },
        p1: { x: endX, y: endY },
        w0: width0,
        w1: width1,
        depth,
        startT,
        endT
      });

      if (depth >= 3) {
        const count = depth === 3 ? 3 : depth === 4 ? 5 : 6;
        for (let i = 0; i < count; i++) {
          const along = 0.28 + rng() * 0.85;
          const bx =
            (1 - along) * (1 - along) * x0 +
            2 * (1 - along) * along * cpX +
            along * along * endX;
          const by =
            (1 - along) * (1 - along) * y0 +
            2 * (1 - along) * along * cpY +
            along * along * endY;

          const spread = scale * (depth === 5 ? 0.075 : 0.052);
          const ox = bx + (rng() - 0.5) * spread * 2;
          const oy = by + (rng() - 0.5) * spread * 1.6;

          blossoms.push({
            x: ox,
            y: oy,
            size: clamp(scale * (0.011 + rng() * 0.014), 4.5, 13),
            angle: (rng() - 0.5) * 1.4,
            color: palette[Math.floor(rng() * palette.length)],
            alpha: 0.56 + rng() * 0.34,
            bloomT: Math.max(4.45, endT - 0.25 + rng() * 2.1),
            swayPhase: rng() * Math.PI * 2,
            swaySpeed: 0.9 + rng() * 1.1,
            isHeart: rng() > 0.26
          });
        }
      }

      if (depth >= 5) return;

      const numChildren = depth === 1 ? 2 : rng() > 0.28 ? 2 : 3;
      const baseSpread = depth === 1 ? 0.44 : depth === 2 ? 0.4 : 0.36;

      for (let i = 0; i < numChildren; i++) {
        const offsetFactor = numChildren === 2 ? (i === 0 ? -1 : 1) : i - 1;
        const nextAngle =
          angle +
          offsetFactor * (baseSpread + (rng() - 0.5) * 0.16) +
          (rng() - 0.5) * 0.08;
        const clampedAngle = clamp(nextAngle, -Math.PI * 0.94, -Math.PI * 0.08);
        const nextLen = length * (0.68 + rng() * 0.14);
        const nextStart = endT - 0.12 + rng() * 0.08;
        addBranch(endX, endY, clampedAngle, nextLen, width1, depth + 1, nextStart);
      }
    }

    const forkSpecs = [
      { angle: -Math.PI / 2 - 0.46, len: scale * 0.22, w: baseWidth * 0.48, delay: 3.32 },
      { angle: -Math.PI / 2 - 0.05, len: scale * 0.25, w: baseWidth * 0.5, delay: 3.38 },
      { angle: -Math.PI / 2 + 0.42, len: scale * 0.21, w: baseWidth * 0.46, delay: 3.34 }
    ];

    for (const spec of forkSpecs) {
      addBranch(trunkTopX, trunkTopY, spec.angle, spec.len, spec.w, 1, spec.delay);
    }

    const crownCenterX = trunkTopX - scale * 0.015;
    const crownCenterY = trunkTopY - scale * 0.27;
    for (let i = 0; i < 48; i++) {
      const a = rng() * Math.PI * 2;
      const r = Math.sqrt(rng());
      const rx = scale * 0.26 * r;
      const ry = scale * 0.2 * r;
      blossoms.push({
        x: crownCenterX + Math.cos(a) * rx,
        y: crownCenterY + Math.sin(a) * ry,
        size: clamp(scale * (0.012 + rng() * 0.015), 5, 13.5),
        angle: (rng() - 0.5) * 1.4,
        color: palette[Math.floor(rng() * palette.length)],
        alpha: 0.52 + rng() * 0.34,
        bloomT: 4.7 + rng() * 2.7,
        swayPhase: rng() * Math.PI * 2,
        swaySpeed: 0.8 + rng() * 1.0,
        isHeart: rng() > 0.22
      });
    }

    blossoms.sort((a, b) => b.size - a.size);

    treeModel = {
      layout,
      branches,
      blossoms,
      crownCenter: { x: crownCenterX, y: crownCenterY },
      crownRadius: { x: scale * 0.28, y: scale * 0.22 }
    };
  }

  function resizeCanvases() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cakeRect = cakeSection.getBoundingClientRect();
    const cw = Math.max(1, cakeRect.width || width);
    const ch = Math.max(1, cakeRect.height || height);
    cakeEffectsCanvas.width = Math.floor(cw * dpr);
    cakeEffectsCanvas.height = Math.floor(ch * dpr);
    cakeEffectsCanvas.style.width = `${cw}px`;
    cakeEffectsCanvas.style.height = `${ch}px`;
    cakeCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    buildTreeModel();
  }

  function traceHeartPath(c, x, y, size) {
    const s = size;
    c.beginPath();
    c.moveTo(x, y + s * 0.35);
    c.bezierCurveTo(x - s * 0.04, y + s * 0.16, x - s * 0.58, y - s * 0.06, x - s * 0.56, y - s * 0.4);
    c.bezierCurveTo(x - s * 0.54, y - s * 0.72, x - s * 0.12, y - s * 0.74, x, y - s * 0.42);
    c.bezierCurveTo(x + s * 0.12, y - s * 0.74, x + s * 0.54, y - s * 0.72, x + s * 0.56, y - s * 0.4);
    c.bezierCurveTo(x + s * 0.58, y - s * 0.06, x + s * 0.04, y + s * 0.16, x, y + s * 0.35);
    c.closePath();
  }

  function drawGlossyHeart(x, y, size, opacity, pulse = 1, glowBoost = 0) {
    if (opacity <= 0.01) return;
    const theme = THEMES[config.theme];
    const r = size * 2.55;

    ctx.save();
    ctx.globalAlpha = opacity;

    const aura = ctx.createRadialGradient(x, y - size * 0.15, size * 0.15, x, y, r);
    aura.addColorStop(0, theme.heartGlow);
    aura.addColorStop(0.55, "rgba(235, 130, 155, 0.10)");
    aura.addColorStop(1, "rgba(235, 130, 155, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(x, y);
    ctx.scale(pulse, pulse);
    ctx.shadowColor = theme.heartGlow;
    ctx.shadowBlur = 18 + glowBoost * 20;
    ctx.shadowOffsetY = 6;

    const grad = ctx.createRadialGradient(-size * 0.24, -size * 0.42, size * 0.08, 0, -size * 0.1, size * 1.05);
    grad.addColorStop(0, theme.heartHighlight);
    grad.addColorStop(0.42, theme.heartMid);
    grad.addColorStop(1, theme.heartDeep);

    traceHeartPath(ctx, 0, size * 0.22, size * 1.45);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    ctx.save();
    ctx.translate(-size * 0.28, -size * 0.32);
    ctx.rotate(-0.48);
    const spec = ctx.createRadialGradient(0, 0, 1, 0, 0, size * 0.24);
    spec.addColorStop(0, "rgba(255, 255, 255, 0.72)");
    spec.addColorStop(0.65, "rgba(255, 255, 255, 0.22)");
    spec.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = spec;
    ctx.beginPath();
    ctx.ellipse(0, 0, size * 0.22, size * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  function drawArrow(x, y, angle, length, opacity, scale = 1, embedded = false) {
    if (opacity <= 0.01) return;
    const theme = THEMES[config.theme];
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    if (embedded) {
      ctx.fillStyle = "rgba(88, 12, 34, 0.35)";
      ctx.beginPath();
      ctx.ellipse(0, 0, 3.2, 4.4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = theme.arrowShaft;
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-length * 0.65, 0);
      ctx.lineTo(0, 0);
      ctx.stroke();

      ctx.fillStyle = theme.arrowFletch;
      ctx.beginPath();
      ctx.moveTo(-length * 0.67, 0);
      ctx.lineTo(-length * 0.84, -6.5);
      ctx.lineTo(-length * 0.71, -1);
      ctx.lineTo(-length * 0.61, -5.5);
      ctx.lineTo(-length * 0.55, 0);
      ctx.lineTo(-length * 0.61, 5.5);
      ctx.lineTo(-length * 0.71, 1);
      ctx.lineTo(-length * 0.84, 6.5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      return;
    }

    ctx.strokeStyle = theme.arrowShaft;
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-length * 0.6, 0);
    ctx.lineTo(length * 0.45, 0);
    ctx.stroke();

    ctx.fillStyle = theme.arrowFletch;
    ctx.beginPath();
    ctx.moveTo(-length * 0.62, 0);
    ctx.lineTo(-length * 0.78, -6);
    ctx.lineTo(-length * 0.66, -1);
    ctx.lineTo(-length * 0.56, -5);
    ctx.lineTo(-length * 0.5, 0);
    ctx.lineTo(-length * 0.56, 5);
    ctx.lineTo(-length * 0.66, 1);
    ctx.lineTo(-length * 0.78, 6);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#4f2222";
    ctx.beginPath();
    ctx.moveTo(length * 0.54, 0);
    ctx.lineTo(length * 0.36, -4.5);
    ctx.lineTo(length * 0.4, 0);
    ctx.lineTo(length * 0.36, 4.5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  function drawCupidBow(pos, angle, scale, drawAmount, vibration, opacity) {
    if (opacity <= 0.01) return;
    const theme = THEMES[config.theme];
    const span = 56 * scale;
    const bend = drawAmount * 8 * scale;
    const stringPull = drawAmount * 28 * scale + vibration * 10 * scale;

    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(pos.x, pos.y);
    ctx.rotate(angle);

    const topTip = { x: -12 * scale - bend * 0.5, y: -span };
    const botTip = { x: -12 * scale - bend * 0.5, y: span };

    ctx.strokeStyle = "rgba(85, 58, 52, 0.78)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(topTip.x, topTip.y);
    ctx.lineTo(-14 * scale - stringPull, 0);
    ctx.lineTo(botTip.x, botTip.y);
    ctx.stroke();

    ctx.strokeStyle = theme.bowWood;
    ctx.lineWidth = 4.4 * scale;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(topTip.x, topTip.y);
    ctx.bezierCurveTo(14 * scale - bend * 0.25, -span * 0.56, 20 * scale, -span * 0.2, 14 * scale, 0);
    ctx.bezierCurveTo(20 * scale, span * 0.2, 14 * scale - bend * 0.25, span * 0.56, botTip.x, botTip.y);
    ctx.stroke();

    ctx.strokeStyle = theme.bowHighlight;
    ctx.lineWidth = 1.3 * scale;
    ctx.beginPath();
    ctx.moveTo(10 * scale, -span * 0.42);
    ctx.quadraticCurveTo(16 * scale, 0, 10 * scale, span * 0.42);
    ctx.stroke();

    ctx.fillStyle = "#2b1310";
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(10 * scale, -9 * scale, 7 * scale, 18 * scale, 3 * scale);
    } else {
      ctx.rect(10 * scale, -9 * scale, 7 * scale, 18 * scale);
    }
    ctx.fill();

    ctx.restore();
  }

  function evalQuadPoint(p0, cp, p1, t) {
    const u = 1 - t;
    return {
      x: u * u * p0.x + 2 * u * t * cp.x + t * t * p1.x,
      y: u * u * p0.y + 2 * u * t * cp.y + t * t * p1.y
    };
  }

  function evalQuadTangent(p0, cp, p1, t) {
    return {
      x: 2 * (1 - t) * (cp.x - p0.x) + 2 * t * (p1.x - cp.x),
      y: 2 * (1 - t) * (cp.y - p0.y) + 2 * t * (p1.y - cp.y)
    };
  }

  function drawTaperedBranch(branch, progress) {
    if (progress <= 0.005) return;
    const theme = THEMES[config.theme];
    const p = clamp(progress, 0, 1);
    const steps = branch.depth === 0 ? 18 : 10;
    const leftPts = [];
    const rightPts = [];

    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * p;
      const pt = evalQuadPoint(branch.p0, branch.cp, branch.p1, t);
      const tan = evalQuadTangent(branch.p0, branch.cp, branch.p1, t);
      const len = Math.hypot(tan.x, tan.y) || 1;
      const nx = -tan.y / len;
      const ny = tan.x / len;
      const w = lerp(branch.w0, branch.w1, t) * 0.5;
      leftPts.push({ x: pt.x + nx * w, y: pt.y + ny * w });
      rightPts.push({ x: pt.x - nx * w, y: pt.y - ny * w });
    }

    const tipPt = evalQuadPoint(branch.p0, branch.cp, branch.p1, p);
    const tipRadius = lerp(branch.w0, branch.w1, p) * 0.48;

    ctx.fillStyle = branch.depth <= 1 ? theme.treeTrunk : theme.treeTwig;
    ctx.beginPath();
    ctx.moveTo(leftPts[0].x, leftPts[0].y);
    for (let i = 1; i < leftPts.length; i++) {
      ctx.lineTo(leftPts[i].x, leftPts[i].y);
    }
    for (let i = rightPts.length - 1; i >= 0; i--) {
      ctx.lineTo(rightPts[i].x, rightPts[i].y);
    }
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.arc(tipPt.x, tipPt.y, Math.max(0.7, tipRadius), 0, Math.PI * 2);
    ctx.fill();
  }

  function drawPetalShapeOn(targetCtx, x, y, size, angle, color, alpha, isHeart) {
    if (size <= 0.4 || alpha <= 0.01) return;
    targetCtx.save();
    targetCtx.globalAlpha = alpha;
    targetCtx.translate(x, y);
    targetCtx.rotate(angle);
    targetCtx.fillStyle = color;

    if (isHeart) {
      traceHeartPath(targetCtx, 0, size * 0.2, size * 1.15);
      targetCtx.fill();
    } else {
      targetCtx.beginPath();
      targetCtx.moveTo(0, -size * 0.55);
      targetCtx.bezierCurveTo(size * 0.52, -size * 0.25, size * 0.45, size * 0.45, 0, size * 0.55);
      targetCtx.bezierCurveTo(-size * 0.45, size * 0.45, -size * 0.52, -size * 0.25, 0, -size * 0.55);
      targetCtx.closePath();
      targetCtx.fill();
    }
    targetCtx.restore();
  }

  function spawnImpactMiniHearts(x, y) {
    const palette = THEMES[config.theme].petals;
    for (let i = 0; i < 14; i++) {
      const spreadAngle = -Math.PI / 2 + (Math.random() - 0.5) * 1.3;
      const speed = 26 + Math.random() * 54;
      miniHearts.push({
        x: x + (Math.random() - 0.5) * 26,
        y: y + (Math.random() - 0.5) * 18,
        vx: Math.cos(spreadAngle) * speed * 0.65,
        vy: Math.sin(spreadAngle) * speed - 10,
        size: 4.5 + Math.random() * 6.5,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 0,
        maxLife: 1.15 + Math.random() * 0.85,
        wobble: Math.random() * Math.PI * 2
      });
    }
  }

  function spawnBreezePetal(x, y) {
    const palette = THEMES[config.theme].petals;
    breezePetals.push({
      x,
      y,
      vx: -(24 + Math.random() * 42),
      vy: 14 + Math.random() * 28,
      size: 4.5 + Math.random() * 6.5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 2.2,
      swayAmp: 12 + Math.random() * 18,
      swayFreq: 1.2 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 0.58 + Math.random() * 0.34,
      age: 0,
      isHeart: Math.random() > 0.35
    });
  }

  function spawnCursorBurst(x, y) {
    const palette = THEMES[config.theme].petals;
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.4;
      const sp = 35 + Math.random() * 65;
      burstPetals.push({
        x,
        y,
        vx: Math.cos(a) * sp - 12,
        vy: Math.sin(a) * sp - 18,
        size: 5 + Math.random() * 6.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 3.4,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 0,
        maxLife: 1.9 + Math.random() * 0.9,
        isHeart: Math.random() > 0.25
      });
    }
  }

  function updateTypographyReveals(t) {
    poemGlow.classList.toggle("is-visible", t >= 3.85);
    poemLead.classList.toggle("is-visible", t >= 4.0);
    poemTitle.classList.toggle("is-visible", t >= 5.05);
    poemRecipient.classList.toggle("is-visible", t >= 6.2);
    poemNote.classList.toggle("is-visible", t >= 7.0);
    continueToCakeBtn.classList.toggle("is-visible", t >= 6.9);

    stageHint.classList.toggle("is-visible", music.awaitingGesture && !music.userMuted);

    const pct = clamp((t / FILM_DURATION) * 100, 0, 100);
    progressFill.style.width = `${pct.toFixed(2)}%`;
    filmProgress.classList.toggle("is-hidden", t >= FILM_DURATION + 0.6);
  }

  function restartFilm() {
    filmStartMs = performance.now();
    lastFrameMs = filmStartMs;
    elapsed = 0;
    miniHearts = [];
    breezePetals = [];
    burstPetals = [];
    impactTriggered = false;
    seedPopTriggered = false;
    arrowAudioPlayed = false;
    music.restartFromBeginning();
    buildTreeModel();
    updateTypographyReveals(elapsed);
  }

  function renderFilmFrame(nowMs) {
    const dt = Math.min(0.05, (nowMs - lastFrameMs) / 1000);
    lastFrameMs = nowMs;
    elapsed = (nowMs - filmStartMs) / 1000;

    if (!isFilmVisible) {
      requestAnimationFrame(renderFilmFrame);
      return;
    }

    const t = elapsed;
    const layout = treeModel.layout;
    const theme = THEMES[config.theme];

    ctx.clearRect(0, 0, width, height);
    updateTypographyReveals(t);

    if (t < 2.6) {
      const dx = layout.heartPos.x - layout.bowPos.x;
      const dy = layout.heartPos.y - layout.bowPos.y;
      const bowAngle = Math.atan2(dy, dx);

      let bowOpacity = 0;
      if (t < 0.32) {
        bowOpacity = easeOutCubic(t / 0.32);
      } else if (t < 1.65) {
        bowOpacity = 1;
      } else if (t < 2.05) {
        bowOpacity = 1 - easeInOutCubic((t - 1.65) / 0.4);
      }

      let drawAmount = 0;
      let stringVibration = 0;
      if (t >= 0.25 && t < 0.85) {
        drawAmount = easeInOutCubic((t - 0.25) / 0.6);
      } else if (t >= 0.85 && t < 1.45) {
        const st = t - 0.85;
        stringVibration = Math.sin(st * 42) * Math.exp(-st * 6.2);
      }

      if (t >= 0.85 && !arrowAudioPlayed) {
        arrowAudioPlayed = true;
        music.playArrowTwang();
      }

      drawCupidBow(layout.bowPos, bowAngle, layout.bowScale, drawAmount, stringVibration, bowOpacity);

      let hx = layout.heartPos.x;
      let hy = layout.heartPos.y;
      let hSize = layout.heartSize;
      let hOpacity = clamp(t / 0.35, 0, 1);
      let glowBoost = 0;
      const pulse = 1 + 0.036 * Math.sin(t * 7.2);

      if (t >= 1.15 && t < 1.7) {
        const impP = (t - 1.15) / 0.55;
        glowBoost = Math.sin(impP * Math.PI);
        ctx.save();
        ctx.strokeStyle = theme.heartMid;
        ctx.globalAlpha = (1 - impP) * 0.48;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(hx, hy, layout.heartSize * (0.8 + impP * 2.1), 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      if (t >= 1.82) {
        const dropP = easeInOutCubic((t - 1.82) / 0.72);
        const startX = layout.heartPos.x;
        const startY = layout.heartPos.y;
        const targetX = layout.treeBase.x;
        const targetY = height - 10;
        const arcPeakX = lerp(startX, targetX, 0.5) + 28;
        hx = lerp(startX, targetX, dropP) + Math.sin(dropP * Math.PI) * (arcPeakX - lerp(startX, targetX, 0.5));
        hy = lerp(startY, targetY, dropP * dropP);
        hSize = lerp(layout.heartSize, 8, dropP);
        if (dropP > 0.85) {
          hOpacity = lerp(1, 0, (dropP - 0.85) / 0.15);
        }
      }

      if (t >= 1.15 && !impactTriggered) {
        impactTriggered = true;
        spawnImpactMiniHearts(layout.heartPos.x, layout.heartPos.y);
        music.playHeartChime();
      }

      if (t >= 2.46 && !seedPopTriggered) {
        seedPopTriggered = true;
        spawnImpactMiniHearts(layout.treeBase.x, height - 10);
      }

      drawGlossyHeart(hx, hy, hSize, hOpacity, t >= 1.82 ? 1 : pulse, glowBoost);

      if (t < 0.85) {
        const pullback = drawAmount * 28 * layout.bowScale;
        const ax = layout.bowPos.x - Math.cos(bowAngle) * pullback;
        const ay = layout.bowPos.y - Math.sin(bowAngle) * pullback;
        drawArrow(ax, ay, bowAngle, 68 * layout.bowScale, bowOpacity, 1, false);
      } else if (t >= 0.85 && t < 1.15) {
        const flyP = easeOutCubic((t - 0.85) / 0.3);
        const ax = lerp(layout.bowPos.x, layout.heartPos.x - Math.cos(bowAngle) * 14, flyP);
        const ay = lerp(layout.bowPos.y, layout.heartPos.y - Math.sin(bowAngle) * 14, flyP);
        drawArrow(ax, ay, bowAngle, 72 * layout.bowScale, 1, 1, false);
      } else if (t >= 1.15 && t < 1.98) {
        const embedFade = t > 1.65 ? 1 - (t - 1.65) / 0.33 : 1;
        const entryX = hx - Math.cos(bowAngle) * hSize * 0.14;
        const entryY = hy - Math.sin(bowAngle) * hSize * 0.14;
        drawArrow(entryX, entryY, bowAngle, 56 * layout.bowScale, embedFade, 0.92, true);
      }
    }

    for (let i = miniHearts.length - 1; i >= 0; i--) {
      const mh = miniHearts[i];
      mh.life += dt;
      if (mh.life >= mh.maxLife) {
        miniHearts.splice(i, 1);
        continue;
      }
      mh.x += mh.vx * dt + Math.sin(mh.life * 6 + mh.wobble) * 10 * dt;
      mh.y += mh.vy * dt;
      const alpha = Math.sin((mh.life / mh.maxLife) * Math.PI) * 0.9;
      drawPetalShapeOn(ctx, mh.x, mh.y, mh.size, 0, mh.color, alpha, true);
    }

    if (t >= 2.42 && t < 3.2) {
      const rp = (t - 2.42) / 0.78;
      ctx.save();
      ctx.strokeStyle = theme.heartMid;
      ctx.globalAlpha = (1 - rp) * 0.45;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(layout.treeBase.x, height - 6, 12 + rp * 54, 4 + rp * 14, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (t >= 2.5) {
      for (const b of treeModel.branches) {
        if (t < b.startT) continue;
        const progress = easeOutCubic((t - b.startT) / (b.endT - b.startT));
        drawTaperedBranch(b, progress);
      }

      if (t >= 4.45) {
        for (const bl of treeModel.blossoms) {
          if (t < bl.bloomT) continue;
          const popP = clamp((t - bl.bloomT) / 0.65, 0, 1);
          const scaleFactor = easeOutBack(popP);
          const sway = popP >= 1 ? Math.sin(t * bl.swaySpeed + bl.swayPhase) * 1.8 : 0;
          const rotSway = popP >= 1 ? Math.sin(t * bl.swaySpeed * 0.8 + bl.swayPhase) * 0.08 : 0;

          drawPetalShapeOn(
            ctx,
            bl.x + sway,
            bl.y + sway * 0.35,
            bl.size * scaleFactor,
            bl.angle + rotSway,
            bl.color,
            bl.alpha * Math.min(1, popP * 1.4),
            bl.isHeart
          );
        }
      }
    }

    if (t >= 4.6) {
      const targetCount = layout.compact ? 18 : 26;
      if (breezePetals.length < targetCount && Math.random() < dt * 5.2) {
        const cc = treeModel.crownCenter;
        const cr = treeModel.crownRadius;
        const spawnX = cc.x + (Math.random() - 0.35) * cr.x * 1.3;
        const spawnY = cc.y + (Math.random() - 0.55) * cr.y * 1.25;
        spawnBreezePetal(spawnX, spawnY);
      }
    }

    for (let i = breezePetals.length - 1; i >= 0; i--) {
      const p = breezePetals[i];
      p.age += dt;
      p.x += (p.vx + Math.sin(p.age * p.swayFreq + p.phase) * p.swayAmp) * dt;
      p.y += (p.vy + Math.cos(p.age * p.swayFreq * 0.8 + p.phase) * 7) * dt;
      p.angle += p.spin * dt;

      if (p.x < -40 || p.y > height + 40) {
        breezePetals.splice(i, 1);
        continue;
      }

      const fadeIn = clamp(p.age / 0.7, 0, 1);
      const edgeFade = p.y > height * 0.86 ? clamp((height - p.y) / (height * 0.14), 0, 1) : 1;
      drawPetalShapeOn(ctx, p.x, p.y, p.size, p.angle, p.color, p.alpha * fadeIn * edgeFade, p.isHeart);
    }

    for (let i = burstPetals.length - 1; i >= 0; i--) {
      const bp = burstPetals[i];
      bp.life += dt;
      if (bp.life >= bp.maxLife) {
        burstPetals.splice(i, 1);
        continue;
      }
      bp.vy += 28 * dt;
      bp.vx *= 0.992;
      bp.x += bp.vx * dt;
      bp.y += bp.vy * dt;
      bp.angle += bp.spin * dt;
      const alpha = (1 - bp.life / bp.maxLife) * 0.88;
      drawPetalShapeOn(ctx, bp.x, bp.y, bp.size, bp.angle, bp.color, alpha, bp.isHeart);
    }

    requestAnimationFrame(renderFilmFrame);
  }

  // ======================================================
  // CHAPTER II: INTERACTIVE CAKE RITUAL & CONFETTI
  // ======================================================
  const CANDLE_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0];

  function spawnCakeConfetti(count = 48, originRatio = { x: 0.36, y: 0.45 }) {
    const cw = cakeEffectsCanvas.clientWidth || width;
    const ch = cakeEffectsCanvas.clientHeight || height;
    const ox = cw * originRatio.x;
    const oy = ch * originRatio.y;
    const colors = [
      ...THEMES[config.theme].petals,
      "#ffd166",
      "#ff8fa3",
      "#fff0f3"
    ];

    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const speed = 130 + Math.random() * 260;
      cakeConfetti.push({
        x: ox + (Math.random() - 0.5) * 40,
        y: oy + (Math.random() - 0.5) * 25,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        size: 5 + Math.random() * 7,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 7,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0,
        maxLife: 2.2 + Math.random() * 1.4,
        isHeart: Math.random() > 0.35
      });
    }
  }

  function renderCakeEffects(nowMs) {
    const dt = Math.min(0.05, (nowMs - lastCakeFrameMs) / 1000);
    lastCakeFrameMs = nowMs;

    // Handle breath meter & mic energy when in wish step
    if (cakePhase === "wish") {
      if (micAnalyser) {
        const data = new Uint8Array(micAnalyser.frequencyBinCount);
        micAnalyser.getByteFrequencyData(data);
        let sum = 0;
        const bins = Math.min(24, data.length);
        for (let i = 0; i < bins; i++) sum += data[i];
        const avg = sum / bins;
        if (avg > 48) {
          breathLevel = Math.min(100, breathLevel + (avg - 42) * dt * 2.4);
        } else if (!isHoldingBlow) {
          breathLevel = Math.max(0, breathLevel - dt * 28);
        }
      } else if (isHoldingBlow) {
        breathLevel = Math.min(100, breathLevel + dt * 95);
      } else {
        breathLevel = Math.max(0, breathLevel - dt * 45);
      }

      breathFill.style.width = `${breathLevel.toFixed(1)}%`;
      const tiltDeg = (breathLevel / 100) * 34;
      cakeSection.style.setProperty("--blow-tilt", `${tiltDeg.toFixed(1)}deg`);

      candleEls.forEach((el, idx) => {
        const lit = litStates[idx];
        el.classList.toggle("is-blowing", lit && breathLevel > 12);
      });

      if (breathLevel >= 88) {
        extinguishAllCandles();
      }
    }

    if (cakeConfetti.length > 0) {
      const cw = cakeEffectsCanvas.clientWidth || width;
      const ch = cakeEffectsCanvas.clientHeight || height;
      cakeCtx.clearRect(0, 0, cw, ch);

      for (let i = cakeConfetti.length - 1; i >= 0; i--) {
        const p = cakeConfetti[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          cakeConfetti.splice(i, 1);
          continue;
        }
        p.vy += 260 * dt;
        p.vx *= 0.99;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.angle += p.spin * dt;
        const alpha = clamp(1 - p.life / p.maxLife, 0, 1);
        drawPetalShapeOn(cakeCtx, p.x, p.y, p.size, p.angle, p.color, alpha, p.isHeart);
      }
    } else {
      cakeCtx.clearRect(0, 0, cakeEffectsCanvas.clientWidth || width, cakeEffectsCanvas.clientHeight || height);
    }

    requestAnimationFrame(renderCakeEffects);
  }

  function setCakePhase(nextPhase) {
    cakePhase = nextPhase;

    const order = ["light", "wish", "cut", "celebrate"];
    const activeIdx = order.indexOf(nextPhase);
    ritualStepEls.forEach((stepEl, i) => {
      stepEl.classList.toggle("is-active", i === activeIdx);
      stepEl.classList.toggle("is-done", i < activeIdx);
    });

    stepLightControls.hidden = nextPhase !== "light";
    stepWishControls.hidden = nextPhase !== "wish";
    stepCutControls.hidden = nextPhase !== "cut";
    stepCelebrateControls.hidden = nextPhase !== "celebrate";

    cakeKnife.classList.toggle("is-ready", nextPhase === "cut");
    if (nextPhase !== "cut" && nextPhase !== "celebrate") {
      cakeKnife.classList.remove("is-cutting");
      cakeCutGap.classList.remove("is-cut");
    }

    if (nextPhase === "light") {
      lightAllBtn.disabled = false;
      cakePanelTitle.textContent = "Light the Candles";
      cakePanelDesc.textContent =
        "Tap each of the five candles on your cake to wake the glow, or light them all together.";
      cakeSubHint.textContent = "Tap each candle on the cake to light it ✨";
    } else if (nextPhase === "wish") {
      cakePanelTitle.textContent = "Make a Wish";
      cakePanelDesc.textContent =
        "Type a secret wish if you like, then hold the blow button (or blow into your mic) to extinguish the flames.";
      cakeSubHint.textContent = "All flames lit — close your eyes and blow gently 💨";
    } else if (nextPhase === "cut") {
      stopMicBlow();
      const wishText = secretWishInput.value.trim();
      if (wishText) {
        savedWishBadge.hidden = false;
        savedWishBadge.textContent = `✨ Wish sealed: "${wishText}"`;
      } else {
        savedWishBadge.hidden = false;
        savedWishBadge.textContent = "✨ Your secret birthday wish is sealed in the smoke ♥";
      }
      cakePanelTitle.textContent = "Cut the Cake";
      cakePanelDesc.textContent =
        "Your wish is set! Click the button or tap the cake to slice your first piece.";
      cakeSubHint.textContent = "Tap the cake or click Cut to slice your first piece 🔪";
    } else if (nextPhase === "celebrate") {
      cakePanelTitle.textContent = "Happy Birthday!";
      cakePanelDesc.textContent =
        "Take a few bites of your slice on the plate, then continue down to open your sealed birthday letter.";
      cakeSubHint.textContent = "Celebrate every bite ♥";
    }
  }

  function updateCandleVisuals() {
    const litCount = litStates.filter(Boolean).length;
    litCounter.textContent = `${litCount} / 5`;
    cakeAmbientGlow.classList.toggle("is-warm", litCount > 0);

    candleEls.forEach((el, idx) => {
      el.classList.toggle("is-lit", litStates[idx]);
      el.classList.toggle("is-blown", blownStates[idx]);
    });
  }

  function lightCandle(idx) {
    if (cakePhase !== "light" && cakePhase !== "wish") return;
    if (litStates[idx]) {
      // Allow clicking individual lit flames in wish phase to blow one out
      if (cakePhase === "wish") {
        litStates[idx] = false;
        blownStates[idx] = true;
        updateCandleVisuals();
        music.playSFX(330, 0.45, 0.08);
        if (litStates.every((v) => !v)) {
          setCakePhase("cut");
        }
      }
      return;
    }

    litStates[idx] = true;
    blownStates[idx] = false;
    updateCandleVisuals();
    music.playSFX(CANDLE_NOTES[idx], 1.1, 0.12);

    if (litStates.every(Boolean)) {
      spawnCakeConfetti(18, { x: 0.35, y: 0.25 });
      setTimeout(() => {
        if (cakePhase === "light" && litStates.every(Boolean)) {
          setCakePhase("wish");
        }
      }, 360);
    }
  }

  function lightAllCandles() {
    if (cakePhase !== "light") return;
    lightAllBtn.disabled = true;
    let delay = 0;
    candleEls.forEach((_, idx) => {
      if (!litStates[idx]) {
        setTimeout(() => lightCandle(idx), delay);
        delay += 105;
      }
    });
  }

  function extinguishAllCandles() {
    if (cakePhase !== "wish") return;
    isHoldingBlow = false;
    breathLevel = 0;
    breathFill.style.width = "0%";
    cakeSection.style.setProperty("--blow-tilt", "0deg");

    litStates = [false, false, false, false, false];
    blownStates = [true, true, true, true, true];
    candleEls.forEach((el) => el.classList.remove("is-blowing"));
    updateCandleVisuals();
    music.playSFX(587.33, 1.4, 0.11);
    setCakePhase("cut");
  }

  async function toggleMicBlow() {
    if (micStream) {
      stopMicBlow();
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      breathStatusText.textContent = "Mic unsupported — hold button instead";
      return;
    }
    try {
      micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      micAudioCtx = new AudioCtx();
      const source = micAudioCtx.createMediaStreamSource(micStream);
      micAnalyser = micAudioCtx.createAnalyser();
      micAnalyser.fftSize = 256;
      source.connect(micAnalyser);

      micBlowBtn.classList.add("is-listening");
      micBlowBtn.textContent = "🎤 Listening...";
      breathStatusText.textContent = "Blow gently toward your mic!";
    } catch (_) {
      breathStatusText.textContent = "Mic blocked — hold the button to blow";
    }
  }

  function stopMicBlow() {
    if (micStream) {
      micStream.getTracks().forEach((tr) => tr.stop());
      micStream = null;
    }
    if (micAudioCtx) {
      micAudioCtx.close().catch(() => {});
      micAudioCtx = null;
    }
    micAnalyser = null;
    micBlowBtn.classList.remove("is-listening");
    micBlowBtn.textContent = "🎤 Mic Blow";
    breathStatusText.textContent = "Hold button or blow into mic";
  }

  function performCakeCut() {
    if (cakePhase !== "cut") return;
    cakeKnife.classList.remove("is-ready");
    cakeKnife.classList.add("is-cutting");
    music.playCutAccent();

    setTimeout(() => {
      cakeCutGap.classList.add("is-cut");
      platedSliceCard.hidden = false;
      sliceBites = 0;
      sliceBody.removeAttribute("data-bites");
      slicePlateNote.classList.remove("is-shown");
      biteBtn.innerHTML = '🍓 Take a Bite (<span id="biteCountLabel">0/3</span>)';
      biteBtn.disabled = false;
      spawnCakeConfetti(62, { x: 0.36, y: 0.42 });
      setCakePhase("celebrate");
    }, 520);
  }

  function takeCakeBite() {
    if (sliceBites >= 3) return;
    sliceBites += 1;
    sliceBody.setAttribute("data-bites", String(sliceBites));
    const labelSpan = document.getElementById("biteCountLabel");
    if (labelSpan) labelSpan.textContent = `${sliceBites}/3`;
    music.playSFX(659.25 + sliceBites * 95, 0.7, 0.11);
    spawnCakeConfetti(14, { x: 0.48, y: 0.56 });

    if (sliceBites >= 3) {
      slicePlateNote.classList.add("is-shown");
      biteBtn.textContent = "♥ Sweetest year ahead!";
      biteBtn.disabled = true;
    }
  }

  function resetCakeCeremony() {
    stopMicBlow();
    litStates = [false, false, false, false, false];
    blownStates = [false, false, false, false, false];
    breathLevel = 0;
    breathFill.style.width = "0%";
    sliceBites = 0;
    platedSliceCard.hidden = true;
    sliceBody.removeAttribute("data-bites");
    slicePlateNote.classList.remove("is-shown");
    biteBtn.innerHTML = '🍓 Take a Bite (<span id="biteCountLabel">0/3</span>)';
    biteBtn.disabled = false;
    cakeKnife.classList.remove("is-cutting", "is-ready");
    cakeCutGap.classList.remove("is-cut");
    updateCandleVisuals();
    setCakePhase("light");
  }

  // Bind Cake Events
  candleEls.forEach((el, idx) => {
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      lightCandle(idx);
    });
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        lightCandle(idx);
      }
    });
  });

  flavorChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const flavor = chip.dataset.flavor;
      document.body.setAttribute("data-cake-flavor", flavor);
      flavorChips.forEach((c) => c.classList.toggle("is-active", c === chip));
      spawnCakeConfetti(16, { x: 0.34, y: 0.48 });
      music.playSFX(740, 0.65, 0.08);
    });
  });

  lightAllBtn.addEventListener("click", lightAllCandles);

  const startHold = (e) => {
    e.preventDefault();
    isHoldingBlow = true;
  };
  const stopHold = () => {
    isHoldingBlow = false;
  };
  blowHoldBtn.addEventListener("pointerdown", startHold);
  blowHoldBtn.addEventListener("contextmenu", (e) => e.preventDefault());
  window.addEventListener("pointerup", stopHold);
  window.addEventListener("pointercancel", stopHold);
  blowHoldBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") isHoldingBlow = true;
  });
  blowHoldBtn.addEventListener("keyup", () => {
    isHoldingBlow = false;
  });

  micBlowBtn.addEventListener("click", toggleMicBlow);

  cutCakeBtn.addEventListener("click", performCakeCut);
  cakeSvgWrap.addEventListener("click", () => {
    if (cakePhase === "cut") {
      performCakeCut();
    }
  });

  biteBtn.addEventListener("click", takeCakeBite);

  resetCakeBtn.addEventListener("click", resetCakeCeremony);
  toLetterBtn.addEventListener("click", () => {
    letterSection.scrollIntoView({ behavior: "smooth" });
  });

  // ======================================================
  // CHAPTER III: ENVELOPE & WISH CARDS
  // ======================================================
  function toggleEnvelope() {
    const opened = envelopeCard.classList.toggle("is-opened");
    envelopeCard.setAttribute("aria-expanded", String(opened));
    envelopeHint.textContent = opened
      ? "Tap envelope again to tuck the letter back in"
      : "Click the crimson wax seal to open";
    if (opened) {
      music.playSFX(880, 1.3, 0.11);
      spawnCakeConfetti(20, { x: 0.25, y: 0.5 });
    }
  }

  envelopeCard.addEventListener("click", toggleEnvelope);
  envelopeCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleEnvelope();
    }
  });

  const wishCardEls = Array.from(wishCardsGrid.querySelectorAll(".wish-flip-card"));
  wishCardEls.forEach((card) => {
    card.addEventListener("click", () => {
      const idx = card.dataset.wish;
      const flipped = card.classList.toggle("is-flipped");
      if (flipped) {
        flippedWishes.add(idx);
        music.playSFX(587.33 + Number(idx) * 65, 0.9, 0.1);
      }
      wishesCollectedText.textContent =
        flippedWishes.size >= wishCardEls.length
          ? "5 / 5 Collected ✨"
          : `${flippedWishes.size} / 5 Collected`;
    });
  });

  replayJourneyBtn.addEventListener("click", () => {
    filmSection.scrollIntoView({ behavior: "smooth" });
    restartFilm();
  });

  // ======================================================
  // CHAPTER NAVIGATION & OBSERVERS
  // ======================================================
  const chapterPills = Array.from(chapterNav.querySelectorAll(".chapter-pill"));
  chapterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const target = document.getElementById(pill.dataset.target);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  continueToCakeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    cakeSection.scrollIntoView({ behavior: "smooth" });
  });

  if (typeof IntersectionObserver === "function") {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === filmSection) {
            isFilmVisible = entry.isIntersecting;
          }
          if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
            const id = entry.target.id;
            chapterPills.forEach((pill) => {
              pill.classList.toggle("is-active", pill.dataset.target === id);
            });
          }
        });
      },
      { threshold: [0.1, 0.45] }
    );
    observer.observe(filmSection);
    observer.observe(cakeSection);
    observer.observe(letterSection);
  }

  // ======================================================
  // STAGE & PLAYLIST INTERACTIONS
  // ======================================================
  function syncURLWithConfig() {
    const params = new URLSearchParams();
    if (music.currentTrackIndex !== 0) params.set("track", String(music.currentTrackIndex));
    const qs = params.toString();
    const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    try {
      window.history.replaceState(null, "", nextUrl);
    } catch (_) {
      // Ignore history restrictions on file:// URLs if any
    }
  }

  filmSection.addEventListener("click", (e) => {
    if (e.target.closest(".controls") || e.target.closest(".continue-cake-btn")) return;

    if (music.awaitingGesture && !music.gestureBound) {
      music.start();
    }

    if (elapsed < 0.85) {
      filmStartMs = performance.now() - 850;
      return;
    }

    if (elapsed >= 4.45) {
      spawnCursorBurst(e.clientX, e.clientY);
    }
  });

  musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    music.toggle();
  });

  playlistToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = musicDrawer.hidden;
    musicDrawer.hidden = !isHidden;
    playlistToggleBtn.setAttribute("aria-expanded", String(!musicDrawer.hidden));
  });

  trackList.addEventListener("click", (e) => {
    const selectBtn = e.target.closest(".track-select-btn");
    if (!selectBtn) return;
    e.stopPropagation();
    const idx = Number(selectBtn.dataset.trackIndex);
    music.selectTrack(idx);
    syncURLWithConfig();
  });

  trackList.addEventListener("change", (e) => {
    const fileInput = e.target.closest("input[data-upload-track]");
    if (!fileInput || !fileInput.files || !fileInput.files[0]) return;
    const idx = Number(fileInput.dataset.uploadTrack);
    const file = fileInput.files[0];
    const objectUrl = URL.createObjectURL(file);
    saveTrackBlobToDB(idx, file);
    music.setLocalTrackUrl(idx, objectUrl, file.name);
    music.selectTrack(idx);
  });

  document.addEventListener("click", (e) => {
    if (!musicDrawer.hidden && !e.target.closest(".music-control-group")) {
      musicDrawer.hidden = true;
      playlistToggleBtn.setAttribute("aria-expanded", "false");
    }
  });

  replayBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    filmSection.scrollIntoView({ behavior: "smooth" });
    restartFilm();
  });

  window.addEventListener("resize", resizeCanvases);

  // Initialize & auto-start audio from the very beginning
  music.currentTrackIndex = config.trackIndex || 0;
  applyConfigToDOM();
  updateMusicButtonUI();
  restoreSavedAudioTracks();
  resizeCanvases();
  updateCandleVisuals();
  setCakePhase("light");
  music.start();
  requestAnimationFrame(renderFilmFrame);
  requestAnimationFrame(renderCakeEffects);
})();
