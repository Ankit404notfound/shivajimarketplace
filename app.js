(() => {
  const DB_KEY = "shivaji_mp_live_db_v1";
  const SESSION_KEY = "shivaji_mp_live_session_v1";

  const PRODUCT_SVGS = {
    "preset:cycle": `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="132" rx="82" ry="8" fill="#E2E8F0"/>
      <circle cx="56" cy="96" r="32" stroke="#1E293B" stroke-width="5" fill="#F8FAFC"/>
      <circle cx="56" cy="96" r="24" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 4"/>
      <circle cx="164" cy="96" r="32" stroke="#1E293B" stroke-width="5" fill="#F8FAFC"/>
      <circle cx="164" cy="96" r="24" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4 4"/>
      <path d="M56 96L94 54H140L164 96M94 54L106 96H56M140 54L106 96" stroke="#00827A" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M84 44H104" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>
      <path d="M138 42H154L148 34" stroke="#1E293B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="106" cy="96" r="7" fill="#334155"/>
    </svg>`,
    "preset:books": `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="132" rx="74" ry="8" fill="#E2E8F0"/>
      <rect x="46" y="96" width="128" height="28" rx="4" fill="#1E3A5F"/>
      <rect x="52" y="101" width="116" height="18" rx="2" fill="#F8FAFC"/>
      <rect x="54" y="68" width="112" height="28" rx="4" fill="#00827A"/>
      <rect x="60" y="73" width="100" height="18" rx="2" fill="#F8FAFC"/>
      <rect x="62" y="40" width="96" height="28" rx="4" fill="#D97706"/>
      <rect x="68" y="45" width="84" height="18" rx="2" fill="#FFFBEB"/>
      <line x1="82" y1="54" x2="136" y2="54" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    "preset:calculator": `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="134" rx="52" ry="7" fill="#E2E8F0"/>
      <rect x="70" y="20" width="80" height="110" rx="10" fill="#1E293B"/>
      <rect x="80" y="32" width="60" height="26" rx="4" fill="#CFE3DC"/>
      <text x="132" y="50" text-anchor="end" font-family="monospace" font-size="13" font-weight="bold" fill="#0F172A">991EX</text>
      <g fill="#475569">
        <rect x="80" y="68" width="12" height="10" rx="2"/><rect x="96" y="68" width="12" height="10" rx="2"/><rect x="112" y="68" width="12" height="10" rx="2"/><rect x="128" y="68" width="12" height="10" rx="2" fill="#D97706"/>
        <rect x="80" y="84" width="12" height="10" rx="2"/><rect x="96" y="84" width="12" height="10" rx="2"/><rect x="112" y="84" width="12" height="10" rx="2"/><rect x="128" y="84" width="12" height="10" rx="2"/>
        <rect x="80" y="100" width="12" height="10" rx="2"/><rect x="96" y="100" width="12" height="10" rx="2"/><rect x="112" y="100" width="12" height="10" rx="2"/><rect x="128" y="100" width="12" height="22" rx="2" fill="#00827A"/>
        <rect x="80" y="114" width="28" height="8" rx="2"/><rect x="112" y="114" width="12" height="8" rx="2"/>
      </g>
    </svg>`,
    "preset:desk": `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="132" rx="78" ry="8" fill="#E2E8F0"/>
      <path d="M52 84L44 124M168 84L176 124" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
      <rect x="40" y="72" width="140" height="14" rx="5" fill="#B47B48"/>
      <path d="M138 72V44L118 32" stroke="#1E293B" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M106 32H130L124 44H112L106 32Z" fill="#00827A"/>
      <rect x="64" y="56" width="44" height="16" rx="2" fill="#475569"/>
    </svg>`,
    "preset:headphones": `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="132" rx="58" ry="7" fill="#E2E8F0"/>
      <path d="M64 90V74C64 48.5949 84.5949 28 110 28C135.405 28 156 48.5949 156 74V90" stroke="#1E293B" stroke-width="9" stroke-linecap="round"/>
      <rect x="52" y="76" width="24" height="44" rx="10" fill="#00827A"/>
      <rect x="144" y="76" width="24" height="44" rx="10" fill="#00827A"/>
      <rect x="68" y="82" width="8" height="32" rx="4" fill="#0F172A"/>
      <rect x="144" y="82" width="8" height="32" rx="4" fill="#0F172A"/>
    </svg>`,
    "preset:sports": `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="134" rx="68" ry="7" fill="#E2E8F0"/>
      <g transform="rotate(-30 105 75)">
        <ellipse cx="105" cy="50" rx="28" ry="36" stroke="#00827A" stroke-width="6" fill="#F8FAFC"/>
        <line x1="88" y1="30" x2="122" y2="30" stroke="#CBD5E1" stroke-width="1.5"/>
        <line x1="82" y1="45" x2="128" y2="45" stroke="#CBD5E1" stroke-width="1.5"/>
        <line x1="84" y1="60" x2="126" y2="60" stroke="#CBD5E1" stroke-width="1.5"/>
        <line x1="95" y1="18" x2="95" y2="82" stroke="#CBD5E1" stroke-width="1.5"/>
        <line x1="105" y1="15" x2="105" y2="85" stroke="#CBD5E1" stroke-width="1.5"/>
        <line x1="115" y1="18" x2="115" y2="82" stroke="#CBD5E1" stroke-width="1.5"/>
        <line x1="105" y1="86" x2="105" y2="126" stroke="#1E293B" stroke-width="5"/>
        <rect x="100" y="114" width="10" height="22" rx="3" fill="#D97706"/>
      </g>
      <path d="M150 96L164 82L172 98L156 106Z" fill="#FFFFFF" stroke="#475569" stroke-width="2"/>
      <circle cx="152" cy="102" r="5" fill="#D97706"/>
    </svg>`,
    "preset:kettle": `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="132" rx="56" ry="7" fill="#E2E8F0"/>
      <rect x="70" y="118" width="80" height="10" rx="4" fill="#1E293B"/>
      <path d="M74 118L82 44H138L146 118H74Z" fill="#CBD5E1" stroke="#475569" stroke-width="3"/>
      <path d="M78 44H142L134 32H86L78 44Z" fill="#1E293B"/>
      <path d="M142 54H162C168 54 170 60 170 66V94C170 100 166 104 160 104H144" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>
      <path d="M82 50L66 44L78 66" fill="#CBD5E1" stroke="#475569" stroke-width="3" stroke-linejoin="round"/>
    </svg>`,
    "preset:lab": `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="132" rx="70" ry="7" fill="#E2E8F0"/>
      <path d="M56 116L156 36V116H56Z" fill="#E6F4F3" stroke="#00827A" stroke-width="4" stroke-linejoin="round"/>
      <path d="M92 98L138 62V98H92Z" fill="#F8FAFC" stroke="#00827A" stroke-width="3"/>
      <rect x="44" y="42" width="16" height="74" rx="3" fill="#D97706"/>
      <circle cx="52" cy="54" r="3" fill="#FFF"/>
    </svg>`,
    "preset:fashion": `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="132" rx="54" ry="7" fill="#E2E8F0"/>
      <path d="M90 36C90 26 130 26 130 36" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>
      <rect x="68" y="38" width="84" height="86" rx="18" fill="#1E3A5F"/>
      <rect x="80" y="74" width="60" height="38" rx="8" fill="#00827A"/>
      <line x1="94" y1="84" x2="126" y2="84" stroke="#FFF" stroke-width="3" stroke-linecap="round"/>
    </svg>`,
    "preset:other": `<svg viewBox="0 0 220 150" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="110" cy="132" rx="60" ry="7" fill="#E2E8F0"/>
      <path d="M64 52L110 30L156 52V104L110 126L64 104V52Z" fill="#E2E8F0" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>
      <path d="M64 52L110 74L156 52M110 74V126" stroke="#334155" stroke-width="3"/>
    </svg>`,
  };

  const CATEGORY_PRESET = {
    "Books & Notes": "preset:books",
    "Cycles": "preset:cycle",
    "Electronics": "preset:headphones",
    "Room Essentials": "preset:desk",
    "Sports & Fitness": "preset:sports",
    "Lab & Stationery": "preset:lab",
    "Fashion & Gear": "preset:fashion",
    "Other": "preset:other",
  };

  function seedDatabase() {
    const now = Math.floor(Date.now() / 1000);
    return {
      nextStudentId: 5,
      nextListingId: 9,
      nextMessageId: 1,
      students: [
        { id: 1, phone: "9876543210", name: "Rohan Kulkarni", roomNo: "B-204", blockWing: "Block B (2nd Floor)", rollNo: "23BCS042", branch: "CSE", yearOfStudy: "3rd Year", meetupSpot: "Shivaji Mess Courtyard", createdAt: now - 345600 },
        { id: 2, phone: "9811223344", name: "Ananya Deshmukh", roomNo: "A-112", blockWing: "Block A (1st Floor)", rollNo: "24BEC019", branch: "ECE", yearOfStudy: "2nd Year", meetupSpot: "Block A Common Room", createdAt: now - 259200 },
        { id: 3, phone: "9922334455", name: "Kabir Verma", roomNo: "C-308", blockWing: "Block C (3rd Floor)", rollNo: "22BME077", branch: "Mechanical", yearOfStudy: "4th Year", meetupSpot: "Hostel Cycle Stand", createdAt: now - 172800 },
        { id: 4, phone: "9765432109", name: "Siddharth Nair", roomNo: "N-105", blockWing: "New Wing", rollNo: "24BCS118", branch: "CSE", yearOfStudy: "2nd Year", meetupSpot: "Shivaji Main Gate", createdAt: now - 86400 },
      ],
      listings: [
        { id: 1, sellerId: 3, title: "Hero Sprint Riot 21-Speed Gear Cycle", description: "Well-maintained 21-speed Shimano gear cycle, dual disc brakes, recently serviced chain and new rear tube. Selling because graduating next month. Includes lock and bell.", category: "Cycles", price: 4800, negotiable: true, condition: "Good", imageUrl: "preset:cycle", locationNote: "Parked at Block C Cycle Stand", status: "active", views: 34, createdAt: now - 3600 * 3 },
        { id: 2, sellerId: 1, title: "CLRS + Operating Systems + GATE CSE Books Bundle (5 Books)", description: "Includes Introduction to Algorithms (Cormen), Galvin OS, Tanenbaum Networks, and 2 GATE PYQ workbooks. Minimal pencil markings, clean binding.", category: "Books & Notes", price: 1150, negotiable: true, condition: "Like New", imageUrl: "preset:books", locationNote: "Room B-204 pickup anytime after 5 PM", status: "active", views: 27, createdAt: now - 3600 * 7 },
        { id: 3, sellerId: 2, title: "Casio fx-991EX Classwiz Scientific Calculator", description: "Original Casio fx-991EX with solar + battery, barely used for 2 semesters. Allowed in all end-sem exams. Comes with slide cover.", category: "Lab & Stationery", price: 850, negotiable: false, condition: "Like New", imageUrl: "preset:calculator", locationNote: "Block A Common Room", status: "active", views: 19, createdAt: now - 3600 * 12 },
        { id: 4, sellerId: 4, title: "Foldable Wooden Study Table + LED Clip Desk Lamp", description: "Sturdy bed-study foldable laptop table with cup holder + 3-mode rechargeable LED study lamp. Great for late-night hostel prep.", category: "Room Essentials", price: 650, negotiable: true, condition: "Good", imageUrl: "preset:desk", locationNote: "New Wing Room N-105", status: "active", views: 22, createdAt: now - 3600 * 20 },
        { id: 5, sellerId: 1, title: "boAt Rockerz 450 Wireless Headphones + Braided Cable", description: "Good battery backup (12+ hours), clean ear cushions, Bluetooth 5.0 + AUX cable included. Ideal for lectures and music.", category: "Electronics", price: 700, negotiable: true, condition: "Good", imageUrl: "preset:headphones", locationNote: "Shivaji Mess Courtyard", status: "active", views: 16, createdAt: now - 3600 * 30 },
        { id: 6, sellerId: 3, title: "Yonex Astrox Smash Badminton Racket + Grip + 4 Shuttles", description: "Strung at 24 lbs, freshly wrapped overgrip, zero frame cracks. Selling with padded Yonex half-cover and Mavis 350 shuttles.", category: "Sports & Fitness", price: 1350, negotiable: true, condition: "Like New", imageUrl: "preset:sports", locationNote: "Hostel Badminton Court / C-308", status: "active", views: 31, createdAt: now - 3600 * 44 },
        { id: 7, sellerId: 2, title: "Prestige Electric Kettle 1.5L (Stainless Steel)", description: "Boils water in 3 mins for maggi, coffee, and tea. Auto-cut-off works smoothly. Clean interior, descaled last week.", category: "Room Essentials", price: 450, negotiable: false, condition: "Good", imageUrl: "preset:kettle", locationNote: "Room A-112", status: "active", views: 41, createdAt: now - 3600 * 52 },
        { id: 8, sellerId: 4, title: "1st Year Engineering Drawing Kit + Drafter + Lab Coat (L)", description: "Complete Omega mini-drafter, rolling scale, compass box, drawing sheet holder tube, and crisp white workshop lab coat (Size L).", category: "Lab & Stationery", price: 550, negotiable: true, condition: "Brand New", imageUrl: "preset:lab", locationNote: "Shivaji Main Gate", status: "active", views: 14, createdAt: now - 3600 * 68 },
      ],
      savedByStudent: {},
      messages: [],
      otpStore: {},
    };
  }

  function loadDB() {
    try {
      const raw = localStorage.getItem(DB_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    const seeded = seedDatabase();
    localStorage.setItem(DB_KEY, JSON.stringify(seeded));
    return seeded;
  }

  function saveDB(db) {
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }

  function normalizePhone(raw) {
    let digits = String(raw || "").replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
    return digits;
  }

  function isValidIndianPhone(p) {
    return /^[6-9]\d{9}$/.test(p);
  }

  const state = {
    user: null,
    filters: { q: "", category: "All", block: "All", condition: "All", maxPrice: "", sort: "newest" },
    loginFlow: { phone: "", timerId: null },
    regFlow: { phone: "", registrationToken: "", timerId: null },
    sellImageData: "",
    activeChat: null,
  };

  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatINR(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
  }

  function timeAgo(unixSec) {
    const diff = Math.max(0, Math.floor(Date.now() / 1000) - Number(unixSec || 0));
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  }

  function showToast(msg, type = "info") {
    const stack = $("toast-stack");
    const el = document.createElement("div");
    el.className = `toast ${type}`;
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => el.remove(), 3500);
  }

  function setupOtpBoxes(containerId) {
    const inputs = Array.from($(containerId).querySelectorAll(".otp-box"));
    inputs.forEach((input, idx) => {
      input.addEventListener("input", (e) => {
        const clean = e.target.value.replace(/\D/g, "");
        e.target.value = clean.slice(-1);
        if (clean && idx < inputs.length - 1) inputs[idx + 1].focus();
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Backspace" && !input.value && idx > 0) inputs[idx - 1].focus();
      });
      input.addEventListener("paste", (e) => {
        const pasted = (e.clipboardData?.getData("text") || "").replace(/\D/g, "").slice(0, 6);
        if (pasted.length > 1) {
          e.preventDefault();
          inputs.forEach((box, i) => { box.value = pasted[i] || ""; });
          inputs[Math.min(pasted.length - 1, inputs.length - 1)].focus();
        }
      });
    });
  }

  function getOtpValue(containerId) {
    return Array.from($(containerId).querySelectorAll(".otp-box")).map((i) => i.value.trim()).join("");
  }

  function fillOtpBoxes(containerId, code) {
    Array.from($(containerId).querySelectorAll(".otp-box")).forEach((b, i) => { b.value = code[i] || ""; });
  }

  function startResendCountdown(timerElId, resendBtnId, flowObj) {
    if (flowObj.timerId) clearInterval(flowObj.timerId);
    let secs = 30;
    const timerEl = $(timerElId);
    const resendBtn = $(resendBtnId);
    resendBtn.classList.add("hidden");
    timerEl.classList.remove("hidden");
    timerEl.textContent = `Resend OTP in ${secs}s`;
    flowObj.timerId = setInterval(() => {
      secs -= 1;
      if (secs <= 0) {
        clearInterval(flowObj.timerId);
        flowObj.timerId = null;
        timerEl.classList.add("hidden");
        resendBtn.classList.remove("hidden");
      } else {
        timerEl.textContent = `Resend OTP in ${secs}s`;
      }
    }, 1000);
  }

  function requestOtpLocal(rawPhone) {
    const phone = normalizePhone(rawPhone);
    if (!isValidIndianPhone(phone)) throw new Error("Enter a valid 10-digit Indian mobile number.");
    const db = loadDB();
    const existing = db.students.find((s) => s.phone === phone);
    const code = String(Math.floor(100000 + Math.random() * 900000));
    db.otpStore[phone] = { code, expiresAt: Math.floor(Date.now() / 1000) + 300, regToken: null };
    saveDB(db);
    return { phone, accountExists: Boolean(existing), existingName: existing ? existing.name : null, demoOtp: code };
  }

  function verifyOtpLocal(rawPhone, code) {
    const phone = normalizePhone(rawPhone);
    if (!isValidIndianPhone(phone) || !/^\d{6}$/.test(String(code || "").trim())) {
      throw new Error("Enter a valid 10-digit phone number and 6-digit OTP.");
    }
    const db = loadDB();
    const entry = db.otpStore[phone];
    const now = Math.floor(Date.now() / 1000);
    if (!entry) throw new Error("No active OTP found. Request a new OTP.");
    if (entry.expiresAt < now) throw new Error("OTP expired. Request a new OTP.");
    if (entry.code !== String(code).trim()) throw new Error("Incorrect OTP. Please try again.");

    const student = db.students.find((s) => s.phone === phone);
    if (student) {
      delete db.otpStore[phone];
      saveDB(db);
      localStorage.setItem(SESSION_KEY, String(student.id));
      return { needsRegistration: false, student };
    }
    const regToken = "reg_" + Math.random().toString(36).slice(2) + Date.now();
    entry.regToken = regToken;
    entry.expiresAt = now + 600;
    saveDB(db);
    return { needsRegistration: true, phone, registrationToken: regToken };
  }

  function registerStudentLocal(payload) {
    const phone = normalizePhone(payload.phone);
    const db = loadDB();
    const entry = db.otpStore[phone];
    const now = Math.floor(Date.now() / 1000);
    if (!entry || entry.regToken !== payload.registrationToken || entry.expiresAt < now) {
      throw new Error("Phone verification expired. Verify OTP again.");
    }
    if (db.students.some((s) => s.phone === phone)) {
      throw new Error("Account already exists for this phone. Please log in.");
    }
    const name = String(payload.name || "").trim();
    const roomNo = String(payload.roomNo || "").trim().toUpperCase();
    const blockWing = String(payload.blockWing || "").trim();
    const rollNo = String(payload.rollNo || "").trim().toUpperCase();
    const branch = String(payload.branch || "").trim();
    const yearOfStudy = String(payload.yearOfStudy || "").trim();
    const meetupSpot = String(payload.meetupSpot || "").trim() || `Room ${roomNo} / Shivaji Gate`;

    if (name.length < 2) throw new Error("Enter your full name.");
    if (!roomNo) throw new Error("Enter your hostel room number.");
    if (!blockWing) throw new Error("Select your hostel block / wing.");
    if (!branch) throw new Error("Select your branch / department.");
    if (!yearOfStudy) throw new Error("Select your year of study.");

    const student = { id: db.nextStudentId++, phone, name, roomNo, blockWing, rollNo, branch, yearOfStudy, meetupSpot, createdAt: now };
    db.students.push(student);
    delete db.otpStore[phone];
    saveDB(db);
    localStorage.setItem(SESSION_KEY, String(student.id));
    return student;
  }

  function updateNavUI() {
    const guest = $("nav-auth-guest");
    const userNav = $("nav-auth-user");
    const strip = $("campus-notice-strip");
    if (state.user) {
      guest.classList.add("hidden");
      userNav.classList.remove("hidden");
      strip.classList.add("hidden");
      $("nav-avatar").textContent = (state.user.name || "S").charAt(0).toUpperCase();
      $("nav-user-name").textContent = state.user.name.split(" ")[0];
      $("nav-user-room").textContent = `Room ${state.user.roomNo}`;
    } else {
      guest.classList.remove("hidden");
      userNav.classList.add("hidden");
      strip.classList.remove("hidden");
    }
  }

  function showView(viewName) {
    const protectedViews = new Set(["saved", "my-ads", "messages", "profile"]);
    if (protectedViews.has(viewName) && !state.user) {
      showToast("Please login with Phone & OTP first.", "error");
      window.location.hash = "#login";
      return;
    }
    document.querySelectorAll(".view").forEach((v) => v.classList.add("hidden"));
    const target = $(`view-${viewName}`);
    if (target) target.classList.remove("hidden");
    else { $("view-home").classList.remove("hidden"); viewName = "home"; }

    $("profile-dropdown").classList.add("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (viewName === "home") loadListings();
    if (viewName === "saved") loadSavedListings();
    if (viewName === "my-ads") loadMyListings();
    if (viewName === "messages") loadChatThreads();
    if (viewName === "profile") populateProfileForm();
  }

  function handleRoute() {
    showView((window.location.hash || "#home").slice(1) || "home");
  }

  function enrichListing(db, item) {
    const seller = db.students.find((s) => s.id === item.sellerId) || {
      id: item.sellerId, name: "Hostel Student", roomNo: "—", blockWing: "Shivaji Hostel", branch: "Student", yearOfStudy: "", meetupSpot: "Main Gate", phone: ""
    };
    const savedList = state.user ? (db.savedByStudent[state.user.id] || []) : [];
    return { ...item, seller, isSaved: savedList.includes(item.id) };
  }

  function renderMediaMarkup(imageUrl, altText) {
    if (imageUrl && imageUrl.startsWith("preset:")) {
      const svg = PRODUCT_SVGS[imageUrl] || PRODUCT_SVGS["preset:other"];
      return `<div class="item-svg-wrap">${svg}</div>`;
    }
    return `<img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(altText)}" loading="lazy" />`;
  }

  function heartSvg(filled) {
    return filled
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`;
  }

  function renderListingCard(item, { ownerMode = false } = {}) {
    const card = document.createElement("article");
    card.className = "listing-card";
    card.innerHTML = `
      <div class="card-media">
        ${renderMediaMarkup(item.imageUrl, item.title)}
        ${item.status === "sold" ? `<span class="sold-ribbon">SOLD</span>` : ""}
        <span class="cond-badge">${escapeHtml(item.condition)}</span>
        ${!ownerMode ? `<button type="button" class="save-heart-btn ${item.isSaved ? "saved" : ""}" data-save-id="${item.id}" aria-label="Save item">${heartSvg(item.isSaved)}</button>` : ""}
      </div>
      <div class="card-body">
        <div class="price-row">
          <span class="price-tag">${formatINR(item.price)}</span>
          ${item.negotiable ? `<span class="neg-tag">Negotiable</span>` : ""}
        </div>
        <h3 class="card-title">${escapeHtml(item.title)}</h3>
        <span class="card-cat-line">${escapeHtml(item.category)}</span>
        <div class="card-meta">
          <span class="room-chip">Room ${escapeHtml(item.seller.roomNo)}</span>
          <span>${timeAgo(item.createdAt)}</span>
        </div>
        ${ownerMode ? `
          <div class="card-owner-actions">
            <button type="button" class="btn btn-sm btn-ghost" data-toggle-status="${item.id}" data-next-status="${item.status === "active" ? "sold" : "active"}">
              ${item.status === "active" ? "Mark Sold" : "Relist Active"}
            </button>
            <button type="button" class="btn btn-sm btn-ghost" style="color:#c62828" data-delete-id="${item.id}">Delete</button>
          </div>
        ` : ""}
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.closest("[data-save-id]") || e.target.closest("[data-toggle-status]") || e.target.closest("[data-delete-id]")) return;
      openDetailModal(item.id);
    });

    const saveBtn = card.querySelector("[data-save-id]");
    if (saveBtn) {
      saveBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!state.user) {
          showToast("Sign in with Phone & OTP to save items.", "error");
          window.location.hash = "#login";
          return;
        }
        const db = loadDB();
        const arr = db.savedByStudent[state.user.id] || [];
        const idx = arr.indexOf(item.id);
        let isSaved;
        if (idx >= 0) { arr.splice(idx, 1); isSaved = false; }
        else { arr.push(item.id); isSaved = true; }
        db.savedByStudent[state.user.id] = arr;
        saveDB(db);
        saveBtn.classList.toggle("saved", isSaved);
        saveBtn.innerHTML = heartSvg(isSaved);
        showToast(isSaved ? "Saved to your list." : "Removed from saved.");
      });
    }

    const statusBtn = card.querySelector("[data-toggle-status]");
    if (statusBtn) {
      statusBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const db = loadDB();
        const target = db.listings.find((l) => l.id === item.id);
        if (target) {
          target.status = statusBtn.dataset.nextStatus;
          saveDB(db);
          showToast(target.status === "sold" ? "Marked as sold." : "Relisted as active.");
          loadMyListings();
        }
      });
    }

    const delBtn = card.querySelector("[data-delete-id]");
    if (delBtn) {
      delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (!confirm("Delete this listing?")) return;
        const db = loadDB();
        db.listings = db.listings.filter((l) => l.id !== item.id);
        saveDB(db);
        showToast("Listing deleted.");
        loadMyListings();
      });
    }
    return card;
  }

  function loadListings() {
    const db = loadDB();
    let items = db.listings.filter((l) => l.status === "active").map((l) => enrichListing(db, l));

    if (state.filters.category !== "All") items = items.filter((l) => l.category === state.filters.category);
    if (state.filters.block !== "All") {
      items = items.filter((l) => (l.seller.blockWing || "").toLowerCase().includes(state.filters.block.toLowerCase()));
    }
    if (state.filters.condition !== "All") items = items.filter((l) => l.condition === state.filters.condition);
    if (state.filters.maxPrice) items = items.filter((l) => l.price <= Number(state.filters.maxPrice));
    if (state.filters.q) {
      const q = state.filters.q.toLowerCase();
      items = items.filter((l) =>
        [l.title, l.description, l.category, l.seller.name, l.seller.roomNo].some((v) => String(v || "").toLowerCase().includes(q))
      );
    }

    if (state.filters.sort === "price_asc") items.sort((a, b) => a.price - b.price || b.createdAt - a.createdAt);
    else if (state.filters.sort === "price_desc") items.sort((a, b) => b.price - a.price || b.createdAt - a.createdAt);
    else if (state.filters.sort === "popular") items.sort((a, b) => b.views - a.views);
    else items.sort((a, b) => b.createdAt - a.createdAt);

    const hasFilters = state.filters.q || state.filters.category !== "All" || state.filters.block !== "All" || state.filters.condition !== "All" || state.filters.maxPrice;
    $("btn-clear-filters").classList.toggle("hidden", !hasFilters);

    $("result-count").textContent = `${items.length} ad${items.length === 1 ? "" : "s"}`;
    $("listings-heading").textContent = state.filters.category === "All" ? "Fresh recommendations" : state.filters.category;

    const grid = $("listings-grid");
    grid.innerHTML = "";
    if (!items.length) {
      grid.innerHTML = `<div class="empty-state">No ads match your current filters in Shivaji Hostel.</div>`;
      return;
    }
    items.forEach((item) => grid.appendChild(renderListingCard(item)));
  }

  function loadSavedListings() {
    if (!state.user) return;
    const db = loadDB();
    const savedIds = db.savedByStudent[state.user.id] || [];
    const items = db.listings.filter((l) => savedIds.includes(l.id)).map((l) => enrichListing(db, l));
    const grid = $("saved-grid");
    grid.innerHTML = "";
    if (!items.length) {
      grid.innerHTML = `<div class="empty-state">No saved ads yet.</div>`;
      return;
    }
    items.forEach((item) => grid.appendChild(renderListingCard(item)));
  }

  function loadMyListings() {
    if (!state.user) return;
    const db = loadDB();
    const items = db.listings.filter((l) => l.sellerId === state.user.id).sort((a, b) => b.createdAt - a.createdAt).map((l) => enrichListing(db, l));
    const grid = $("myads-grid");
    grid.innerHTML = "";
    if (!items.length) {
      grid.innerHTML = `<div class="empty-state">You haven't posted any ads yet.</div>`;
      return;
    }
    items.forEach((item) => grid.appendChild(renderListingCard(item, { ownerMode: true })));
  }

  function openDetailModal(listingId) {
    const db = loadDB();
    const raw = db.listings.find((l) => l.id === listingId);
    if (!raw) return;
    raw.views = (raw.views || 0) + 1;
    saveDB(db);
    const item = enrichListing(db, raw);
    const isMine = state.user && state.user.id === item.seller.id;

    $("detail-modal-body").innerHTML = `
      <div class="detail-layout">
        <div class="detail-media">${renderMediaMarkup(item.imageUrl, item.title)}</div>
        <div>
          <div class="detail-price">${formatINR(item.price)}</div>
          <h2 style="margin:2px 0 6px;font-size:19px">${escapeHtml(item.title)}</h2>
          <div class="detail-meta-tags">
            <span class="meta-tag">${escapeHtml(item.category)}</span>
            <span class="meta-tag">Condition: ${escapeHtml(item.condition)}</span>
            ${item.negotiable ? `<span class="meta-tag" style="background:#e6f4f3;color:#00827a;border-color:#bfe2df">Negotiable</span>` : ""}
            <span class="meta-tag">${item.views} views</span>
            <span class="meta-tag">${timeAgo(item.createdAt)}</span>
          </div>
          <p style="margin:0 0 12px;color:#334155;font-size:14px">${escapeHtml(item.description)}</p>
          <p style="margin:0;font-size:13px;font-weight:700;color:#00827a">Pickup: ${escapeHtml(item.locationNote || item.seller.meetupSpot)}</p>
          <div class="seller-card">
            <div class="seller-row">
              <div class="avatar-circle">${escapeHtml(item.seller.name.charAt(0).toUpperCase())}</div>
              <div>
                <strong style="display:block;font-size:14px">${escapeHtml(item.seller.name)}</strong>
                <small class="muted">Room ${escapeHtml(item.seller.roomNo)} · ${escapeHtml(item.seller.blockWing)} · ${escapeHtml(item.seller.branch)} (${escapeHtml(item.seller.yearOfStudy)})</small>
              </div>
            </div>
            <div class="seller-actions">
              ${isMine
                ? `<a href="#my-ads" class="btn btn-primary btn-sm" id="detail-manage-btn">Manage in My Ads</a>`
                : `<button type="button" class="btn btn-primary btn-sm" id="detail-chat-btn">Chat with Seller</button>
                   <button type="button" class="btn btn-ghost btn-sm" id="detail-copy-phone-btn">Call: +91 ${escapeHtml(item.seller.phone)}</button>`}
            </div>
          </div>
        </div>
      </div>
    `;
    $("modal-detail").classList.remove("hidden");

    const copyBtn = $("detail-copy-phone-btn");
    if (copyBtn) copyBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText(item.seller.phone);
      showToast(`Copied phone: +91 ${item.seller.phone}`, "success");
    });

    const manageBtn = $("detail-manage-btn");
    if (manageBtn) manageBtn.addEventListener("click", () => $("modal-detail").classList.add("hidden"));

    const chatBtn = $("detail-chat-btn");
    if (chatBtn) chatBtn.addEventListener("click", () => {
      if (!state.user) {
        $("modal-detail").classList.add("hidden");
        showToast("Login with Phone & OTP to chat with sellers.", "error");
        window.location.hash = "#login";
        return;
      }
      state.activeChat = {
        listingId: item.id,
        otherUserId: item.seller.id,
        otherUserName: item.seller.name,
        otherUserRoom: item.seller.roomNo,
        listingTitle: item.title,
      };
      $("modal-detail").classList.add("hidden");
      window.location.hash = "#messages";
      setTimeout(() => openChatThread(state.activeChat), 80);
    });
  }

  function openSellModal() {
    if (!state.user) {
      showToast("Please login or create an account to post an ad.", "error");
      window.location.hash = "#login";
      return;
    }
    $("sell-error").classList.add("hidden");
    $("sell-location").value = state.user.meetupSpot || `Room ${state.user.roomNo}`;
    $("modal-sell").classList.remove("hidden");
  }

  function compressImageToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 900;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const scale = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * scale);
            height = Math.round(height * scale);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          canvas.getContext("2d").drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.8));
        };
        img.onerror = () => reject(new Error("Could not read image."));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error("Failed to load file."));
      reader.readAsDataURL(file);
    });
  }

  function loadChatThreads() {
    if (!state.user) return;
    const db = loadDB();
    const myMsgs = db.messages.filter((m) => m.senderId === state.user.id || m.receiverId === state.user.id).sort((a, b) => b.createdAt - a.createdAt);
    const map = new Map();
    myMsgs.forEach((m) => {
      const otherId = m.senderId === state.user.id ? m.receiverId : m.senderId;
      const key = `${m.listingId}_${otherId}`;
      if (!map.has(key)) {
        const listing = db.listings.find((l) => l.id === m.listingId);
        const other = db.students.find((s) => s.id === otherId);
        map.set(key, {
          listingId: m.listingId,
          listingTitle: listing ? listing.title : "Hostel Item",
          otherUserId: otherId,
          otherUserName: other ? other.name : "Student",
          otherUserRoom: other ? other.roomNo : "—",
          lastMessage: m.body,
        });
      }
    });

    const threads = Array.from(map.values());
    if (state.activeChat && !threads.some((t) => t.listingId === state.activeChat.listingId && t.otherUserId === state.activeChat.otherUserId)) {
      threads.unshift({ ...state.activeChat, lastMessage: "Start conversation..." });
    }

    const list = $("chat-threads-list");
    list.innerHTML = "";
    if (!threads.length) {
      list.innerHTML = `<div class="empty-mini">No messages yet.</div>`;
      return;
    }
    threads.forEach((t) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isActive = state.activeChat && state.activeChat.listingId === t.listingId && state.activeChat.otherUserId === t.otherUserId;
      btn.className = `thread-item ${isActive ? "active" : ""}`;
      btn.innerHTML = `<strong>${escapeHtml(t.otherUserName)} (Room ${escapeHtml(t.otherUserRoom)})</strong><small>${escapeHtml(t.listingTitle)}</small><small>${escapeHtml(t.lastMessage)}</small>`;
      btn.addEventListener("click", () => openChatThread(t));
      list.appendChild(btn);
    });
    if (state.activeChat) openChatThread(state.activeChat);
  }

  function openChatThread(thread) {
    state.activeChat = thread;
    $("chat-thread-header").innerHTML = `<div>${escapeHtml(thread.otherUserName)} · Room ${escapeHtml(thread.otherUserRoom)}</div><small class="muted">${escapeHtml(thread.listingTitle)}</small>`;
    $("chat-compose-form").classList.remove("hidden");

    const db = loadDB();
    const msgs = db.messages.filter((m) =>
      m.listingId === thread.listingId &&
      ((m.senderId === state.user.id && m.receiverId === thread.otherUserId) || (m.senderId === thread.otherUserId && m.receiverId === state.user.id))
    ).sort((a, b) => a.createdAt - b.createdAt);

    const box = $("chat-messages-box");
    box.innerHTML = "";
    if (!msgs.length) {
      box.innerHTML = `<div class="empty-mini">Send a message to coordinate pickup inside Shivaji Hostel.</div>`;
    } else {
      msgs.forEach((m) => {
        const mine = m.senderId === state.user.id;
        const sender = db.students.find((s) => s.id === m.senderId);
        const div = document.createElement("div");
        div.className = `chat-bubble ${mine ? "mine" : ""}`;
        div.innerHTML = `<div>${escapeHtml(m.body)}</div><small>${mine ? "You" : escapeHtml(sender ? sender.name : "Student")} · ${timeAgo(m.createdAt)}</small>`;
        box.appendChild(div);
      });
      box.scrollTop = box.scrollHeight;
    }
  }

  function populateProfileForm() {
    if (!state.user) return;
    $("prof-phone").value = `+91 ${state.user.phone}`;
    $("prof-name").value = state.user.name || "";
    $("prof-room").value = state.user.roomNo || "";
    $("prof-block").value = state.user.blockWing || "";
    $("prof-roll").value = state.user.rollNo || "";
    $("prof-branch").value = state.user.branch || "";
    $("prof-year").value = state.user.yearOfStudy || "1st Year";
    $("prof-meetup").value = state.user.meetupSpot || "";
  }

  function bindEvents() {
    setupOtpBoxes("login-otp-boxes");
    setupOtpBoxes("reg-otp-boxes");

    $("global-search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.filters.q = $("global-search-input").value.trim();
      if (window.location.hash !== "#home") window.location.hash = "#home";
      else loadListings();
    });

    $("filter-block").addEventListener("change", (e) => {
      state.filters.block = e.target.value;
      loadListings();
    });

    $("category-pills").addEventListener("click", (e) => {
      const btn = e.target.closest(".cat-pill");
      if (!btn) return;
      document.querySelectorAll(".cat-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.filters.category = btn.dataset.category;
      loadListings();
    });

    $("filter-condition").addEventListener("change", (e) => { state.filters.condition = e.target.value; loadListings(); });
    $("filter-price").addEventListener("change", (e) => { state.filters.maxPrice = e.target.value; loadListings(); });
    $("filter-sort").addEventListener("change", (e) => { state.filters.sort = e.target.value; loadListings(); });

    $("btn-clear-filters").addEventListener("click", () => {
      state.filters = { q: "", category: "All", block: "All", condition: "All", maxPrice: "", sort: "newest" };
      $("global-search-input").value = "";
      $("filter-block").value = "All";
      $("filter-condition").value = "All";
      $("filter-price").value = "";
      $("filter-sort").value = "newest";
      document.querySelectorAll(".cat-pill").forEach((b) => b.classList.toggle("active", b.dataset.category === "All"));
      loadListings();
    });

    $("btn-open-sell").addEventListener("click", openSellModal);
    $("myads-post-btn").addEventListener("click", openSellModal);
    $("close-sell-modal").addEventListener("click", () => $("modal-sell").classList.add("hidden"));
    $("btn-cancel-sell").addEventListener("click", () => $("modal-sell").classList.add("hidden"));
    $("close-detail-modal").addEventListener("click", () => $("modal-detail").classList.add("hidden"));
    $("modal-detail").addEventListener("click", (e) => { if (e.target === $("modal-detail")) $("modal-detail").classList.add("hidden"); });
    $("modal-sell").addEventListener("click", (e) => { if (e.target === $("modal-sell")) $("modal-sell").classList.add("hidden"); });

    $("sell-upload-zone").addEventListener("click", (e) => {
      if (e.target.id === "btn-remove-image") return;
      $("sell-image-input").click();
    });
    $("sell-image-input").addEventListener("change", async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const dataUrl = await compressImageToDataUrl(file);
        state.sellImageData = dataUrl;
        $("sell-upload-preview").src = dataUrl;
        $("sell-upload-placeholder").classList.add("hidden");
        $("sell-upload-preview-wrap").classList.remove("hidden");
      } catch (err) { showToast(err.message, "error"); }
    });
    $("btn-remove-image").addEventListener("click", (e) => {
      e.stopPropagation();
      state.sellImageData = "";
      $("sell-image-input").value = "";
      $("sell-upload-preview-wrap").classList.add("hidden");
      $("sell-upload-placeholder").classList.remove("hidden");
    });

    $("sell-form").addEventListener("submit", (e) => {
      e.preventDefault();
      $("sell-error").classList.add("hidden");
      const title = $("sell-title").value.trim();
      const category = $("sell-category").value;
      const condition = $("sell-condition").value;
      const price = Number($("sell-price").value);
      const locationNote = $("sell-location").value.trim() || state.user.meetupSpot;
      const negotiable = $("sell-negotiable").checked;
      const description = $("sell-description").value.trim();
      if (title.length < 3 || description.length < 8 || !category || !condition || Number.isNaN(price) || price < 0) {
        $("sell-error").textContent = "Please fill in all required fields.";
        $("sell-error").classList.remove("hidden");
        return;
      }
      const db = loadDB();
      db.listings.push({
        id: db.nextListingId++,
        sellerId: state.user.id,
        title,
        description,
        category,
        price,
        negotiable,
        condition,
        imageUrl: state.sellImageData || CATEGORY_PRESET[category] || "preset:other",
        locationNote,
        status: "active",
        views: 0,
        createdAt: Math.floor(Date.now() / 1000),
      });
      saveDB(db);
      $("sell-form").reset();
      state.sellImageData = "";
      $("sell-upload-preview-wrap").classList.add("hidden");
      $("sell-upload-placeholder").classList.remove("hidden");
      $("modal-sell").classList.add("hidden");
      showToast("Ad posted on Shivaji Marketplace.", "success");
      loadListings();
      if (window.location.hash === "#my-ads") loadMyListings();
    });

    $("btn-profile-menu").addEventListener("click", () => $("profile-dropdown").classList.toggle("hidden"));
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".profile-dropdown-wrap")) $("profile-dropdown").classList.add("hidden");
    });
    $("btn-logout").addEventListener("click", () => {
      localStorage.removeItem(SESSION_KEY);
      state.user = null;
      updateNavUI();
      showToast("Logged out.");
      window.location.hash = "#home";
    });

    function sendLoginOtp(phone) {
      $("login-error").classList.add("hidden");
      const res = requestOtpLocal(phone);
      state.loginFlow.phone = res.phone;
      $("login-otp-phone-label").textContent = res.phone;
      $("login-phone-form").classList.add("hidden");
      $("login-otp-form").classList.remove("hidden");
      $("login-demo-otp-code").textContent = res.demoOtp;
      $("login-demo-otp-banner").classList.remove("hidden");
      showToast(`OTP for +91 ${res.phone}: ${res.demoOtp}`, "success");
      fillOtpBoxes("login-otp-boxes", "");
      $("login-otp-boxes").querySelector(".otp-box").focus();
      startResendCountdown("login-resend-timer", "btn-login-resend", state.loginFlow);
    }

    $("login-phone-form").addEventListener("submit", (e) => {
      e.preventDefault();
      try { sendLoginOtp($("login-phone-input").value.trim()); }
      catch (err) { $("login-error").textContent = err.message; $("login-error").classList.remove("hidden"); }
    });
    $("btn-login-change-phone").addEventListener("click", () => {
      $("login-otp-form").classList.add("hidden");
      $("login-phone-form").classList.remove("hidden");
      $("login-error").classList.add("hidden");
    });
    $("btn-login-autofill-otp").addEventListener("click", () => fillOtpBoxes("login-otp-boxes", $("login-demo-otp-code").textContent.trim()));
    $("btn-login-resend").addEventListener("click", () => { try { sendLoginOtp(state.loginFlow.phone); } catch (err) { showToast(err.message, "error"); } });

    $("login-otp-form").addEventListener("submit", (e) => {
      e.preventDefault();
      $("login-error").classList.add("hidden");
      try {
        const res = verifyOtpLocal(state.loginFlow.phone, getOtpValue("login-otp-boxes"));
        if (res.needsRegistration) {
          state.regFlow.phone = res.phone;
          state.regFlow.registrationToken = res.registrationToken;
          $("reg-verified-phone-text").textContent = res.phone;
          $("register-step-1").classList.add("hidden");
          $("register-step-2").classList.remove("hidden");
          showToast("Phone verified. Enter your hostel details to finish.", "success");
          window.location.hash = "#register";
          return;
        }
        state.user = res.student;
        updateNavUI();
        showToast(`Signed in as ${state.user.name}.`, "success");
        window.location.hash = "#home";
      } catch (err) { $("login-error").textContent = err.message; $("login-error").classList.remove("hidden"); }
    });

    function sendRegOtp(phone) {
      $("register-error").classList.add("hidden");
      const res = requestOtpLocal(phone);
      state.regFlow.phone = res.phone;
      if (res.accountExists) showToast(`Account already exists for ${res.existingName}. Verify OTP to sign in.`, "info");
      $("reg-otp-section").classList.remove("hidden");
      $("reg-demo-otp-code").textContent = res.demoOtp;
      $("reg-demo-otp-banner").classList.remove("hidden");
      showToast(`OTP for +91 ${res.phone}: ${res.demoOtp}`, "success");
      fillOtpBoxes("reg-otp-boxes", "");
      $("reg-otp-boxes").querySelector(".otp-box").focus();
      startResendCountdown("reg-resend-timer", "btn-reg-resend", state.regFlow);
    }

    $("btn-reg-send-otp").addEventListener("click", () => {
      try { sendRegOtp($("reg-phone-input").value.trim()); }
      catch (err) { $("register-error").textContent = err.message; $("register-error").classList.remove("hidden"); }
    });
    $("btn-reg-autofill-otp").addEventListener("click", () => fillOtpBoxes("reg-otp-boxes", $("reg-demo-otp-code").textContent.trim()));
    $("btn-reg-resend").addEventListener("click", () => { try { sendRegOtp(state.regFlow.phone); } catch (err) { showToast(err.message, "error"); } });

    $("btn-reg-verify-otp").addEventListener("click", () => {
      $("register-error").classList.add("hidden");
      try {
        const res = verifyOtpLocal(state.regFlow.phone, getOtpValue("reg-otp-boxes"));
        if (!res.needsRegistration) {
          state.user = res.student;
          updateNavUI();
          showToast(`Signed in as ${state.user.name}.`, "success");
          window.location.hash = "#home";
          return;
        }
        state.regFlow.registrationToken = res.registrationToken;
        $("reg-verified-phone-text").textContent = res.phone;
        $("register-step-1").classList.add("hidden");
        $("register-step-2").classList.remove("hidden");
        showToast("OTP verified.", "success");
      } catch (err) { $("register-error").textContent = err.message; $("register-error").classList.remove("hidden"); }
    });

    $("register-step-2").addEventListener("submit", (e) => {
      e.preventDefault();
      $("register-error").classList.add("hidden");
      try {
        state.user = registerStudentLocal({
          phone: state.regFlow.phone,
          registrationToken: state.regFlow.registrationToken,
          name: $("reg-name").value,
          roomNo: $("reg-room").value,
          blockWing: $("reg-block").value,
          rollNo: $("reg-roll").value,
          branch: $("reg-branch").value,
          yearOfStudy: $("reg-year").value,
          meetupSpot: $("reg-meetup").value,
        });
        updateNavUI();
        showToast(`Account created. Welcome, ${state.user.name}!`, "success");
        window.location.hash = "#home";
      } catch (err) { $("register-error").textContent = err.message; $("register-error").classList.remove("hidden"); }
    });

    $("chat-compose-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.activeChat) return;
      const input = $("chat-compose-input");
      const body = input.value.trim();
      if (!body) return;
      const db = loadDB();
      db.messages.push({
        id: db.nextMessageId++,
        listingId: state.activeChat.listingId,
        senderId: state.user.id,
        receiverId: state.activeChat.otherUserId,
        body,
        createdAt: Math.floor(Date.now() / 1000),
      });
      saveDB(db);
      input.value = "";
      openChatThread(state.activeChat);
    });

    $("profile-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const db = loadDB();
      const st = db.students.find((s) => s.id === state.user.id);
      if (!st) return;
      st.name = $("prof-name").value.trim();
      st.roomNo = $("prof-room").value.trim().toUpperCase();
      st.blockWing = $("prof-block").value.trim();
      st.rollNo = $("prof-roll").value.trim().toUpperCase();
      st.branch = $("prof-branch").value.trim();
      st.yearOfStudy = $("prof-year").value;
      st.meetupSpot = $("prof-meetup").value.trim();
      saveDB(db);
      state.user = st;
      updateNavUI();
      showToast("Profile updated.", "success");
    });

    window.addEventListener("hashchange", handleRoute);
  }

  function init() {
    bindEvents();
    const savedId = Number(localStorage.getItem(SESSION_KEY) || "0");
    if (savedId) {
      const db = loadDB();
      state.user = db.students.find((s) => s.id === savedId) || null;
    }
    updateNavUI();
    handleRoute();
  }

  init();
})();
