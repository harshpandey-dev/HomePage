// Custom colorful SVG illustrations for each service button
const ICONS = {
  appointment: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="4" y="7" width="28" height="24" rx="5" fill="#FEE2E2" stroke="#EF4444" stroke-width="2"/>
      <path d="M4 13H32" stroke="#EF4444" stroke-width="2"/>
      <path d="M11 4V9M25 4V9" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="18" cy="22" r="5" fill="#EF4444"/>
      <path d="M18 19.5V22.5L20 23.5" stroke="white" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  login: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="5" y="15" width="26" height="16" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <path d="M12 15V11C12 7.686 14.686 5 18 5C21.314 5 24 7.686 24 11V15" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="18" cy="22.5" r="2.5" fill="#2563EB"/>
      <path d="M18 25V27.5" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  home: `
    <svg viewBox="0 0 36 36" fill="none">
      <path d="M5 17L18 6L31 17" stroke="#EA580C" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M8 15V29C8 30.1 8.9 31 10 31H26C27.1 31 28 30.1 28 29V15" fill="#FFEDD5" stroke="#EA580C" stroke-width="2"/>
      <rect x="14.5" y="21" width="7" height="10" rx="1.5" fill="#EA580C"/>
    </svg>`,
  download: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="5" y="6" width="26" height="24" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
      <path d="M18 11V21M18 21L13.5 16.5M18 21L22.5 16.5" stroke="#1D4ED8" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M11 25H25" stroke="#2563EB" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`,
  status: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="6" y="5" width="20" height="26" rx="3.5" fill="#E0E7FF" stroke="#4F46E5" stroke-width="2"/>
      <path d="M11 12H21M11 17H19M11 22H16" stroke="#4F46E5" stroke-width="2" stroke-linecap="round"/>
      <circle cx="25" cy="24" r="6" fill="#4F46E5"/>
      <path d="M22.5 24L24.2 25.7L27.8 22.1" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  validity: `
    <svg viewBox="0 0 36 36" fill="none">
      <path d="M18 4L29 8.5V17C29 24.5 24.2 29.8 18 32C11.8 29.8 7 24.5 7 17V8.5L18 4Z" fill="#D1FAE5" stroke="#059669" stroke-width="2" stroke-linejoin="round"/>
      <path d="M13 18L16.5 21.5L23.5 14" stroke="#059669" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  retrieve: `
    <svg viewBox="0 0 36 36" fill="none">
      <circle cx="14" cy="15" r="7" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
      <circle cx="14" cy="15" r="2.2" fill="#D97706"/>
      <path d="M19.5 20L30 30.5M26 26.5L29 23.5M23 23.5L26 20.5" stroke="#D97706" stroke-width="2.3" stroke-linecap="round"/>
    </svg>`,
  pvc: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="4" y="8" width="28" height="20" rx="4" fill="#F3E8FF" stroke="#7C3AED" stroke-width="2"/>
      <rect x="8" y="13" width="6" height="5" rx="1" fill="#F59E0B" stroke="#B45309" stroke-width="1.2"/>
      <path d="M18 14H27M18 18H25M8 23H22" stroke="#7C3AED" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  contactLink: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="7" y="5" width="15" height="26" rx="3.5" fill="#CFFAFE" stroke="#0891B2" stroke-width="2"/>
      <circle cx="14.5" cy="27" r="1.3" fill="#0891B2"/>
      <rect x="17" y="11" width="15" height="11" rx="2.5" fill="#0891B2"/>
      <path d="M18.5 13L24.5 17.5L30.5 13" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  voter: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="5" y="14" width="26" height="17" rx="3.5" fill="#D1FAE5" stroke="#059669" stroke-width="2"/>
      <path d="M11 14L15 6H25L21 14" fill="#A7F3D0" stroke="#059669" stroke-width="2" stroke-linejoin="round"/>
      <path d="M12 22.5H24" stroke="#059669" stroke-width="2.2" stroke-linecap="round"/>
      <circle cx="18" cy="10" r="1.4" fill="#059669"/>
    </svg>`,
  panDownload: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="4" y="8" width="28" height="20" rx="3.5" fill="#E0E7FF" stroke="#4338CA" stroke-width="2"/>
      <rect x="8" y="13" width="6" height="7" rx="1" fill="#6366F1"/>
      <path d="M17 14H27M17 18H24" stroke="#4338CA" stroke-width="2" stroke-linecap="round"/>
      <circle cx="27" cy="24" r="5" fill="#4338CA"/>
      <path d="M27 21.8V25.8M27 25.8L25.2 24M27 25.8L28.8 24" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
  panUpdate: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="4" y="8" width="25" height="19" rx="3.5" fill="#CCFBF1" stroke="#0D9488" stroke-width="2"/>
      <path d="M9 14H19M9 19H16" stroke="#0D9488" stroke-width="2" stroke-linecap="round"/>
      <path d="M22 25L30.5 16.5L33 19L24.5 27.5L21 28.5L22 25Z" fill="#0D9488" stroke="white" stroke-width="1.2" stroke-linejoin="round"/>
    </svg>`,
  fastprint: `
    <svg viewBox="0 0 36 36" fill="none">
      <path d="M10 12V6H26V12" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
      <rect x="5" y="12" width="26" height="13" rx="3" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
      <rect x="10" y="20" width="16" height="10" rx="1.5" fill="white" stroke="#0284C7" stroke-width="2"/>
      <path d="M13 24H23M13 27H20" stroke="#0284C7" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
  indas: `
    <svg viewBox="0 0 36 36" fill="none">
      <path d="M6 13L9 7H27L30 13" fill="#FEF3C7" stroke="#D97706" stroke-width="2" stroke-linejoin="round"/>
      <rect x="7" y="13" width="22" height="17" rx="3" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
      <path d="M14 21C14 23.2 15.8 25 18 25C20.2 25 22 23.2 22 21" stroke="#B45309" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
  indupi: `
    <svg viewBox="0 0 36 36" fill="none">
      <circle cx="18" cy="18" r="13" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
      <path d="M19.5 8L12 19.5H18L16.5 28L24 16.5H18L19.5 8Z" fill="#16A34A"/>
    </svg>`,
  cutter: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="5" y="9" width="26" height="18" rx="3" fill="#F3E8FF" stroke="#9333EA" stroke-width="2" stroke-dasharray="3 2"/>
      <circle cx="12" cy="24" r="3.5" fill="white" stroke="#9333EA" stroke-width="2"/>
      <circle cx="24" cy="24" r="3.5" fill="white" stroke="#9333EA" stroke-width="2"/>
      <path d="M14.5 21.5L23 11M21.5 21.5L13 11" stroke="#7E22CE" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
  mail: `
    <svg viewBox="0 0 36 36" fill="none">
      <rect x="4" y="8" width="28" height="20" rx="4" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
      <path d="M6 10L18 20L30 10" stroke="#0284C7" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
};

