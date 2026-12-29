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
      dateDisplay: "Thursday, 18 February 2027",
      muhurthamShort: "Muhurtham: 8:30 AM",

      openInvitation: "Open Invitation",
      musicHint: "Tap to open with festive music ✨",
      musicOn: "Music On",
      musicOff: "Music Off",
      prevBtn: "← Back",
      nextBtn: "Next →",

      welcomeHeading: "With Blessings & Joy",
      welcomeMessage:
        "With the grace of the Almighty and the blessings of our elders, we are delighted to invite you and your family to celebrate the House Warming Ceremony of our new home.",
      blessingLine: "Your presence and blessings will make this occasion truly special.",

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

      contactHeading: "Contact & RSVP",
      contactNote: "Please reach out if you need directions or any assistance.",
      callLabel: "Call",
      waLabel: "WhatsApp",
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
      dateDisplay: "గురువారం, 18 ఫిబ్రవరి 2027",
      muhurthamShort: "ముహూర్తం: ఉదయం 8:30 గం.",

      openInvitation: "ఆహ్వానాన్ని తెరవండి",
      musicHint: "సంగీతంతో తెరవడానికి నొక్కండి ✨",
      musicOn: "సంగీతం ఆన్",
      musicOff: "సంగీతం ఆఫ్",
      prevBtn: "← వెనుకకు",
      nextBtn: "తదుపరి →",

      welcomeHeading: "శుభాకాంక్షలతో ఆహ్వానం",
      welcomeMessage:
        "దైవ కృప మరియు పెద్దల ఆశీస్సులతో, మా నూతన గృహ ప్రవేశ శుభ సందర్భాన్ని పురస్కరించుకుని మిమ్మల్ని, మీ కుటుంబ సభ్యులను సాదరంగా ఆహ్వానిస్తున్నాము.",
      blessingLine: "మీ రాక మరియు ఆశీస్సులు ఈ వేడుకకు మరింత శోభను తెస్తాయి.",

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

      contactHeading: "సంప్రదించాల్సిన నంబర్లు & RSVP",
      contactNote: "దారి వివరాల కోసం లేదా ఏదైనా సహాయం కోసం సంప్రదించండి.",
      callLabel: "కాల్",
      waLabel: "వాట్సాప్",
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
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ===========================
   Gentle Ambient Festive Music (Web Audio API)
   No external MP3 needed — works offline & instantly!
   =========================== */
const FestiveAudio = {
  ctx: null,
  masterGain: null,
  droneOscs: [],
  melodyTimer: null,
  isPlaying: false,
  noteIndex: 0,
  // Auspicious Raga Hamsadhwani (famous for Vinayaka / Ganapathi prayers)
  // Notes in Hz (C4 = Sa, D4 = Ri, E4 = Ga, G4 = Pa, B4 = Ni, C5 = Sa', D5 = Ri', E5 = Ga', G5 = Pa')
  melody: [
    // Phrase 1: Sa - Ri - Ga - Pa - Ga - Ri - Sa
    { f: 392.0, d: 0.9, bell: true },
    { f: 329.63, d: 0.55 },
    { f: 293.66, d: 0.55 },
    { f: 261.63, d: 1.15 },
    // Phrase 2: Sa - Ri - Ga - Pa - Ni - Sa'
    { f: 293.66, d: 0.5 },
    { f: 329.63, d: 0.5 },
    { f: 392.0, d: 0.7 },
    { f: 493.88, d: 0.65 },
    { f: 523.25, d: 1.25, bell: true },
    // Phrase 3: Ni - Pa - Ga - Ri - Ga - Pa
    { f: 493.88, d: 0.5 },
    { f: 392.0, d: 0.65 },
    { f: 329.63, d: 0.5 },
    { f: 293.66, d: 0.5 },
    { f: 329.63, d: 0.6 },
    { f: 392.0, d: 1.1 },
    // Phrase 4: Pa - Ni - Sa' - Ri' - Sa' - Ni - Pa - Ga - Ri - Sa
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
    if (!this.ctx || !this.masterGain) return;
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

    // Soft tanpura-like drone (Sa - Pa - Sa)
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
   Floating Marigold & Rose Petals Canvas
   =========================== */
function initPetals() {
  const canvas = document.getElementById("petals-canvas");
  const ctx = canvas.getContext("2d");
  const colors = ["#F4A236", "#E5B95C", "#D96B6B", "#F7E09E", "#C9963B"];
  let petals = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createPetal(startTop = false) {
    return {
      x: Math.random() * canvas.width,
      y: startTop ? -20 : Math.random() * canvas.height,
      size: 4 + Math.random() * 6,
      speedY: 0.7 + Math.random() * 1.1,
      speedX: (Math.random() - 0.5) * 0.8,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.04,
      opacity: 0.35 + Math.random() * 0.4,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
  }

  resize();
  window.addEventListener("resize", resize);
  petals = Array.from({ length: 28 }, () => createPetal(false));

  // Extra celebratory burst when doors open
  window.triggerPetalBurst = () => {
    for (let i = 0; i < 24; i++) {
      const p = createPetal(true);
      p.y = canvas.height * 0.25 + (Math.random() - 0.5) * 80;
      p.speedY = 1.6 + Math.random() * 2;
      p.speedX = (Math.random() - 0.5) * 3.2;
      p.opacity = 0.8;
      petals.push(p);
    }
    if (petals.length > 60) petals = petals.slice(-60);
  };

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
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
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(tick);
  }
  tick();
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

function goToSlide(index) {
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

  document.getElementById("progress-fill").style.width =
    `${((currentSlide + 1) / totalSlides) * 100}%`;

  document.getElementById("prev-btn").disabled = currentSlide === 0;
  document.getElementById("next-btn").disabled = currentSlide === totalSlides - 1;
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
  goToSlide(0);
  initPetals();
  applyLanguage(currentLang);
  setInterval(updateCountdown, 1000);

  // Language toggle
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.langBtn));
  });

  // Music toggle
  document.getElementById("music-btn").addEventListener("click", () => FestiveAudio.toggle());

  // Open doors intro
  document.getElementById("open-invite-btn").addEventListener("click", () => {
    document.getElementById("cover-overlay").classList.add("opened");
    document.getElementById("deck-wrap").setAttribute("aria-hidden", "false");
    if (window.triggerPetalBurst) window.triggerPetalBurst();
    FestiveAudio.start();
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

  document.getElementById("calendar-btn").addEventListener("click", openGoogleCalendar);
  document.getElementById("share-btn").addEventListener("click", shareInvitation);

  // Subtle golden sparkle burst on tap/click anywhere
  document.addEventListener("pointerdown", (e) => {
    spawnSparkles(e.clientX, e.clientY);
  });
});
