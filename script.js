/**
 * House Warming Ceremony (Gruha Pravesham) Configuration
 * Edit the details below in one place to customize your invitation!
 */
const EVENT_CONFIG = {
  eventStartISO: "2027-02-18T08:30:00+05:30",
  eventEndISO: "2027-02-18T14:00:00+05:30",
  mapsUrl: "https://maps.app.goo.gl/rnBLtcziFdQvqNWh7",
  rsvpWhatsAppNumber: "919876543210",

  contacts: [
    {
      name: { en: "Sri Gopini Peeru Babu", te: "శ్రీ గోపిని పీరు బాబు" },
      phoneDisplay: "+91 98765 43210",
      phoneHref: "+919876543210",
      waNumber: "919876543210"
    },
    {
      name: { en: "Smt. Gopini Roja", te: "శ్రీమతి గోపిని రోజా" },
      phoneDisplay: "+91 91234 56789",
      phoneHref: "+919123456789",
      waNumber: "919123456789"
    }
  ],

  i18n: {
    en: {
      invocation: "|| Sri Ganeshaya Namah ||",
      eyebrow: "Warmly Inviting You To Our",
      title: "Gopini's House Warming Ceremony",
      subtitle: "Gruha Pravesham & Satyanarayana Swamy Vratam",
      hostName: "Sri Gopini Peeru Babu & Smt. Gopini Roja",
      coverGreeting: "Namaste! You're Invited",
      dateDisplay: "Thursday, 18 February 2027",
      muhurthamShort: "Muhurtham: 8:30 AM",

      openInvitation: "Tap Seal to Open",
      musicHint: "Tap to unlock 3D doors & devotional music ✨",
      musicOn: "Music On",
      musicOff: "Music Off",
      storyPlay: "Play Story",
      storyPause: "Pause Story",
      prevBtn: "← Back",
      nextBtn: "Next →",

      chapterKicker: "A New Chapter Begins",
      creativeHeadline: "Welcome to Our New Home",
      poeticSub: "Built with dreams, filled with warmth — awaiting your presence.",
      parentsCaption: "Peeru Babu & Roja",
      houseCaption: "Our New Home",

      welcomeMessage:
        "With the grace of the Almighty and the blessings of our elders, we are delighted to invite you and your family to celebrate the House Warming Ceremony of our new home.",
      blessingLine: "Your presence and blessings will make our new beginning truly complete.",

      countdownHeading: "Counting Down to the Muhurtham",
      days: "Days",
      hours: "Hours",
      minutes: "Minutes",
      seconds: "Seconds",
      eventStarted: "Today is the auspicious day! We look forward to welcoming you.",

      scheduleHeading: "Event Schedule",
      schedule: [
        {
          icon: "🪔",
          title: "Gruha Pravesham (Muhurtham)",
          time: "8:30 AM – 9:30 AM",
          desc: "Auspicious entry into our new home & Ganapathi Pooja."
        },
        {
          icon: "🙏",
          title: "Sri Satyanarayana Swamy Vratam",
          time: "10:00 AM – 12:00 PM",
          desc: "Pooja and blessings for peace, health, and prosperity."
        },
        {
          icon: "🍽️",
          title: "Traditional Feast (Lunch)",
          time: "12:30 PM Onwards",
          desc: "Please join us with your family for a festive meal."
        }
      ],

      venueHeading: "Venue & Directions",
      venueName: "[Your Home Name / Plot No.]",
      venueAddress: "House No. XX, Street Name, Locality, City, Telangana - 500001",
      venueLandmark: "Landmark: Near [Nearest Landmark]",
      openMaps: "Open in Google Maps",
      addToCalendar: "Add to Calendar",

      contactHeading: "Blessings, Contact & RSVP",
      contactNote: "Reach out anytime for directions, or send your warm blessings below!",
      callLabel: "Call",
      waLabel: "WhatsApp",
      blessingsBtn: "Shower Blessings",
      blessingsToast: "Thank you for showering your warm blessings on Gopini Family! 🙏✨",
      rsvpWhatsApp: "RSVP on WhatsApp",
      rsvpMessage: "Hello! We would be happy to attend the Gopini Family House Warming Ceremony on 18 Feb 2027.",
      shareButton: "Share Invitation",
      shareTitle: "Gopini Family — House Warming Ceremony Invitation",
      shareText: "You are warmly invited to the Gopini Family House Warming Ceremony! View details here:",
      copiedToast: "Invitation link copied!",

      footerWarm: "We eagerly await your gracious presence.",
      footerFamily: "With warm regards, Gopini Family"
    },

    te: {
      invocation: "|| శ్రీ గణేశాయ నమః ||",
      eyebrow: "మా నూతన గృహ",
      title: "గోపిని వారి గృహ ప్రవేశ ఆహ్వానము",
      subtitle: "శ్రీ సత్యనారాయణ స్వామి వ్రతం & భోజన ప్రసాదం",
      hostName: "శ్రీ గోపిని పీరు బాబు & శ్రీమతి గోపిని రోజా",
      coverGreeting: "నమస్కారం! సాదర ఆహ్వానం",
      dateDisplay: "గురువారం, 18 ఫిబ్రవరి 2027",
      muhurthamShort: "ముహూర్తం: ఉదయం 8:30 గం.",

      openInvitation: "ముద్రను నొక్కి తెరవండి",
      musicHint: "సంగీతం & తలుపుల ఆహ్వానం కోసం నొక్కండి ✨",
      musicOn: "సంగీతం ఆన్",
      musicOff: "సంగీతం ఆఫ్",
      storyPlay: "కథలా చూడండి",
      storyPause: "ఆపండి",
      prevBtn: "← వెనుకకు",
      nextBtn: "తదుపరి →",

      chapterKicker: "ఒక శుభారంభం",
      creativeHeadline: "మా నూతన గృహానికి స్వాగతం",
      poeticSub: "కలలతో కట్టిన ఇల్లు... మీ ఆశీస్సులతో నిండే పొదరిల్లు.",
      parentsCaption: "పీరు బాబు & రోజా",
      houseCaption: "మా కొత్త ఇల్లు",

      welcomeMessage:
        "దైవ కృప మరియు పెద్దల ఆశీస్సులతో, మా నూతన గృహ ప్రవేశ శుభ సందర్భాన్ని పురస్కరించుకుని మిమ్మల్ని, మీ కుటుంబ సభ్యులను సాదరంగా ఆహ్వానిస్తున్నాము.",
      blessingLine: "మీ రాక మరియు ఆశీస్సులు మా నూతన ఆరంభానికి మరింత శోభను తెస్తాయి.",

      countdownHeading: "శుభ ముహూర్తానికి ఇంకా...",
      days: "రోజులు",
      hours: "గంటలు",
      minutes: "నిమిషాలు",
      seconds: "సెకన్లు",
      eventStarted: "ఈరోజు శుభ దినం! మిమ్మల్ని స్వాగతించడానికి మేము ఎదురుచూస్తున్నాము.",

      scheduleHeading: "కార్యక్రమ వివరాలు",
      schedule: [
        {
          icon: "🪔",
          title: "గృహ ప్రవేశం (శుభ ముహూర్తం)",
          time: "ఉదయం 8:30 – 9:30 గం.",
          desc: "నూతన గృహ ప్రవేశం మరియు గణపతి పూజ."
        },
        {
          icon: "🙏",
          title: "శ్రీ సత్యనారాయణ స్వామి వ్రతం",
          time: "ఉదయం 10:00 – మధ్యాహ్నం 12:00 గం.",
          desc: "కుటుంబ శ్రేయస్సు మరియు శాంతి కోసం పూజ, హారతి."
        },
        {
          icon: "🍽️",
          title: "విందు భోజనం",
          time: "మధ్యాహ్నం 12:30 గం. నుండి",
          desc: "మీ కుటుంబ సభ్యులతో కలిసి విందులో పాల్గొనగలరు."
        }
      ],

      venueHeading: "వేదిక & దారి వివరాలు",
      venueName: "[మీ ఇంటి పేరు / ప్లాట్ నం.]",
      venueAddress: "ఇంటి నం. XX, వీధి పేరు, ప్రాంతం, నగరం, తెలంగాణ - 500001",
      venueLandmark: "గుర్తు: [సమీప ప్రసిద్ధ ప్రదేశం] దగ్గర",
      openMaps: "గూగుల్ మ్యాప్స్‌లో చూడండి",
      addToCalendar: "క్యాలెండర్‌లో సేవ్ చేయండి",

      contactHeading: "ఆశీస్సులు, సంప్రదింపు & RSVP",
      contactNote: "దారి వివరాల కోసం సంప్రదించండి లేదా మీ శుభాశీస్సులు పంపండి!",
      callLabel: "కాల్",
      waLabel: "వాట్సాప్",
      blessingsBtn: "అక్షింతలు చల్లండి",
      blessingsToast: "గోపిని కుటుంబానికి మీ హృదయపూర్వక ఆశీస్సులకు ధన్యవాదాలు! 🙏✨",
      rsvpWhatsApp: "వాట్సాప్ RSVP",
      rsvpMessage: "నమస్కారం! 18 ఫిబ్రవరి 2027న జరిగే గోపిని కుటుంబ గృహ ప్రవేశ వేడుకకు మేము హాజరవుతున్నాము.",
      shareButton: "ఆహ్వానం షేర్ చేయండి",
      shareTitle: "గోపిని కుటుంబం — గృహ ప్రవేశ ఆహ్వానము",
      shareText: "గోపిని కుటుంబ గృహ ప్రవేశ వేడుకకు మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము! వివరాలు ఇక్కడ చూడండి:",
      copiedToast: "ఆహ్వాన లింక్ కాపీ చేయబడింది!",

      footerWarm: "మీ ఆత్మీయ రాక కోసం ఎదురుచూస్తున్నాము.",
      footerFamily: "మీ శ్రేయోభిలాషులు, గోపిని కుటుంబం"
    }
  }
};

