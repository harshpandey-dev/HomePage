// Rich, unmistakable visual logos/illustrations so anyone can recognize each service by image alone
const ICONS = {
  // Red PDF + Aadhaar Card + Download Arrow
  aadhaarPdfDownload: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="4" y="6" width="22" height="28" rx="3" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
      <rect x="4" y="6" width="22" height="7" rx="3" fill="#DC2626"/>
      <text x="15" y="11.5" text-anchor="middle" fill="#FFFFFF" font-size="5.5" font-weight="800" font-family="sans-serif">PDF</text>
      <path d="M9 17H21" stroke="#FF6B00" stroke-width="2" stroke-linecap="round"/>
      <path d="M9 21H18" stroke="#138808" stroke-width="2" stroke-linecap="round"/>
      <circle cx="29" cy="27" r="8" fill="#2563EB" stroke="#FFFFFF" stroke-width="1.5"/>
      <path d="M29 23.5V30M29 30L26 27M29 30L32 27" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  // Aadhaar ID Card + Dashed Cut Line + Big Red Scissors
  cardCutter: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="4" y="7" width="28" height="19" rx="3" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.5"/>
      <path d="M4 11H32" stroke="#FF6B00" stroke-width="2.2"/>
      <rect x="7" y="14" width="6" height="7" rx="1" fill="#CBD5E1"/>
      <path d="M16 15.5H28M16 19H25" stroke="#475569" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M4 26H32" stroke="#138808" stroke-width="1.8" stroke-dasharray="2.5 2"/>
      <circle cx="14" cy="32" r="3.5" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>
      <circle cx="26" cy="32" r="3.5" fill="#FEE2E2" stroke="#DC2626" stroke-width="1.8"/>
      <path d="M16.5 29.5L25 21M23.5 29.5L15 21" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
    </svg>`,

  // Calendar + Clock + UIDAI Arc
  appointment: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="5" y="7" width="28" height="26" rx="4" fill="#FFFFFF" stroke="#EF4444" stroke-width="1.8"/>
      <path d="M5 13H33" stroke="#EF4444" stroke-width="2"/>
      <rect x="5" y="7" width="28" height="6" rx="3" fill="#EF4444"/>
      <path d="M12 4V9M26 4V9" stroke="#991B1B" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="27" cy="27" r="7.5" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.8"/>
      <path d="M27 23.5V27.5L29.5 29" stroke="#2563EB" stroke-width="1.8" stroke-linecap="round"/>
      <path d="M10 21H17M10 25H15" stroke="#64748B" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,

  // Person Badge + Golden Key / Lock
  login: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="5" y="15" width="24" height="19" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <path d="M11 15V11C11 7.7 13.7 5 17 5C20.3 5 23 7.7 23 11V15" stroke="#1D4ED8" stroke-width="2.2"/>
      <circle cx="17" cy="22" r="3" fill="#1D4ED8"/>
      <path d="M12.5 29.5C13.3 27 15 26 17 26C19 26 20.7 27 21.5 29.5" stroke="#1D4ED8" stroke-width="2" stroke-linecap="round"/>
      <circle cx="30" cy="25" r="5" fill="#F59E0B" stroke="#FFFFFF" stroke-width="1.5"/>
      <path d="M30 23.5V26.5M28.5 25H31.5" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
    </svg>`,

  // UIDAI Emblem + Home Portal
  aadhaarHome: `
    <svg viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="15" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
      <path d="M10 19C10 13.5 14.5 9 20 9C25.5 9 30 13.5 30 19" stroke="#FF6B00" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M13 21C13 17 16.1 14 20 14C23.9 14 27 17 27 21" stroke="#138808" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="20" cy="20" r="3.2" fill="#DC2626"/>
      <path d="M12 28H28" stroke="#1E40AF" stroke-width="2.4" stroke-linecap="round"/>
    </svg>`,

  // Form + Magnifier + Green Check
  status: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="6" y="5" width="22" height="28" rx="3.5" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.8"/>
      <path d="M11 12H23M11 17H21M11 22H17" stroke="#4F46E5" stroke-width="2" stroke-linecap="round"/>
      <circle cx="27" cy="26" r="7.5" fill="#10B981" stroke="#FFFFFF" stroke-width="1.8"/>
      <path d="M23.8 26L26 28.2L30.5 23.8" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  // Green Shield + Checkmark
  validity: `
    <svg viewBox="0 0 40 40" fill="none">
      <path d="M20 4L32 9V18.5C32 26.5 26.8 32.5 20 35C13.2 32.5 8 26.5 8 18.5V9L20 4Z" fill="#D1FAE5" stroke="#059669" stroke-width="2" stroke-linejoin="round"/>
      <path d="M14 19.5L18.2 23.8L26.5 15.5" stroke="#059669" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  // Magnifying Glass + ID Digits + Key
  retrieve: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="4" y="8" width="24" height="17" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
      <text x="16" y="19" text-anchor="middle" fill="#B45309" font-size="7.5" font-weight="800" font-family="monospace">1234</text>
      <circle cx="26" cy="25" r="7" fill="#FFFFFF" stroke="#D97706" stroke-width="2.2"/>
      <path d="M31 30L36 35" stroke="#B45309" stroke-width="2.8" stroke-linecap="round"/>
    </svg>`,

  // Glossy Plastic PVC Smart Card with Gold Chip
  pvc: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="4" y="9" width="32" height="22" rx="4" fill="#F3E8FF" stroke="#7C3AED" stroke-width="2"/>
      <rect x="4" y="13" width="32" height="4" fill="#7C3AED" opacity="0.25"/>
      <rect x="8" y="19" width="7" height="6" rx="1.2" fill="#FBBF24" stroke="#B45309" stroke-width="1.2"/>
      <path d="M19 21H31M19 25H27" stroke="#6D28D9" stroke-width="2" stroke-linecap="round"/>
      <circle cx="30" cy="14" r="2.2" fill="#10B981"/>
    </svg>`,

  // Smartphone + Envelope + Link
  contactLink: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="7" y="5" width="16" height="29" rx="3.5" fill="#ECFEFF" stroke="#0891B2" stroke-width="2"/>
      <circle cx="15" cy="30" r="1.4" fill="#0891B2"/>
      <rect x="18" y="12" width="17" height="12" rx="2.5" fill="#0891B2" stroke="#FFFFFF" stroke-width="1.2"/>
      <path d="M20 14.5L26.5 19L33 14.5" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="15" cy="14" r="2.5" fill="#10B981"/>
    </svg>`,

  // Ballot Box + Voter ID Card (ECI)
  voter: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="5" y="16" width="30" height="18" rx="3.5" fill="#D1FAE5" stroke="#059669" stroke-width="2"/>
      <path d="M12 16L16 6H27L23 16" fill="#FFFFFF" stroke="#059669" stroke-width="2" stroke-linejoin="round"/>
      <path d="M13 24H27" stroke="#059669" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="20" cy="11" r="1.8" fill="#059669"/>
      <path d="M16 28.5H24" stroke="#047857" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,

  // Blue Income Tax PAN Card + Red PDF Download
  panDownload: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="4" y="8" width="28" height="20" rx="3.5" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>
      <rect x="4" y="8" width="28" height="5" rx="2" fill="#1D4ED8"/>
      <rect x="7" y="16" width="6.5" height="8" rx="1" fill="#60A5FA"/>
      <path d="M16 17H28M16 21H24" stroke="#1E40AF" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="30" cy="27" r="7" fill="#DC2626" stroke="#FFFFFF" stroke-width="1.5"/>
      <path d="M30 23.5V29.5M30 29.5L27.5 27M30 29.5L32.5 27" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,

  // PAN Card + Pencil Update
  panUpdate: `
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="4" y="8" width="27" height="20" rx="3.5" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.8"/>
      <rect x="4" y="8" width="27" height="5" rx="2" fill="#0D9488"/>
      <path d="M8 17H20M8 22H17" stroke="#0F766E" stroke-width="2" stroke-linecap="round"/>
      <path d="M23 27L32 18L35 21L26 30L22 31L23 27Z" fill="#F59E0B" stroke="#FFFFFF" stroke-width="1.3" stroke-linejoin="round"/>
    </svg>`,

  // Printer with Printed Page (FastPrint)
  fastprint: `
    <svg viewBox="0 0 40 40" fill="none">
      <path d="M11 13V6H29V13" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>
      <rect x="5" y="13" width="30" height="14" rx="3.5" fill="#38BDF8" stroke="#0284C7" stroke-width="1.8"/>
      <rect x="11" y="22" width="18" height="12" rx="1.5" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.8"/>
      <path d="M14 26H26M14 30H22" stroke="#0284C7" stroke-width="1.8" stroke-linecap="round"/>
      <circle cx="30" cy="18" r="1.5" fill="#FFFFFF"/>
    </svg>`,

  // Storefront Shop (Indas Shop)
  indas: `
    <svg viewBox="0 0 40 40" fill="none">
      <path d="M5 14L8 7H32L35 14" fill="#F59E0B" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round"/>
      <rect x="7" y="14" width="26" height="19" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.8"/>
      <rect x="15" y="22" width="10" height="11" rx="1.5" fill="#D97706"/>
      <path d="M11 18H29" stroke="#B45309" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,

  // Rupee + Lightning Bolt (IndUPI Fast)
  indupi: `
    <svg viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="14.5" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
      <path d="M21.5 8.5L13 21H19.5L18 31.5L27 18.5H20.5L21.5 8.5Z" fill="#16A34A"/>
    </svg>`
};

// TOPMOST PRIORITY (Under Aadhaar Services): Download Aadhaar (Old & New) + Card Cutter + Appointment + Login
const PRIORITY_DOWNLOAD = {
  en: "Download Aadhaar",
  hi: "आधार डाउनलोड करें",
  oldUrl: "https://myaadhaar.uidai.gov.in/genricDownloadAadhaar/en",
  newUrl: "https://myaadhaarbeta.uidai.gov.in/genricDownloadAadhaar/en",
  icon: ICONS.aadhaarPdfDownload,
  bg: "rgba(220, 38, 38, 0.1)",
  keywords: "download aadhaar pdf e-aadhaar"
};

const PRIORITY_SINGLE_ITEMS = [
  {
    en: "Aadhaar Card Cutter",
    hi: "आधार कार्ड कटर टूल",
    url: "https://card-cutter-tool.netlify.app/",
    icon: ICONS.cardCutter,
    bg: "rgba(147, 51, 234, 0.1)",
    keywords: "aadhaar card cutter crop print scissors tool"
  },
  {
    en: "Book Appointment",
    hi: "अपॉइंटमेंट बुक करें",
    url: "https://bookappointment.uidai.gov.in/",
    icon: ICONS.appointment,
    bg: "rgba(239, 68, 68, 0.1)",
    keywords: "book appointment slot center"
  },
  {
    en: "Aadhaar Login",
    hi: "आधार लॉगिन (MyAadhaar)",
    url: "https://tathya.uidai.gov.in/access/login?role=resident",
    icon: ICONS.login,
    bg: "rgba(37, 99, 235, 0.1)",
    keywords: "aadhaar login tathya resident"
  }
];

// Remaining 6 Side-by-Side Old & New Aadhaar Services
const AADHAAR_SERVICES = [
  {
    en: "Aadhaar Website",
    hi: "आधार मुख्य वेबसाइट",
    oldUrl: "https://myaadhaar.uidai.gov.in/en_IN",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/",
    icon: ICONS.aadhaarHome,
    bg: "rgba(234, 88, 12, 0.1)",
    keywords: "aadhaar website home portal uidai"
  },
  {
    en: "Enrollment / Update Status",
    hi: "नामांकन / अपडेट स्थिति",
    oldUrl: "https://myaadhaar.uidai.gov.in/CheckAadhaarStatus/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/CheckAadhaarStatus/en",
    icon: ICONS.status,
    bg: "rgba(79, 70, 229, 0.1)",
    keywords: "check enrollment update status eid urn"
  },
  {
    en: "Check Aadhaar Validity",
    hi: "आधार वैधता जांचें",
    oldUrl: "https://myaadhaar.uidai.gov.in/check-aadhaar-validity/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/check-aadhaar-validity/en",
    icon: ICONS.validity,
    bg: "rgba(5, 150, 105, 0.1)",
    keywords: "verify aadhaar validity active"
  },
  {
    en: "Retrieve UID / EID / SID",
    hi: "आधार / EID / SID खोजें",
    oldUrl: "https://myaadhaar.uidai.gov.in/retrieve-eid-uid/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/retrieve-eid-uid/en",
    icon: ICONS.retrieve,
    bg: "rgba(217, 119, 6, 0.1)",
    keywords: "retrieve lost aadhaar number eid sid"
  },
  {
    en: "PVC Card Status",
    hi: "पीवीसी कार्ड स्थिति",
    oldUrl: "https://myaadhaar.uidai.gov.in/checkStatus/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/checkStatus/en",
    icon: ICONS.pvc,
    bg: "rgba(124, 58, 237, 0.1)",
    keywords: "aadhaar pvc plastic card order status"
  },
  {
    en: "Email / Mobile Link",
    hi: "ईमेल / मोबाइल लिंक जांच",
    oldUrl: "https://myaadhaar.uidai.gov.in/verify-email-mobile/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/verify-email-mobile/en",
    icon: ICONS.contactLink,
    bg: "rgba(8, 145, 178, 0.1)",
    keywords: "check verify email mobile number link"
  }
];

const VOTER_SERVICES = [
  {
    en: "Voter Card (e-EPIC) Download",
    hi: "वोटर कार्ड डाउनलोड करें",
    url: "https://voters.eci.gov.in/home/e-epic-download",
    icon: ICONS.voter,
    bg: "rgba(5, 150, 105, 0.1)",
    keywords: "voter card epic download election eci",
    horizontal: true
  }
];

const NSDL_SERVICES = [
  {
    en: "PAN Card Download",
    hi: "पैन कार्ड डाउनलोड",
    url: "https://onlineservices.proteantech.in/paam/requestAndDownloadEPAN.html",
    icon: ICONS.panDownload,
    bg: "rgba(29, 78, 216, 0.1)",
    keywords: "nsdl pan card download epan pdf protean"
  },
  {
    en: "Email / Phone / Address",
    hi: "ईमेल / फोन / पता अपडेट",
    url: "https://onlineservices.proteantech.in/paam/endUserAddressUpdate.html",
    icon: ICONS.panUpdate,
    bg: "rgba(13, 148, 136, 0.1)",
    keywords: "nsdl pan email phone mobile address update facility"
  }
];

// Last Separate Category: Only the 3 Cyber Portals
const CYBER_PORTALS = [
  {
    en: "FastPrint Portal",
    hi: "फास्टप्रिंट पोर्टल",
    url: "https://fastprintportal.net/members/login",
    icon: ICONS.fastprint,
    bg: "rgba(2, 132, 199, 0.1)",
    keywords: "fastprint portal print login"
  },
  {
    en: "Indas Shop",
    hi: "इंडास शॉप",
    url: "https://indas.shop/login.php",
    icon: ICONS.indas,
    bg: "rgba(217, 119, 6, 0.1)",
    keywords: "indas shop login portal"
  },
  {
    en: "IndUPI Fast",
    hi: "इंडयूपीआई फास्ट",
    url: "https://indupifast.in/dashboard/login.php",
    icon: ICONS.indupi,
    bg: "rgba(22, 163, 74, 0.1)",
    keywords: "indupifast upi payment dashboard login"
  }
];

function renderSplitCard(item, isPriority = false) {
  return `
    <article class="split-card ${isPriority ? "is-priority" : ""} searchable"
             data-search="${(item.en + " " + item.hi + " " + item.keywords + " old new").toLowerCase()}">
      <div class="card-head">
        <div class="pic-box" style="background:${item.bg}">${item.icon}</div>
        <div class="card-titles">
          <span class="en">${item.en}</span>
          <span class="hi">${item.hi}</span>
        </div>
      </div>
      <div class="split-actions">
        <a class="split-link link-old" href="${item.oldUrl}" target="_blank" rel="noopener noreferrer" title="Open Old Aadhaar Portal">
          <span>Old</span>
          <span class="sub-hi">(पुराना)</span>
        </a>
        <a class="split-link link-new" href="${item.newUrl}" target="_blank" rel="noopener noreferrer" title="Open New Aadhaar Beta Portal">
          <span>New</span>
          <span class="sub-hi">(नया)</span>
        </a>
      </div>
    </article>
  `;
}

function renderDashboard() {
  // 1. Top Priority Zone: Download Aadhaar (Old/New) + Card Cutter + Book Appointment + Aadhaar Login
  const topRow = document.getElementById("aadhaarTopRow");
  const singleCardsHtml = PRIORITY_SINGLE_ITEMS.map(item => `
    <a class="single-card-btn is-priority searchable" href="${item.url}" target="_blank" rel="noopener noreferrer"
       data-search="${(item.en + " " + item.hi + " " + item.keywords).toLowerCase()}">
      <div class="pic-box" style="background:${item.bg}">${item.icon}</div>
      <div class="card-titles">
        <span class="en">${item.en}</span>
        <span class="hi">${item.hi}</span>
      </div>
      <span class="open-tag" aria-hidden="true">↗</span>
    </a>
  `).join("");

  topRow.innerHTML = renderSplitCard(PRIORITY_DOWNLOAD, true) + singleCardsHtml;

  // 2. Remaining 6 Aadhaar Split Cards
  const aadhaarGrid = document.getElementById("aadhaarGrid");
  aadhaarGrid.innerHTML = AADHAAR_SERVICES.map(item => renderSplitCard(item, false)).join("");

  // 3. Right Column Categories: Voter, NSDL PAN, Cyber Portal (last)
  const renderTiles = (containerId, items) => {
    document.getElementById(containerId).innerHTML = items.map(item => `
      <a class="tile-btn ${item.horizontal ? "horizontal" : ""} searchable" href="${item.url}" target="_blank" rel="noopener noreferrer"
         data-search="${(item.en + " " + item.hi + " " + item.keywords).toLowerCase()}">
        <div class="pic-box" style="background:${item.bg}">${item.icon}</div>
        <div class="card-titles">
          <span class="en">${item.en}</span>
          <span class="hi">${item.hi}</span>
        </div>
      </a>
    `).join("");
  };

  renderTiles("voterGrid", VOTER_SERVICES);
  renderTiles("nsdlGrid", NSDL_SERVICES);
  renderTiles("cyberGrid", CYBER_PORTALS);
}

// Live Search Filtering (English + Hindi)
function setupSearch() {
  const input = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearch");
  const emptyState = document.getElementById("emptyState");
  const resetBtn = document.getElementById("resetSearchBtn");

  const applyFilter = () => {
    const query = input.value.trim().toLowerCase();
    clearBtn.classList.toggle("hidden", !query);

    let totalVisible = 0;
    document.querySelectorAll(".searchable").forEach(el => {
      const match = !query || el.dataset.search.includes(query);
      el.classList.toggle("hidden", !match);
      if (match) totalVisible++;
    });

    document.querySelectorAll(".panel").forEach(panel => {
      const visibleItems = panel.querySelectorAll(".searchable:not(.hidden)").length;
      panel.classList.toggle("hidden", visibleItems === 0);
    });

    const priorityZone = document.querySelector(".priority-zone");
    if (priorityZone) {
      const visiblePriority = priorityZone.querySelectorAll(".searchable:not(.hidden)").length;
      priorityZone.classList.toggle("hidden", visiblePriority === 0);
    }

    emptyState.classList.toggle("hidden", totalVisible > 0);
  };

  input.addEventListener("input", applyFilter);
  clearBtn.addEventListener("click", () => {
    input.value = "";
    applyFilter();
    input.focus();
  });
  resetBtn.addEventListener("click", () => {
    input.value = "";
    applyFilter();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== input) {
      e.preventDefault();
      input.focus();
    } else if (e.key === "Escape" && document.activeElement === input) {
      input.value = "";
      applyFilter();
      input.blur();
    }
  });
}

// Theme Toggle (Light / Dark)
function setupTheme() {
  const html = document.documentElement;
  const toggleBtn = document.getElementById("themeToggle");
  const icon = document.getElementById("themeIcon");

  const saved = localStorage.getItem("hub-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialTheme = saved || (prefersDark ? "dark" : "light");

  const applyTheme = (theme) => {
    html.setAttribute("data-theme", theme);
    icon.textContent = theme === "dark" ? "☀️" : "🌙";
    localStorage.setItem("hub-theme", theme);
  };

  applyTheme(initialTheme);

  toggleBtn.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });
}

renderDashboard();
setupSearch();
setupTheme();