// Top Priority Aadhaar Actions (Book Appointment & Aadhaar Login)
const AADHAAR_TOP_ACTIONS = [
  {
    en: "Book Appointment",
    hi: "अपॉइंटमेंट बुक करें",
    url: "https://bookappointment.uidai.gov.in/",
    icon: ICONS.appointment,
    bg: "rgba(239, 68, 68, 0.12)",
    keywords: "book appointment slot center"
  },
  {
    en: "Aadhaar Login",
    hi: "आधार लॉगिन (MyAadhaar)",
    url: "https://tathya.uidai.gov.in/access/login?role=resident",
    icon: ICONS.login,
    bg: "rgba(37, 99, 235, 0.12)",
    keywords: "aadhaar login tathya resident"
  }
];

// 7 Side-by-Side Old & New Aadhaar Services
const AADHAAR_SERVICES = [
  {
    en: "Aadhaar Website",
    hi: "आधार मुख्य वेबसाइट",
    oldUrl: "https://myaadhaar.uidai.gov.in/en_IN",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/",
    icon: ICONS.home,
    bg: "rgba(234, 88, 12, 0.12)",
    keywords: "aadhaar website home portal uidai"
  },
  {
    en: "Download Aadhaar",
    hi: "आधार डाउनलोड करें",
    oldUrl: "https://myaadhaar.uidai.gov.in/genricDownloadAadhaar/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/genricDownloadAadhaar/en",
    icon: ICONS.download,
    bg: "rgba(37, 99, 235, 0.12)",
    keywords: "download aadhaar e-aadhaar pdf"
  },
  {
    en: "Enrollment / Update Status",
    hi: "नामांकन / अपडेट स्थिति",
    oldUrl: "https://myaadhaar.uidai.gov.in/CheckAadhaarStatus/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/CheckAadhaarStatus/en",
    icon: ICONS.status,
    bg: "rgba(79, 70, 229, 0.12)",
    keywords: "check enrollment update status eid urn"
  },
  {
    en: "Check Aadhaar Validity",
    hi: "आधार वैधता जांचें",
    oldUrl: "https://myaadhaar.uidai.gov.in/check-aadhaar-validity/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/check-aadhaar-validity/en",
    icon: ICONS.validity,
    bg: "rgba(5, 150, 105, 0.12)",
    keywords: "verify aadhaar validity active mobile"
  },
  {
    en: "Retrieve UID / EID / SID",
    hi: "आधार / EID / SID खोजें",
    oldUrl: "https://myaadhaar.uidai.gov.in/retrieve-eid-uid/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/retrieve-eid-uid/en",
    icon: ICONS.retrieve,
    bg: "rgba(217, 119, 6, 0.12)",
    keywords: "retrieve lost aadhaar number eid sid"
  },
  {
    en: "PVC Card Status",
    hi: "पीवीसी कार्ड स्थिति",
    oldUrl: "https://myaadhaar.uidai.gov.in/checkStatus/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/checkStatus/en",
    icon: ICONS.pvc,
    bg: "rgba(124, 58, 237, 0.12)",
    keywords: "aadhaar pvc plastic card order status"
  },
  {
    en: "Email / Mobile Link",
    hi: "ईमेल / मोबाइल लिंक जांच",
    oldUrl: "https://myaadhaar.uidai.gov.in/verify-email-mobile/en",
    newUrl: "https://myaadhaarbeta.uidai.gov.in/verify-email-mobile/en",
    icon: ICONS.contactLink,
    bg: "rgba(8, 145, 178, 0.12)",
    keywords: "check verify email mobile number link"
  }
];