let currentLang = localStorage.getItem("invite_lang") === "te" ? "te" : "en";
let currentSlide = 0;
let totalSlides = 5;
let toastTimer;

/* ===========================
   Toast
   =========================== */
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

/* ===========================
   Vinayaka Devotional Raga Hamsadhwani (Web Audio API)
   =========================== */
const FestiveAudio = {
  ctx: null,
  masterGain: null,
  droneOscs: [],
  melodyTimer: null,
  isPlaying: false,
  noteIndex: 0,
  melody: [
    { f: 392.0, d: 0.9, bell: true },
    { f: 329.63, d: 0.55 },
    { f: 293.66, d: 0.55 },
    { f: 261.63, d: 1.15 },
    { f: 293.66, d: 0.5 },
    { f: 329.63, d: 0.5 },
    { f: 392.0, d: 0.7 },
    { f: 493.88, d: 0.65 },
    { f: 523.25, d: 1.25, bell: true },
    { f: 493.88, d: 0.5 },
    { f: 392.0, d: 0.65 },
    { f: 329.63, d: 0.5 },
    { f: 293.66, d: 0.5 },
    { f: 329.63, d: 0.6 },
    { f: 392.0, d: 1.1 },
    { f: 493.88, d: 0.55 },
    { f: 523.25, d: 0.6 },
    { f: 587.33, d: 0.85, bell: true },
    { f: 523.25, d: 0.6 },
    { f: 493.88, d: 0.55 },
    { f: 392.0, d: 0.65 },
    { f: 329.63, d: 0.6 },
    { f: 293.66, d: 0.6 },
    { f: 261.63, d: 1.6, bell: true }
  ],

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  },

  playFluteNote(freq, duration = 0.9, gainPeak = 0.17) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.value = 0.12;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.09);
    gain.gain.exponentialRampToValueAtTime(gainPeak * 0.7, now + Math.max(0.15, duration * 0.6));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.45);

    osc.connect(gain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.5);
    osc2.stop(now + duration + 0.5);
  },

  playTempleBell(freq = 1046.5) {
    try {
      this.ensureContext();
    } catch {
      return;
    }
    const now = this.ctx.currentTime;
    [1, 2.0, 2.76].forEach((mult, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * mult, now);
      const peak = i === 0 ? 0.09 : 0.035;
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(peak, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + (i === 0 ? 2.4 : 1.3));
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 2.5);
    });
  },

  scheduleNext() {
    if (!this.isPlaying) return;
    const step = this.melody[this.noteIndex % this.melody.length];
    this.noteIndex += 1;

    this.playFluteNote(step.f, step.d, 0.17);
    if (step.bell) this.playTempleBell(step.f * 2);

    this.melodyTimer = setTimeout(() => this.scheduleNext(), step.d * 1000);
  },

  start() {
    try {
      this.ensureContext();
    } catch {
      return;
    }
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.noteIndex = 0;

    [130.81, 196.0, 261.63].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      g.gain.value = idx === 2 ? 0.025 : 0.045;
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start();
      this.droneOscs.push({ osc, g });
    });

    this.playTempleBell(1046.5);
    this.scheduleNext();
    updateMusicButton();
  },

  stop() {
    this.isPlaying = false;
    clearTimeout(this.melodyTimer);
    this.melodyTimer = null;
    this.droneOscs.forEach(({ osc }) => {
      try { osc.stop(); } catch {}
    });
    this.droneOscs = [];
    updateMusicButton();
  },

  toggle() {
    if (this.isPlaying) this.stop();
    else this.start();
  }
};

