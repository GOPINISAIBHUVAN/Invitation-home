/**
 * House Warming Ceremony (Gruha Pravesham) Configuration
 * Edit the details below in one place to customize your invitation!
 */
const EVENT_CONFIG = {
  // Muhurtham start & end time in ISO format (with +05:30 for IST)
  eventStartISO: "2027-02-14T08:30:00+05:30",
  eventEndISO: "2027-02-14T14:00:00+05:30",

  // Google Maps link for the venue
  mapsUrl: "https://maps.google.com/?q=Hyderabad,Telangana",

  // Primary WhatsApp number for RSVP (country code + number, no '+' or spaces)
  rsvpWhatsAppNumber: "919876543210",

  // Contacts shown in the Contact section
  contacts: [
    {
      name: { en: "Mr. [Host Name 1]", te: "శ్రీ [హోస్ట్ పేరు 1]" },
      phoneDisplay: "+91 98765 43210",
      phoneHref: "+919876543210",
      waNumber: "919876543210"
    },
    {
      name: { en: "Mrs. [Host Name 2]", te: "శ్రీమతి [హోస్ట్ పేరు 2]" },
      phoneDisplay: "+91 91234 56789",
      phoneHref: "+919123456789",
      waNumber: "919123456789"
    }
  ],

  // All translatable text (English & Telugu)
  i18n: {
    en: {
      invocation: "|| Sri Ganeshaya Namah ||",
      eyebrow: "Warmly Inviting You To Our",
      title: "House Warming Ceremony",
      subtitle: "Gruha Pravesham & Satyanarayana Swamy Vratam",
      hostLabel: "Hosted With Love By",
      hostName: "Mr. & Mrs. [Your Family Name]",
      dateDisplay: "Sunday, 14 February 2027",
      muhurthamShort: "Muhurtham: 8:30 AM",
      scrollCue: "Scroll to view invitation ↓",

      welcomeHeading: "With Blessings & Joy",
      welcomeMessage:
        "With the grace of the Almighty and the blessings of our elders, we are delighted to invite you and your family to join us in celebrating the House Warming Ceremony of our new home.",
      blessingLine: "Your presence and blessings will make this occasion truly special.",

      countdownHeading: "Counting Down to the Auspicious Day",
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
      rsvpWhatsApp: "Confirm Attendance on WhatsApp",
      rsvpMessage: "Hello! We would be happy to attend your House Warming Ceremony on 14 Feb 2027.",

      shareHeading: "Share This Invitation",
      shareNote: "Forward this link with family and friends.",
      shareButton: "Share Invitation",
      shareTitle: "House Warming Ceremony Invitation",
      shareText: "You are warmly invited to our House Warming Ceremony! View details here:",
      copiedToast: "Invitation link copied!",

      footerWarm: "We eagerly await your gracious presence.",
      footerFamily: "With warm regards, [Your Family Name]"
    },

    te: {
      invocation: "|| శ్రీ గణేశాయ నమః ||",
      eyebrow: "మా నూతన గృహ",
      title: "గృహ ప్రవేశ ఆహ్వానము",
      subtitle: "శ్రీ సత్యనారాయణ స్వామి వ్రతం & భోజన ప్రసాదం",
      hostLabel: "ఆహ్వానించు వారు",
      hostName: "శ్రీ & శ్రీమతి [మీ కుటుంబ పేరు]",
      dateDisplay: "ఆదివారం, 14 ఫిబ్రవరి 2027",
      muhurthamShort: "ముహూర్తం: ఉదయం 8:30 గం.",
      scrollCue: "పూర్తి వివరాలు చూడండి ↓",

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
      rsvpWhatsApp: "వాట్సాప్ ద్వారా RSVP తెలియజేయండి",
      rsvpMessage: "నమస్కారం! 14 ఫిబ్రవరి 2027న జరిగే మీ గృహ ప్రవేశ వేడుకకు మేము హాజరవుతున్నాము.",

      shareHeading: "ఈ ఆహ్వానాన్ని షేర్ చేయండి",
      shareNote: "ఈ లింక్‌ను మీ బంధుమిత్రులతో పంచుకోండి.",
      shareButton: "ఆహ్వానాన్ని షేర్ చేయండి",
      shareTitle: "గృహ ప్రవేశ ఆహ్వానము",
      shareText: "మా గృహ ప్రవేశ వేడుకకు మిమ్మల్ని సాదరంగా ఆహ్వానిస్తున్నాము! వివరాలు ఇక్కడ చూడండి:",
      copiedToast: "ఆహ్వాన లింక్ కాపీ చేయబడింది!",

      footerWarm: "మీ ఆత్మీయ రాక కోసం ఎదురుచూస్తున్నాము.",
      footerFamily: "మీ శ్రేయోభిలాషులు, [మీ కుటుంబ పేరు]"
    }
  }
};

let currentLang = localStorage.getItem("invite_lang") === "te" ? "te" : "en";
let toastTimer;

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderSchedule(list) {
  const container = document.getElementById("schedule-list");
  container.innerHTML = list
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

function renderContacts(langStrings) {
  const container = document.getElementById("contacts-grid");
  container.innerHTML = EVENT_CONFIG.contacts
    .map(
      (c) => `
      <div class="contact-card">
        <p class="contact-name">${c.name[currentLang]}</p>
        <p class="contact-phone">${c.phoneDisplay}</p>
        <div class="contact-actions">
          <a class="mini-btn" href="tel:${c.phoneHref}">📞 ${langStrings.callLabel}</a>
          <a class="mini-btn wa" href="https://wa.me/${c.waNumber}" target="_blank" rel="noopener noreferrer">💬 ${langStrings.waLabel}</a>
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

  updateCountdown();
}

function updateCountdown() {
  const target = new Date(EVENT_CONFIG.eventStartISO).getTime();
  const now = Date.now();
  const diff = target - now;
  const statusEl = document.getElementById("cd-status");

  if (diff <= 0) {
    ["cd-days", "cd-hours", "cd-mins", "cd-secs"].forEach((id) => {
      document.getElementById(id).textContent = "00";
    });
    statusEl.textContent = EVENT_CONFIG.i18n[currentLang].eventStarted;
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent = String(days).padStart(2, "0");
  document.getElementById("cd-hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("cd-mins").textContent = String(mins).padStart(2, "0");
  document.getElementById("cd-secs").textContent = String(secs).padStart(2, "0");
  statusEl.textContent = "";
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
    } catch {
      // User cancelled or share failed — fall back to clipboard copy
    }
  }
  try {
    await navigator.clipboard.writeText(url);
    showToast(t.copiedToast);
  } catch {
    showToast(url);
  }
}

function setupRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.langBtn));
  });

  document.getElementById("calendar-btn").addEventListener("click", openGoogleCalendar);
  document.getElementById("share-btn").addEventListener("click", shareInvitation);

  applyLanguage(currentLang);
  setInterval(updateCountdown, 1000);
  setupRevealObserver();
});