const VOTER_SERVICES = [
  {
    en: "Voter Card (e-EPIC)",
    hi: "वोटर कार्ड डाउनलोड",
    url: "https://voters.eci.gov.in/home/e-epic-download",
    icon: ICONS.voter,
    bg: "rgba(5, 150, 105, 0.12)",
    keywords: "voter card epic download election eci"
  }
];

const NSDL_SERVICES = [
  {
    en: "PAN Card Download",
    hi: "पैन कार्ड डाउनलोड",
    url: "https://onlineservices.proteantech.in/paam/requestAndDownloadEPAN.html",
    icon: ICONS.panDownload,
    bg: "rgba(67, 56, 202, 0.12)",
    keywords: "nsdl pan card download epan protean"
  },
  {
    en: "Email / Phone / Address",
    hi: "ईमेल / फोन / पता अपडेट",
    url: "https://onlineservices.proteantech.in/paam/endUserAddressUpdate.html",
    icon: ICONS.panUpdate,
    bg: "rgba(13, 148, 136, 0.12)",
    keywords: "nsdl pan email phone mobile address update facility"
  }
];

const CYBER_PORTALS = [
  {
    en: "FastPrint Portal",
    hi: "फास्टप्रिंट पोर्टल",
    url: "https://fastprintportal.net/members/login",
    icon: ICONS.fastprint,
    bg: "rgba(2, 132, 199, 0.12)",
    keywords: "fastprint portal print login"
  },
  {
    en: "Indas Shop",
    hi: "इंडास शॉप",
    url: "https://indas.shop/login.php",
    icon: ICONS.indas,
    bg: "rgba(217, 119, 6, 0.12)",
    keywords: "indas shop login portal"
  },
  {
    en: "IndUPI Fast",
    hi: "इंडयूपीआई फास्ट",
    url: "https://indupifast.in/dashboard/login.php",
    icon: ICONS.indupi,
    bg: "rgba(22, 163, 74, 0.12)",
    keywords: "indupifast upi payment dashboard login"
  },
  {
    en: "Aadhaar Cutter Tool",
    hi: "आधार कटर टूल",
    url: "https://card-cutter-tool.netlify.app/",
    icon: ICONS.cutter,
    bg: "rgba(147, 51, 234, 0.12)",
    keywords: "aadhaar card cutter crop print tool"
  },
  {
    en: "CyberCafe Mail",
    hi: "साइबरकैफे मेल",
    url: "https://cybercafe-q4j0.onrender.com/",
    icon: ICONS.mail,
    bg: "rgba(14, 165, 233, 0.12)",
    keywords: "mail email cybercafe inbox"
  }
];