function updateMusicButton() {
  const btn = document.getElementById("music-btn");
  const icon = btn.querySelector(".music-icon");
  const label = btn.querySelector(".music-label");
  const t = EVENT_CONFIG.i18n[currentLang];

  btn.classList.toggle("playing", FestiveAudio.isPlaying);
  btn.setAttribute("aria-pressed", String(FestiveAudio.isPlaying));
  icon.textContent = FestiveAudio.isPlaying ? "🔊" : "🔇";
  label.textContent = FestiveAudio.isPlaying ? t.musicOn : t.musicOff;
}

/* ===========================
   Floating Marigold Petals + Warm Golden Light Motes Canvas
   =========================== */
function initPetals() {
  const canvas = document.getElementById("petals-canvas");
  const ctx = canvas.getContext("2d");
  const petalColors = ["#F4A236", "#E5B95C", "#D96B6B", "#F7E09E", "#C9963B"];
  let petals = [];
  let motes = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createPetal(startTop = false) {
    return {
      x: Math.random() * canvas.width,
      y: startTop ? -20 : Math.random() * canvas.height,
      size: 4 + Math.random() * 5.5,
      speedY: 0.7 + Math.random() * 1.1,
      speedX: (Math.random() - 0.5) * 0.8,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.04,
      opacity: 0.35 + Math.random() * 0.4,
      color: petalColors[Math.floor(Math.random() * petalColors.length)]
    };
  }

  function createMote() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.5 + Math.random() * 2.5,
      speedY: -(0.25 + Math.random() * 0.5),
      phase: Math.random() * Math.PI * 2
    };
  }

  resize();
  window.addEventListener("resize", resize);
  petals = Array.from({ length: 24 }, () => createPetal(false));
  motes = Array.from({ length: 20 }, () => createMote());

  window.triggerPetalBurst = () => {
    for (let i = 0; i < 32; i++) {
      const p = createPetal(true);
      p.y = canvas.height * 0.3 + (Math.random() - 0.5) * 110;
      p.speedY = 1.6 + Math.random() * 2.4;
      p.speedX = (Math.random() - 0.5) * 4.2;
      p.opacity = 0.85;
      petals.push(p);
    }
    if (petals.length > 72) petals = petals.slice(-72);
  };

  window.triggerBlessingsShower = () => {
    const akshinthaluColors = ["#F4C430", "#FFD700", "#FFA500", "#FFE57F", "#E67E22"];
    for (let i = 0; i < 48; i++) {
      const p = createPetal(true);
      p.x = canvas.width * 0.5 + (Math.random() - 0.5) * (canvas.width * 0.7);
      p.y = canvas.height * 0.12 + Math.random() * 80;
      p.size = 4 + Math.random() * 5;
      p.speedY = 1.9 + Math.random() * 2.6;
      p.speedX = (Math.random() - 0.5) * 4.8;
      p.opacity = 0.92;
      p.color = akshinthaluColors[Math.floor(Math.random() * akshinthaluColors.length)];
      petals.push(p);
    }
    if (petals.length > 88) petals = petals.slice(-88);
  };

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Rising warm LED gold dust motes
    motes.forEach((m) => {
      m.y += m.speedY;
      m.phase += 0.03;
      if (m.y < -10) {
        m.y = canvas.height + 10;
        m.x = Math.random() * canvas.width;
      }
      ctx.save();
      ctx.globalAlpha = 0.25 + Math.sin(m.phase) * 0.2;
      ctx.fillStyle = "#F0C975";
      ctx.shadowBlur = 8;
      ctx.shadowColor = "#F0C975";
      ctx.beginPath();
      ctx.arc(m.x + Math.sin(m.phase) * 6, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Floating marigold & rose petals
    petals.forEach((p, idx) => {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.angle) * 0.35;
      p.angle += p.spin;

      if (p.y > canvas.height + 20) {
        petals[idx] = createPetal(true);
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(tick);
  }
  tick();
}

/* ===========================
   Story Auto-Play & Segmented Progress Bars
   =========================== */
const StoryMode = {
  isPlaying: false,
  timer: null,
  DURATION_MS: 6000,

  start() {
    this.stop();
    this.isPlaying = true;
    this.updateUI();
    this.scheduleNext();
  },

  stop() {
    this.isPlaying = false;
    clearTimeout(this.timer);
    this.timer = null;
    this.updateUI();
  },

  toggle() {
    if (this.isPlaying) this.stop();
    else {
      if (currentSlide === totalSlides - 1) goToSlide(0, true);
      this.start();
    }
  },

  scheduleNext() {
    clearTimeout(this.timer);
    if (!this.isPlaying) return;
    this.timer = setTimeout(() => {
      if (!this.isPlaying) return;
      if (currentSlide < totalSlides - 1) {
        goToSlide(currentSlide + 1, true);
        this.scheduleNext();
      } else {
        this.stop();
      }
    }, this.DURATION_MS);
  },

  updateUI() {
    const btn = document.getElementById("story-btn");
    const icon = btn.querySelector(".story-icon");
    const label = btn.querySelector(".story-label");
    const t = EVENT_CONFIG.i18n[currentLang];

    btn.classList.toggle("active-story", this.isPlaying);
    btn.setAttribute("aria-pressed", String(this.isPlaying));
    icon.textContent = this.isPlaying ? "⏸" : "▶";
    label.textContent = this.isPlaying ? t.storyPause : t.storyPlay;

    updateStorySegments();
  }
};

function updateStorySegments() {
  document.querySelectorAll(".story-seg").forEach((seg, i) => {
    seg.classList.remove("done", "active", "playing-story");
    if (i < currentSlide) {
      seg.classList.add("done");
    } else if (i === currentSlide) {
      seg.classList.add("active");
      if (StoryMode.isPlaying) {
        void seg.offsetWidth; // restart progress animation cleanly
        seg.classList.add("playing-story");
      }
    }
  });
}

/* ===========================
   Multi-Slide Deck Navigation
   =========================== */
function buildDots() {
  const dotsWrap = document.getElementById("dots");
  dotsWrap.innerHTML = "";
  for (let i = 0; i < totalSlides; i++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "dot-btn" + (i === currentSlide ? " active" : "");
    b.setAttribute("aria-label", `Go to page ${i + 1}`);
    b.addEventListener("click", () => goToSlide(i));
    dotsWrap.appendChild(b);
  }
}

function goToSlide(index, fromStoryAuto = false) {
  if (!fromStoryAuto && StoryMode.isPlaying) {
    StoryMode.stop();
  }

  const clamped = Math.max(0, Math.min(totalSlides - 1, index));
  currentSlide = clamped;

  document.querySelectorAll(".slide").forEach((slide, i) => {
    slide.classList.remove("active", "exit-left");
    if (i === currentSlide) slide.classList.add("active");
    else if (i < currentSlide) slide.classList.add("exit-left");
  });

  document.querySelectorAll(".dot-btn").forEach((dot, i) => {
    dot.classList.toggle("active", i === currentSlide);
  });

  updateStorySegments();

  document.getElementById("prev-btn").disabled = currentSlide === 0;
  document.getElementById("next-btn").disabled = currentSlide === totalSlides - 1;
}

/* ===========================
   Interactive 3D Card Tilt Parallax
   =========================== */
function setupCardTilt() {
  if (!window.matchMedia("(hover: hover)").matches) return;
  const viewport = document.querySelector(".slides-viewport");
  viewport.addEventListener("mousemove", (e) => {
    const activeCard = document.querySelector(".slide.active .tilt-card");
    if (!activeCard) return;
    const rect = activeCard.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -4.5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 4.5;
    activeCard.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  });
  viewport.addEventListener("mouseleave", () => {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.style.transform = "";
    });
  });
}

/* ===========================
   Content Rendering & Language Toggle
   =========================== */
function renderSchedule(list) {
  document.getElementById("schedule-list").innerHTML = list
    .map(
      (item) => `
      <div class="schedule-item">
        <div class="schedule-icon" aria-hidden="true">${item.icon}</div>
        <div>
          <p class="schedule-title">${item.title}</p>
          <p class="schedule-time">${item.time}</p>
          <p class="schedule-desc">${item.desc}</p>
        </div>
      </div>`
    )
    .join("");
}

function renderContacts(t) {
  document.getElementById("contacts-grid").innerHTML = EVENT_CONFIG.contacts
    .map(
      (c) => `
      <div class="contact-card">
        <p class="contact-name">${c.name[currentLang]}</p>
        <p class="contact-phone">${c.phoneDisplay}</p>
        <div class="contact-actions">
          <a class="mini-btn" href="tel:${c.phoneHref}">📞 ${t.callLabel}</a>
          <a class="mini-btn wa" href="https://wa.me/${c.waNumber}" target="_blank" rel="noopener noreferrer">💬 ${t.waLabel}</a>
        </div>
      </div>`
    )
    .join("");
}

function applyLanguage(lang) {
  currentLang = lang === "te" ? "te" : "en";
  localStorage.setItem("invite_lang", currentLang);
  document.documentElement.lang = currentLang;
  document.body.dataset.lang = currentLang;

  const t = EVENT_CONFIG.i18n[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.langBtn === currentLang);
  });

  renderSchedule(t.schedule);
  renderContacts(t);

  document.getElementById("maps-link").href = EVENT_CONFIG.mapsUrl;
  document.getElementById("rsvp-btn").href =
    `https://wa.me/${EVENT_CONFIG.rsvpWhatsAppNumber}?text=${encodeURIComponent(t.rsvpMessage)}`;

  updateMusicButton();
  StoryMode.updateUI();
  updateCountdown();
}