function renderDashboard() {
  // 1. Aadhaar Top Priority Actions
  const topRow = document.getElementById("aadhaarTopRow");
  topRow.innerHTML = AADHAAR_TOP_ACTIONS.map(item => `
    <a class="priority-btn searchable" href="${item.url}" target="_blank" rel="noopener noreferrer"
       data-search="${(item.en + ' ' + item.hi + ' ' + item.keywords).toLowerCase()}">
      <div class="pic-wrap" style="background:${item.bg}">${item.icon}</div>
      <div class="priority-text">
        <span class="en">${item.en}</span>
        <span class="hi">${item.hi}</span>
      </div>
      <span class="priority-arrow" aria-hidden="true">Open ↗</span>
    </a>
  `).join("");

  // 2. Aadhaar Big Picture Grid (Old & New side-by-side)
  const aadhaarGrid = document.getElementById("aadhaarGrid");
  aadhaarGrid.innerHTML = AADHAAR_SERVICES.map(item => `
    <article class="aadhaar-card searchable"
             data-search="${(item.en + ' ' + item.hi + ' ' + item.keywords + ' old new').toLowerCase()}">
      <div class="pic-box" style="background:${item.bg}">${item.icon}</div>
      <div class="card-titles">
        <span class="en">${item.en}</span>
        <span class="hi">${item.hi}</span>
      </div>
      <div class="split-actions">
        <a class="split-link link-old" href="${item.oldUrl}" target="_blank" rel="noopener noreferrer" title="Open Old Aadhaar Portal">
          <span>Old</span>
          <span class="sub-hi">पुराना</span>
        </a>
        <a class="split-link link-new" href="${item.newUrl}" target="_blank" rel="noopener noreferrer" title="Open New Aadhaar Beta Portal">
          <span>New</span>
          <span class="sub-hi">नया</span>
        </a>
      </div>
    </article>
  `).join("");

  // 3. Helper for Tile Buttons (Voter, NSDL, Cyber Portal)
  const renderTiles = (containerId, items) => {
    document.getElementById(containerId).innerHTML = items.map(item => `
      <a class="tile-btn searchable" href="${item.url}" target="_blank" rel="noopener noreferrer"
         data-search="${(item.en + ' ' + item.hi + ' ' + item.keywords).toLowerCase()}">
        <div class="pic-box" style="background:${item.bg}">${item.icon}</div>
        <span class="en">${item.en}</span>
        <span class="hi">${item.hi}</span>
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

    // Hide empty category panels during search
    document.querySelectorAll(".panel").forEach(panel => {
      const visibleItems = panel.querySelectorAll(".searchable:not(.hidden)").length;
      panel.classList.toggle("hidden", visibleItems === 0);
    });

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

  // Keyboard shortcuts: '/' to focus search, 'Escape' to clear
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