function updateCountdown() {
  const diff = new Date(EVENT_CONFIG.eventStartISO).getTime() - Date.now();
  const statusEl = document.getElementById("cd-status");

  if (diff <= 0) {
    ["cd-days", "cd-hours", "cd-mins", "cd-secs"].forEach((id) => {
      document.getElementById(id).textContent = "00";
    });
    statusEl.textContent = EVENT_CONFIG.i18n[currentLang].eventStarted;
    return;
  }

  document.getElementById("cd-days").textContent = String(Math.floor(diff / 86400000)).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, "0");

  const secsEl = document.getElementById("cd-secs");
  const newSecs = String(Math.floor((diff / 1000) % 60)).padStart(2, "0");
  if (secsEl.textContent !== newSecs) {
    secsEl.textContent = newSecs;
    secsEl.classList.remove("tick");
    void secsEl.offsetWidth;
    secsEl.classList.add("tick");
  }
  statusEl.textContent = "";
}

function spawnSparkles(x, y) {
  const count = 8;
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("span");
    dot.className = "click-sparkle";
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const dist = 22 + Math.random() * 28;
    dot.style.left = `${x}px`;
    dot.style.top = `${y}px`;
    dot.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    dot.style.setProperty("--dy", `${Math.sin(angle) * dist}px`);
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 680);
  }
}

function openGoogleCalendar() {
  StoryMode.stop();
  const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const t = EVENT_CONFIG.i18n[currentLang];
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${t.title} — ${t.hostName}`,
    dates: `${fmt(EVENT_CONFIG.eventStartISO)}/${fmt(EVENT_CONFIG.eventEndISO)}`,
    details: `${t.welcomeMessage}\n\n${EVENT_CONFIG.mapsUrl}`,
    location: `${t.venueName}, ${t.venueAddress}`
  });
  window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, "_blank", "noopener");
}

async function shareInvitation() {
  StoryMode.stop();
  const t = EVENT_CONFIG.i18n[currentLang];
  const url = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({ title: t.shareTitle, text: t.shareText, url });
      return;
    } catch {}
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast(t.copiedToast);
  } catch {
    showToast(url);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  totalSlides = document.querySelectorAll(".slide").length;
  buildDots();
  goToSlide(0, true);
  initPetals();
  applyLanguage(currentLang);
  setupCardTilt();
  setInterval(updateCountdown, 1000);

  // Language toggle
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.langBtn));
  });

  // Music & Story Mode controls
  document.getElementById("music-btn").addEventListener("click", () => FestiveAudio.toggle());
  document.getElementById("story-btn").addEventListener("click", () => StoryMode.toggle());

  // Clickable Story segments
  document.querySelectorAll(".story-seg").forEach((seg, idx) => {
    seg.addEventListener("click", () => goToSlide(idx));
  });

  // Open 3D architectural doors intro
  document.getElementById("open-invite-btn").addEventListener("click", () => {
    document.getElementById("cover-overlay").classList.add("opened");
    document.getElementById("deck-wrap").setAttribute("aria-hidden", "false");
    document.getElementById("story-btn").classList.remove("hidden");
    if (window.triggerPetalBurst) window.triggerPetalBurst();
    FestiveAudio.start();
    // Auto-start Story Reel after the 3D door reveal finishes
    setTimeout(() => StoryMode.start(), 950);
  });

  // Navigation buttons
  document.getElementById("prev-btn").addEventListener("click", () => goToSlide(currentSlide - 1));
  document.getElementById("next-btn").addEventListener("click", () => goToSlide(currentSlide + 1));

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!document.getElementById("cover-overlay").classList.contains("opened")) return;
    if (e.key === "ArrowRight") goToSlide(currentSlide + 1);
    if (e.key === "ArrowLeft") goToSlide(currentSlide - 1);
  });

  // Touch swipe navigation
  let touchStartX = 0;
  const viewport = document.querySelector(".slides-viewport");
  viewport.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  viewport.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 50) {
      if (dx < 0) goToSlide(currentSlide + 1);
      else goToSlide(currentSlide - 1);
    }
  }, { passive: true });

  // Shower Blessings (Akshinthalu) button
  document.getElementById("blessings-btn").addEventListener("click", () => {
    StoryMode.stop();
    if (window.triggerBlessingsShower) window.triggerBlessingsShower();
    FestiveAudio.playTempleBell(1174.66);
    showToast(EVENT_CONFIG.i18n[currentLang].blessingsToast);
  });

  document.getElementById("calendar-btn").addEventListener("click", openGoogleCalendar);
  document.getElementById("share-btn").addEventListener("click", shareInvitation);

  // Subtle golden sparkle burst on tap/click anywhere
  document.addEventListener("pointerdown", (e) => {
    spawnSparkles(e.clientX, e.clientY);
  });
});
