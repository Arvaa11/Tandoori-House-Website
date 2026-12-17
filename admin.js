/* Backend URL. Locally it uses localhost:4000. On the live site it is empty until you
   deploy a backend; then add  <script>window.API_BASE_URL="https://your-backend.example.com"</script>
   before admin.js in your HTML pages. With no backend, the Admin Sign In button is hidden. */
const IS_LOCAL = ["localhost", "127.0.0.1"].includes(location.hostname);
const API_BASE = IS_LOCAL ? "http://localhost:4000" : (window.API_BASE_URL || "");
const BACKEND_ENABLED = IS_LOCAL || Boolean(window.API_BASE_URL);
/* On the menu page, menu.js + menu-admin.js manage dishes, categories and search. */
const MENU_MANAGED = Boolean(window.TH_MENU_MANAGED);
if (!BACKEND_ENABLED) {
  const st = document.createElement("style");
  st.textContent = ".admin-login-trigger{display:none !important}";
  document.head.appendChild(st);
}

const PHONE_ICON_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>`;

const DEFAULT_FAQS = [
  {
    id: "faq-1",
    q: "Do I need to reserve a table?",
    a: "Walk-ins are always welcome, but we recommend reserving for weekends, family gatherings and groups of six or more. Use the Reserve a table button below or call us on 0300 123 4567."
  },
  {
    id: "faq-2",
    q: "Can I order takeaway or delivery?",
    a: "Yes. We offer dine in, takeaway and delivery. Build your order on the Menu page, and larger orders unlock free delivery."
  },
  {
    id: "faq-3",
    q: "How spicy is your food?",
    a: "Every dish on the menu shows its spice level: mild, medium or hot. Tell us how you like it and our chefs will happily adjust."
  },
  {
    id: "faq-4",
    q: "Do you have vegetarian options?",
    a: "Of course. Try our paneer tikka, palak paneer, daal makhni, chana masala and a basket of fresh naan."
  },
  {
    id: "faq-5",
    q: "Can you host birthdays or large groups?",
    a: "Absolutely. Send us your date and number of guests and we will help you plan the table and the menu."
  },
  {
    id: "faq-6",
    q: "What are your opening hours?",
    a: "We are open every day from 12 pm to 12 am."
  }
];

const DEFAULT_DATA = {
  texts: {
    "site.title": "Tandoori House – Fired in clay, hard to resist",
    "menuPage.title": "Menu – Tandoori House",
    "aboutPage.title": "About – Tandoori House",
    "contactPage.title": "Contact – Tandoori House",
    "reservationPage.title": "Reservation – Tandoori House",
    "brand.name": "Tandoori House",
    "brand.tagline": "CLAY OVEN GRILL",
    "hero.tag": "Traditional Tandoori · Fired Fresh Daily",
    "hero.title": "Charred, smoky, dripping with flavour. Hungry yet?",
    "hero.lead": "A family-friendly tandoori restaurant serving juicy kebabs, smoky tikka and fresh naan from a traditional clay oven.",
    "hero.cta1": "View menu",
    "hero.cta2": "Order now",
    "hero.openLabel": "Open daily",
    "hero.openTime": "12 pm – 12 am",
    "hero.callLabel": "Call",
    "hero.service": "Dine in · Takeaway · Delivery",
    "side.hoursLabel": "Open daily",
    "side.hours": "12 pm – 12 am",
    "side.callLabel": "Call to book:",
    "menu.tag": "Our Menu",
    "menu.title": "Taste the fire. Crave every bite.",
    "menu.lead": "From sizzling tikka and smoky seekh kebabs to blistered naan and slow-cooked karahi, every dish is fired fresh in our clay oven with hand-ground spices. Pick your favourites and build your feast.",
    "menu.cta": "Explore the menu",
    "menu.statTotalValue": "50",
    "menu.statTotalLabel": "Total dishes",
    "menu.statSpecialValue": "5",
    "menu.statSpecialLabel": "Chef’s specials",
    "menu.statOvenTitle": "Clay oven",
    "menu.statOvenDesc": "Hand-ground spices · Fired fresh daily",
    "menu.catKicker": "TASTE OF TANDOORI",
    "menu.catHeading": "Choose your category",
    "menu.allDishesTitle": "All dishes",
    "menu.allDishesDesc": "",
    "specials.kicker": "CHEF'S SELECTION",
    "specials.title": "Discover Our Specialties",
    "specials.more": "More specialties",
    "menugrid.kicker": "TASTE OF TANDOORI",
    "menugrid.title": "From our menu",
    "menugrid.cta": "Explore Full Menu",
    "about.heroTag": "About Tandoori House",
    "about.heroTitle": "Where every meal feels like coming home",
    "about.heroLead": "Born in a family kitchen and fired in clay, we cook with live flame, slow flavour and a seat at the table for everyone who walks in. Come hungry, leave family.",
    "about.heroCta1": "Read our story",
    "about.heroCta2": "View menu",
    "about.kicker": "OUR STORY",
    "about.title": "Fired in clay, handed down with love",
    "about.p1": "Our story began in a small family kitchen, where the clay oven was the heart of every gathering. Recipes were passed down by hand, and every spice blend was ground fresh and tasted until it felt right.",
    "about.p2": "What started as meals shared with neighbours grew into Tandoori House: a place where the fire is still lit every day, the naan is still slapped onto the tandoor wall by hand, and every guest is treated like family.",
    "about.p3": "Today we cook the same way our elders did, with patience, live fire and honest ingredients, so every bite tastes like home.",
    "about.sign": "The Tandoori House family",
    "about.cta": "Reserve a table",
    "about.caption": "Our head chef",
    "about.envKicker": "THE ATMOSPHERE",
    "about.envTitle": "Where fire meets fellowship",
    "about.envDesc": "Warm light, the glow of the tandoor and the sound of sizzling skewers. Our dining room is made for long dinners, family celebrations and nights out with friends.",
    "about.chip1": "Family friendly",
    "about.chip2": "Warm & welcoming",
    "about.env1Small": "THE HEART",
    "about.env1Cap": "The clay oven",
    "about.env2Small": "TOGETHER",
    "about.env2Cap": "Family tables",
    "about.env3Small": "AFTER DARK",
    "about.env3Cap": "Warm evenings",
    "about.env4Small": "CELEBRATE",
    "about.env4Cap": "Where friends gather",
    "about.promiseKicker": "OUR PROMISE",
    "about.promiseTitle": "What we will never compromise",
    "about.promiseDesc": "Some things are not up for negotiation, no matter how busy the night gets.",
    "about.val1Title": "Real live fire",
    "about.val1Desc": "Every grill dish is cooked in a traditional clay oven. No shortcuts, no reheating.",
    "about.val2Title": "Fresh every day",
    "about.val2Desc": "Ingredients are bought and prepared daily, never frozen, so you taste the difference.",
    "about.val3Title": "Hand-ground spices",
    "about.val3Desc": "Our spice blends are ground in small batches, so every dish is fragrant and balanced.",
    "about.val4Title": "A spotless kitchen",
    "about.val4Desc": "Clean surfaces, careful hands and strict hygiene at every step of the cooking.",
    "about.pledge": "If it isn't fresh, it isn't on your plate.",
    "about.revKicker": "WHAT GUESTS SAY",
    "about.revTitle": "Words from our table",
    "about.revDesc": "Real flavour, real families and a lot of happy plates.",
    "about.rev1Quote": "Hands down the juiciest chicken tikka I have ever had. The smoky flavour is unreal.",
    "about.rev1Name": "Usman T.",
    "about.rev1Role": "Chicken tikka lover",
    "about.rev2Quote": "We celebrated my mother's birthday here and the staff made her feel like family.",
    "about.rev2Name": "Maryam S.",
    "about.rev2Role": "Birthday dinner",
    "about.hubBadge": "★★★★★ Guest favourites",
    "about.rev3Quote": "That garlic naan! Crisp edges, soft inside. We ordered a second basket without thinking.",
    "about.rev3Name": "Daniyal A.",
    "about.rev3Role": "Naan fan",
    "about.rev4Quote": "Great for office lunches. Fast delivery, still piping hot and perfectly spiced.",
    "about.rev4Name": "Hira N.",
    "about.rev4Role": "Delivery regular",
    "about.reviewFormCaption": "Tell us how we did",
    "about.writeKicker": "YOUR VOICE MATTERS",
    "about.writeTitle": "Leave a review",
    "about.writeSub": "Enjoyed your meal? A few kind words help other guests find us and help our team grow.",
    "about.writeRatingLegend": "Your rating",
    "about.writeRateText": "Tap a star to rate",
    "about.writeNameLabel": "Your name",
    "about.writeReviewLabel": "Your review",
    "about.writeSubmit": "Send review",
    "about.faqKicker": "GOOD TO KNOW",
    "about.faqTitle": "Questions guests often ask",
    "about.faqDesc": "Can't find your answer? We're happy to help, just send us a message.",
    "about.faqCta": "Ask us anything",
    "about.resKicker": "BOOK A SEAT BY THE FIRE",
    "about.resTitle": "Reserve your table",
    "about.resDesc": "Birthdays, family dinners or a quiet night out. Tell us when you are coming and we will keep a warm seat ready.",
    "about.resCta": "Reserve a table",
    "contact.address": "Gulberg, Lahore, Punjab",
    "contact.phone": "0300 123 4567",
    "contact.email": "hello@tandoorihouse.com",
    "contact.hours": "Every day, 12 pm – 12 am",
    "contact.kicker": "CONTACT US",
    "contact.title": "Let's talk food",
    "contact.lead": "Have a question, want to book a table or plan a family gathering? Send us a message and we'll get back to you soon.",
    "footer.about": "Juicy kebabs, smoky tikka and fresh naan from our traditional clay oven, served with a warm welcome.",
    "footer.days": "Every day",
    "footer.copy": "© 2026 Tandoori House. All rights reserved.",
    "footer.tag": "Fired in clay, made with love."
  },
  images: {
    "hero.bg": "",
    "menu.heroBg": "",
    "specials.plate": "",
    "about.photo": "",
    "about.heroBg": "",
    "about.env1": "",
    "about.env2": "",
    "about.env3": "",
    "about.env4": "",
    "about.reviewsCenter": "",
    "about.reviewFormPhoto": "",
    "about.reserveBg": "",
    "contact.heroBg": "",
    "contact.photo": "",
    "reservation.heroBg": "",
    "reservation.sidePhoto": ""
  },
  categories: [],
  faqs: structuredClone(DEFAULT_FAQS),
  dishes: []
};

let state = structuredClone(DEFAULT_DATA);
let isAdmin = false;
let saveTimer = null;
let activeMenuCategory = "All";
let activeMenuSearch = "";

const loginBtn = document.getElementById("admin-login-btn");
const loginDialog = document.getElementById("admin-login-dialog");
const loginForm = document.getElementById("admin-login-form");
const cancelLogin = document.getElementById("cancel-login");
const loginError = document.getElementById("login-error");
const dashboard = document.getElementById("admin-dashboard");

let floatingBanner = null;
let bannerTextEl = null;
let hiddenFileInput = null;
let activeImageTarget = null;
let quickAddDishDialog = null;
let addCategoryDialog = null;
let addFaqDialog = null;

/* Exact names of the files in the "images" folder. Used to fix wrong capital letters.
   If you add new pictures, add their exact names here too (only needed if the dish
   data uses different capitals than the real file name). */
const IMAGE_FILES = ["Achari Chicken Tikka.jpg", "Beef Seekh Kebab.jpg", "Butter Chicken.jpg", "Butter Naan.jpg", "Chana Masala.jpg", "Chapli Kebab.jpg", "Cheese Naan.jpg", "Chicken Biryani.jpg", "Chicken Handi.jpg", "Chicken Karahi.jpg", "Chicken Korma.jpg", "Chicken Pulao.jpg", "Chicken Tikka.jpg", "Chicken Tikka1.png", "Daal Makhni.jpg", "Dahi Kebab.jpg", "Gola Kebab.jpg", "Green Salad.jpg", "Gulab Jamun.jpg", "Haleem.jpg", "Hariyali Tikka.jpg", "Kalonji Naan.jpg", "Keema Naan.jpg", "Kheer.jpg", "Kulfi.jpg", "Lachha Paratha.jpg", "Mint Chutney.jpg", "Mint Margarita.jpg", "Mutton Biryani.jpg", "Mutton Boti.jpg", "Mutton Karahi.jpg", "Mutton Rogan Josh.jpg", "Nihari.jpg", "Palak Paneer.jpg", "Paneer Tikka.jpg", "Peshawari Naan.jpg", "Plain Naan.jpg", "Raita.jpg", "Roghni Naan.jpg", "Sweet Lassi.jpg", "Tandoori Prawns.jpg", "Tandoori Roti.jpg", "bihari kebab.jpg", "chicken afgani.jpg", "clay-oven.jpg", "cont.jpg", "contact-hero.jpeg", "contact.jpeg", "cook-fire.jpg", "cook-marinate.jpg", "cook-skewer.jpg", "e739e3705b842e5e14a9548b21d998b7.jpg", "family-hall.jpg", "fish takka1.jpg", "fish tikka.jpg", "food-hero.jpg", "food-hero1.jpg", "food-hero2.jpg", "food-hero3.jpg", "food-hero4.jpg", "food-hero5.jpg", "food-hero6.jpg", "food.jpg", "friends_gathering.jpeg", "garlic naan.jpg", "garlic naan1.jpg", "head chef.jpg", "lamb chops.jpg", "lamb chops1.jpg", "mallai boti.jpg", "menu-hero.jpg", "menu-hero1.jpg", "menu.jpg", "oven.jpg", "reservation-hero.jpeg", "reservation-side.jpeg", "review-form.jpeg", "reviews-center.jpeg", "reviews-hero.jpeg", "rishmi kebab.jpg", "seekh kebab.jpg", "tandoori chicken.jpg"];
const IMAGE_LOOKUP = Object.fromEntries(IMAGE_FILES.map((f) => [f.toLowerCase(), f]));

function resolveMediaUrl(url) {
  const clean = String(url || "").trim();
  if (!clean) return "";
  if (clean.startsWith("http://") || clean.startsWith("https://") || clean.startsWith("data:")) {
    return clean;
  }
  // Only files uploaded through the admin panel live on the backend server.
  // Website pictures (images/...) are served by the website itself.
  if (clean.startsWith("/uploads/") || clean.startsWith("uploads/")) {
    return `${API_BASE}${clean.startsWith("/") ? "" : "/"}${clean}`;
  }
  const rel = clean.replace(/^\/+/, "");
  if (rel.toLowerCase().startsWith("images/")) {
    // Fix capital-letter mismatches (Vercel is case-sensitive, Windows is not)
    const actual = IMAGE_LOOKUP[rel.slice(7).toLowerCase()];
    if (actual) return `/images/${actual}`;
  }
  return `/${rel}`;
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function showBannerMsg(msg, isError = false) {
  if (!floatingBanner || !bannerTextEl) return;
  bannerTextEl.textContent = msg;
  floatingBanner.style.borderColor = isError ? "#fca5a5" : "rgba(255,255,255,0.28)";
}

function positionAdminSignInButton() {
  // The Admin Sign In button now lives in the side menu (see each page's <aside class="side">),
  // so it is no longer moved into the header.
  return;
  const btn = document.getElementById("admin-login-btn");
  const hdrRight = document.querySelector("header .hdr-r");
  if (!btn || !hdrRight) return;

  btn.style.position = "static";
  btn.style.top = "auto";
  btn.style.left = "auto";
  btn.style.right = "auto";
  btn.style.margin = "0";
  btn.style.padding = "7px 14px";
  btn.style.borderRadius = "999px";
  btn.style.border = "1px solid rgba(217, 178, 76, 0.7)";
  btn.style.background = "transparent";
  btn.style.color = "#f6dc96";
  btn.style.fontSize = "12px";
  btn.style.fontWeight = "600";
  btn.style.whiteSpace = "nowrap";

  const phoneLink = hdrRight.querySelector("a.ic[href^='tel:']");
  if (phoneLink && phoneLink.nextElementSibling !== btn) {
    phoneLink.insertAdjacentElement("afterend", btn);
  }
}

function ensureHeaderIconsIntact() {
  document.querySelectorAll("header .hdr-r a.ic[href^='tel:']").forEach((link) => {
    if (!link.querySelector("svg")) {
      link.innerHTML = PHONE_ICON_SVG;
    }
    link.contentEditable = "false";
    link.style.outline = "";
    link.style.cursor = "";
  });
}

function normalizeFaqs(list) {
  return (Array.isArray(list) ? list : [])
    .map((item, idx) => ({
      id: `faq-${idx + 1}`,
      q: String(item && item.q ? item.q : "").trim(),
      a: String(item && item.a ? item.a : "").trim()
    }))
    .filter((item) => item.q && item.a);
}

function extractExistingDomDishes() {
  if (MENU_MANAGED) return [];
  const staticGrid = document.getElementById("mg");
  if (!staticGrid) return [];

  return Array.from(staticGrid.querySelectorAll(".mi, article"))
    .map((card, index) => {
      const nameEl = card.querySelector("h3, h4, .mi-title");
      const priceEl = card.querySelector(".pr, .price");
      const descEl = card.querySelector("p");
      const imgEl = card.querySelector("img");
      const activeFlames = card.querySelectorAll(".mi-spice i.on").length;
      const name = nameEl ? nameEl.textContent.trim() : "";
      if (!name) return null;

      return {
        id: `existing-dish-${index + 1}`,
        name,
        category: card.getAttribute("data-cat") || card.dataset.category || "Tandoori",
        price: priceEl ? priceEl.textContent.trim() : "Rs 1,200",
        spice: activeFlames > 0 ? activeFlames : 2,
        image: imgEl ? imgEl.getAttribute("src") || "" : "",
        description: descEl ? descEl.textContent.trim() : "Chargrilled fresh in our clay oven.",
        special: card.classList.contains("special")
      };
    })
    .filter(Boolean);
}

function ensureDishIds(dishes) {
  const seen = new Set();
  return (Array.isArray(dishes) ? dishes : []).map((dish, idx) => {
    let id = String(dish && dish.id ? dish.id : "").trim();
    if (!id || seen.has(id)) {
      const slug = String(dish && dish.name ? dish.name : "dish")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      id = `${slug || "dish"}-${idx + 1}`;
    }
    seen.add(id);
    return { ...dish, id };
  });
}

function syncDishCountsToStats() {
  if (MENU_MANAGED) return;
  const totalCount = String(state.dishes.length);
  const specialCount = String(state.dishes.filter((d) => d.special).length);
  state.texts["menu.statTotalValue"] = totalCount;
  state.texts["menu.statSpecialValue"] = specialCount;
  const statTotalEl = document.getElementById("statTotal");
  const statSpecialEl = document.getElementById("statSpecial");
  if (statTotalEl && document.activeElement !== statTotalEl) {
    statTotalEl.textContent = totalCount;
  }
  if (statSpecialEl && document.activeElement !== statSpecialEl) {
    statSpecialEl.textContent = specialCount;
  }
}

// ===== Backend API calls =====
async function checkSession() {
  try {
    const res = await fetch(`${API_BASE}/api/admin/session`, { credentials: "include" });
    if (!res.ok) {
      isAdmin = false;
      return;
    }
    const data = await res.json();
    isAdmin = Boolean(data.authenticated && data.role === "admin");
  } catch (_) {
    isAdmin = false;
  }
}

async function verifyAdminLogin(email, password) {
  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Invalid admin credentials");
  return data;
}

async function logoutAdminRequest() {
  await fetch(`${API_BASE}/api/admin/logout`, {
    method: "POST",
    credentials: "include"
  }).catch(() => {});
}

async function fetchPublicData() {
  try {
    const res = await fetch(`${API_BASE}/api/site-data`, { credentials: "include" });
    if (!res.ok) return;
    const saved = await res.json();

    const pageTextDefaults = {};
    document.querySelectorAll("[data-key]").forEach((el) => {
      if (el.tagName === "TITLE" || el.closest("header .hdr-r a.ic")) return;
      const k = el.getAttribute("data-key");
      if (k && !(k in DEFAULT_DATA.texts)) {
        pageTextDefaults[k] = el.textContent.trim();
      }
    });

    const savedDishes = Array.isArray(saved.dishes) ? saved.dishes : [];
    const domDishes = savedDishes.length === 0 ? extractExistingDomDishes() : [];
    const normalizedDishes = ensureDishIds(savedDishes.length > 0 ? savedDishes : domDishes);

    const normalizedFaqs = normalizeFaqs(
      Array.isArray(saved.faqs) && saved.faqs.length > 0 ? saved.faqs : DEFAULT_FAQS
    );

    state = {
      texts: { ...DEFAULT_DATA.texts, ...pageTextDefaults, ...(saved.texts || {}) },
      images: { ...DEFAULT_DATA.images, ...(saved.images || {}) },
      categories: Array.isArray(saved.categories) ? saved.categories : [],
      faqs: normalizedFaqs,
      dishes: normalizedDishes
    };

    if (isAdmin && savedDishes.length === 0 && normalizedDishes.length > 0) {
      await persistSiteData().catch(() => {});
    }
  } catch (_) {
    const domDishes = extractExistingDomDishes();
    if (domDishes.length > 0 && state.dishes.length === 0) {
      state.dishes = ensureDishIds(domDishes);
    }
    state.faqs = normalizeFaqs(state.faqs.length > 0 ? state.faqs : DEFAULT_FAQS);
  }
}

async function persistSiteData() {
  if (!isAdmin) return;
  state.faqs = normalizeFaqs(state.faqs);
  const res = await fetch(`${API_BASE}/api/site-data`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({
      texts: state.texts,
      images: state.images,
      categories: state.categories,
      faqs: state.faqs,
      dishes: state.dishes
    })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to save site changes");
  state = {
    texts: { ...state.texts, ...(data.texts || {}) },
    images: { ...state.images, ...(data.images || {}) },
    categories: Array.isArray(data.categories) ? data.categories : state.categories,
    faqs: Array.isArray(data.faqs) && data.faqs.length > 0 ? normalizeFaqs(data.faqs) : state.faqs,
    dishes: Array.isArray(data.dishes) ? ensureDishIds(data.dishes) : state.dishes
  };
}

function scheduleTextSave(statusMsg = "Admin portal is open — saved changes.") {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      await persistSiteData();
      showBannerMsg(statusMsg);
    } catch (err) {
      showBannerMsg(err.message || "Failed to save", true);
    }
  }, 250);
}

async function uploadImageFile(file) {
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`${API_BASE}/api/upload`, {
    method: "POST",
    credentials: "include",
    body: formData
  });
  const data = await res.json();
  if (!res.ok || !data.url) throw new Error(data.error || "Image upload failed");
  return data.url;
}

async function createDishOnServer(dishPayload) {
  const res = await fetch(`${API_BASE}/api/dishes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(dishPayload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to add dish");
  if (data.data && Array.isArray(data.data.dishes)) {
    state.dishes = ensureDishIds(data.data.dishes);
  } else if (data.dish) {
    state.dishes = ensureDishIds([...state.dishes, data.dish]);
  }
}

async function updateDishOnServer(dishId, patchPayload) {
  if (!dishId) throw new Error("Missing dish ID — reload or re-save dishes first");
  const res = await fetch(`${API_BASE}/api/dishes/${encodeURIComponent(dishId)}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(patchPayload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Update failed (${res.status})`);
  if (Array.isArray(data.dishes)) {
    state.dishes = ensureDishIds(data.dishes);
  } else {
    state.dishes = state.dishes.map((d) => (d.id === dishId ? { ...d, ...patchPayload } : d));
  }
}

async function deleteDishOnServer(dishId) {
  const res = await fetch(`${API_BASE}/api/dishes/${encodeURIComponent(dishId)}`, {
    method: "DELETE",
    credentials: "include"
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to delete dish");
  if (Array.isArray(data.dishes)) {
    state.dishes = ensureDishIds(data.dishes);
  } else {
    state.dishes = state.dishes.filter((d) => d.id !== dishId);
  }
}

// ===== Apply state to DOM =====
function applyTextsToPage() {
  document.querySelectorAll("[data-key]").forEach((el) => {
    if (el.closest("header .hdr-r a.ic")) return;
    const key = el.getAttribute("data-key");
    if (!key || state.texts[key] === undefined) return;
    if (el.tagName === "TITLE") {
      document.title = state.texts[key];
      return;
    }
    if (document.activeElement !== el) {
      el.textContent = state.texts[key];
      if (el.tagName === "A" && key.toLowerCase().includes("phone")) {
        const digits = String(state.texts[key]).replace(/[^\d+]/g, "");
        if (digits) el.setAttribute("href", `tel:${digits}`);
      }
    }
  });
  ensureHeaderIconsIntact();
}

function applyImagesToPage() {
  document.querySelectorAll("[data-img-key]").forEach((el) => {
    const key = el.getAttribute("data-img-key");
    const rawUrl = key ? state.images[key] : "";
    if (!rawUrl) return;

    const fullUrl = resolveMediaUrl(rawUrl);
    if (el.tagName === "IMG") {
      const previousSrc = el.getAttribute("src") || "";
      el.onerror = () => {
        if (previousSrc) el.setAttribute("src", previousSrc);
        el.onerror = null;
      };
      el.src = fullUrl;
    } else {
      el.style.backgroundImage = `url("${fullUrl}")`;
    }
  });
}

// ===== Menu Category & Search Filtering =====
function getSearchControls() {
  const input =
    document.getElementById("q") ||
    document.getElementById("menuSearch") ||
    document.getElementById("searchInput") ||
    document.getElementById("search") ||
    document.querySelector(
      "#categories input[type='search'], #menu input[type='search'], #menu input[type='text']"
    );

  const clearBtn = document.getElementById("qClear");

  const button =
    document.getElementById("searchBtn") ||
    document.getElementById("menuSearchBtn") ||
    document.querySelector(
      "#categories button[type='submit'], #menu button[type='submit'], [data-search-btn]"
    );

  return { input, clearBtn, button };
}

function applyMenuFilters() {
  if (MENU_MANAGED) return;
  const grid = document.getElementById("mg");
  if (!grid) return;

  const { clearBtn } = getSearchControls();
  const searchTerm = String(activeMenuSearch || "").trim().toLowerCase();
  const catTerm = String(activeMenuCategory || "All").trim().toLowerCase();

  if (clearBtn) {
    clearBtn.hidden = !searchTerm;
  }

  let visibleCount = 0;

  grid.querySelectorAll(".mi, article").forEach((card) => {
    if (isAdmin) {
      card.style.display = "";
      visibleCount += 1;
      return;
    }

    const cardCat = String(
      card.getAttribute("data-cat") || card.dataset.category || card.dataset.cat || ""
    )
      .trim()
      .toLowerCase();
    const nameText = String(
      card.querySelector('[data-dish-field="name"]')?.textContent ||
        card.querySelector("h3, h4, .mi-title")?.textContent ||
        ""
    ).toLowerCase();
    const descText = String(
      card.querySelector('[data-dish-field="description"]')?.textContent ||
        card.querySelector("p")?.textContent ||
        ""
    ).toLowerCase();

    const matchesCategory = catTerm === "all" || cardCat === catTerm;
    const matchesSearch =
      !searchTerm ||
      nameText.includes(searchTerm) ||
      cardCat.includes(searchTerm) ||
      descText.includes(searchTerm);

    const show = matchesCategory && matchesSearch;
    card.style.display = show ? "" : "none";
    if (show) visibleCount += 1;
  });

  const catsWrap = document.getElementById("cats");
  if (catsWrap) {
    catsWrap.querySelectorAll("button.cat, [data-cat]").forEach((btn) => {
      const btnCat = String(btn.dataset.cat || btn.getAttribute("data-cat") || "All").toLowerCase();
      btn.classList.toggle("active", btnCat === catTerm);
    });
  }

  const catTitleEl = document.getElementById("catTitle");
  if (catTitleEl && !isAdmin && document.activeElement !== catTitleEl) {
    catTitleEl.textContent =
      catTerm === "all" ? state.texts["menu.allDishesTitle"] || "All dishes" : activeMenuCategory;
  }

  const resCountEl = document.getElementById("resCount");
  if (resCountEl && !isAdmin) {
    resCountEl.textContent =
      visibleCount === 1 ? "Showing 1 dish" : `Showing ${visibleCount} dishes`;
  }

  const noneEl = document.getElementById("none");
  if (noneEl) {
    noneEl.hidden = isAdmin || visibleCount > 0;
  }
}

function bindMenuFilters() {
  if (MENU_MANAGED) return;
  const catsWrap = document.getElementById("cats");
  if (catsWrap && catsWrap.dataset.filterBound !== "1") {
    catsWrap.dataset.filterBound = "1";
    catsWrap.addEventListener("click", (e) => {
      if (isAdmin) return;
      const btn = e.target.closest("button.cat, button[data-cat], [data-cat]");
      if (!btn || !catsWrap.contains(btn)) return;
      activeMenuCategory = btn.dataset.cat || btn.getAttribute("data-cat") || "All";
      applyMenuFilters();
    });
  }

  const { input, clearBtn, button } = getSearchControls();

  const runSearch = (e) => {
    if (e && e.type === "submit") e.preventDefault();
    if (isAdmin) return;
    activeMenuSearch = input ? input.value || "" : "";
    applyMenuFilters();
  };

  if (input && input.dataset.searchBound !== "1") {
    input.dataset.searchBound = "1";
    activeMenuSearch = input.value || "";
    input.addEventListener("input", runSearch);
    input.addEventListener("search", runSearch);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") runSearch(e);
    });

    const parentForm = input.closest("form");
    if (parentForm && parentForm.dataset.searchFormBound !== "1") {
      parentForm.dataset.searchFormBound = "1";
      parentForm.addEventListener("submit", runSearch);
    }
  }

  if (clearBtn && clearBtn.dataset.clearBound !== "1") {
    clearBtn.dataset.clearBound = "1";
    clearBtn.addEventListener("click", () => {
      if (input) {
        input.value = "";
        input.focus();
      }
      activeMenuSearch = "";
      applyMenuFilters();
    });
  }

  if (button && button.dataset.searchBtnBound !== "1") {
    button.dataset.searchBtnBound = "1";
    button.addEventListener("click", runSearch);
  }
}

function renderFaqs() {
  const faqList = document.querySelector("#faq .faq-list");
  if (!faqList) return;

  state.faqs = normalizeFaqs(state.faqs.length > 0 ? state.faqs : DEFAULT_FAQS);

  const oldWrapBar = document.querySelector("#faq .faq-wrap > #admin-faq-add-bar");
  if (oldWrapBar) oldWrapBar.remove();

  const faqSide = document.querySelector("#faq .faq-side");
  let addFaqBar = document.getElementById("admin-faq-add-bar");
  if (!addFaqBar && faqSide) {
    addFaqBar = document.createElement("div");
    addFaqBar.id = "admin-faq-add-bar";
    addFaqBar.style.cssText = "display: none; margin-top: 14px;";
    addFaqBar.innerHTML = `
      <button
        type="button"
        id="admin-add-faq-btn"
        style="padding: 9px 18px; border-radius: 999px; border: 1px solid rgba(217, 178, 76, 0.9); background: #d9b24c; color: #1f1417; font-weight: 700; font-size: 13px; cursor: pointer;"
      >
        + Add FAQ
      </button>
    `;
    faqSide.appendChild(addFaqBar);

    addFaqBar.querySelector("#admin-add-faq-btn").addEventListener("click", () => {
      if (!isAdmin) return;
      const dlg = ensureAddFaqDialog();
      const errEl = dlg.querySelector("#add-faq-error");
      if (errEl) errEl.textContent = "";
      dlg.showModal();
    });
  }
  if (addFaqBar) {
    addFaqBar.style.display = isAdmin ? "block" : "none";
  }

  faqList.innerHTML = state.faqs
    .map((item, idx) => `
      <details class="q" data-faq-id="${escapeAttr(item.id)}" ${idx === 0 ? "open" : ""}>
        <summary data-faq-field="q">${escapeHtml(item.q)}</summary>
        <p class="a" data-faq-field="a">${escapeHtml(item.a)}</p>
        <button
          type="button"
          class="admin-faq-delete-btn"
          data-delete-faq-id="${escapeAttr(item.id)}"
          aria-label="Delete question"
          style="display: ${isAdmin ? "inline-block" : "none"}; margin-top: 8px; padding: 4px 12px; border-radius: 999px; border: none; background: #a11a1a; color: #fff; font-size: 12px; font-weight: 600; cursor: pointer;"
        >
          Delete Question
        </button>
      </details>
    `)
    .join("");
}

function ensureAddFaqDialog() {
  if (addFaqDialog) return addFaqDialog;

  addFaqDialog = document.createElement("dialog");
  addFaqDialog.id = "admin-add-faq-dialog";
  addFaqDialog.style.cssText = [
    "width: min(420px, 92vw)",
    "border: 1px solid rgba(217, 178, 76, 0.45)",
    "border-radius: 16px",
    "padding: 20px",
    "background: #2c0710",
    "color: #fff",
    "box-shadow: 0 20px 50px rgba(0,0,0,0.55)"
  ].join(";");

  addFaqDialog.innerHTML = `
    <form id="add-faq-form" method="dialog" style="display: flex; flex-direction: column; gap: 12px;">
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <h3 style="margin: 0; font-size: 1.15rem; color: #d9b24c;">Add New Question</h3>
        <button type="button" id="close-add-faq" aria-label="Close" style="background: transparent; border: none; color: #fff; font-size: 22px; cursor: pointer; line-height: 1;">&times;</button>
      </div>

      <label style="display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
        Question *
        <input type="text" name="question" required placeholder="e.g. Do you offer private dining?" style="padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff; font: inherit;" />
      </label>

      <label style="display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
        Answer *
        <textarea name="answer" rows="3" required placeholder="Write the answer shown to guests..." style="padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff; font: inherit;"></textarea>
      </label>

      <p id="add-faq-error" style="margin: 0; color: #fca5a5; font-size: 12px;"></p>

      <div style="display: flex; justify-content: flex-end; gap: 8px;">
        <button type="button" id="cancel-add-faq" style="padding: 8px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.3); background: transparent; color: #fff; cursor: pointer; font: inherit; font-size: 13px;">Cancel</button>
        <button type="submit" style="padding: 8px 18px; border-radius: 999px; border: none; background: #d9b24c; color: #1f1417; font-weight: 700; cursor: pointer; font: inherit; font-size: 13px;">Save FAQ</button>
      </div>
    </form>
  `;

  document.body.appendChild(addFaqDialog);

  const form = addFaqDialog.querySelector("#add-faq-form");
  const errEl = addFaqDialog.querySelector("#add-faq-error");
  const closeBtn = addFaqDialog.querySelector("#close-add-faq");
  const cancelBtn = addFaqDialog.querySelector("#cancel-add-faq");

  closeBtn.addEventListener("click", () => addFaqDialog.close());
  cancelBtn.addEventListener("click", () => addFaqDialog.close());

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    errEl.textContent = "";

    const fd = new FormData(form);
    const q = String(fd.get("question") || "").trim();
    const a = String(fd.get("answer") || "").trim();

    if (!q || !a) {
      errEl.textContent = "Please enter both a question and an answer.";
      return;
    }

    state.faqs = normalizeFaqs([...state.faqs, { q, a }]);

    try {
      await persistSiteData();
      form.reset();
      addFaqDialog.close();
      renderFaqs();
      syncEditableMode();
      showBannerMsg("Admin portal is open — new FAQ added!");
    } catch (err) {
      errEl.textContent = err.message || "Failed to save FAQ";
    }
  });

  return addFaqDialog;
}

async function deleteCategory(catName) {
  const target = String(catName || "").trim();
  if (!target || target.toLowerCase() === "all" || !isAdmin) return;

  state.categories = (state.categories || []).filter(
    (c) => c.toLowerCase() !== target.toLowerCase()
  );

  state.dishes = (state.dishes || []).map((dish) =>
    String(dish.category || "").toLowerCase() === target.toLowerCase()
      ? { ...dish, category: "Tandoori" }
      : dish
  );

  try {
    await persistSiteData();
    renderCategories();
    renderDishes();
    syncEditableMode();
    showBannerMsg(`Admin portal is open — category "${target}" deleted.`);
  } catch (err) {
    showBannerMsg(err.message || "Failed to delete category", true);
  }
}

function renderCategories() {
  if (MENU_MANAGED) return;
  const catsWrap = document.getElementById("cats");
  if (!catsWrap) return;

  const dishCats = state.dishes.map((d) => String(d.category || "").trim()).filter(Boolean);
  const allCats = Array.from(new Set([...(state.categories || []), ...dishCats]));

  catsWrap.innerHTML = "";

  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = "cat";
  allBtn.dataset.cat = "All";
  allBtn.textContent = "All";
  catsWrap.appendChild(allBtn);

  allCats.forEach((cat) => {
    if (cat.toLowerCase() === "all") return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat";
    btn.dataset.cat = cat;
    btn.style.display = "inline-flex";
    btn.style.alignItems = "center";
    btn.style.gap = "6px";

    const labelSpan = document.createElement("span");
    labelSpan.textContent = cat;
    btn.appendChild(labelSpan);

    if (isAdmin) {
      const delBadge = document.createElement("span");
      delBadge.textContent = "×";
      delBadge.title = `Delete category "${cat}"`;
      delBadge.style.cssText =
        "display: inline-flex; align-items: center; justify-content: center; width: 16px; height: 16px; border-radius: 50%; background: #a11a1a; color: #fff; font-size: 12px; font-weight: 700; line-height: 1; cursor: pointer;";
      delBadge.addEventListener("click", async (e) => {
        e.preventDefault();
        e.stopPropagation();
        await deleteCategory(cat);
      });
      btn.appendChild(delBadge);
    }

    catsWrap.appendChild(btn);
  });

  bindMenuFilters();
  applyMenuFilters();
}

function parsePriceNumber(priceText) {
  const cleaned = String(priceText || "").replace(/[^0-9.]/g, "");
  const num = parseFloat(cleaned);
  return Number.isFinite(num) ? num : 0;
}

function addDishToCart(dishData) {
  if (typeof window.addToCart === "function") {
    window.addToCart(dishData);
  } else if (window.Cart && typeof window.Cart.add === "function") {
    window.Cart.add(dishData);
  } else {
    const storageKey = "tandoori_cart_items";
    let items = [];
    try {
      items = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(items)) items = [];
    } catch (_) {
      items = [];
    }

    const existing = items.find((item) => item.id === dishData.id);
    if (existing) {
      existing.qty = (Number(existing.qty) || 1) + 1;
    } else {
      items.push({ ...dishData, qty: 1 });
    }
    localStorage.setItem(storageKey, JSON.stringify(items));

    const totalQty = items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
    const cartCountEl = document.getElementById("cartCount");
    const cpCountEl = document.getElementById("cpCount");
    if (cartCountEl) cartCountEl.textContent = String(totalQty);
    if (cpCountEl) cpCountEl.textContent = String(totalQty);
  }

  document.dispatchEvent(new CustomEvent("tandoori:cart-updated", { detail: dishData }));

  const toastEl = document.getElementById("homeToast") || document.getElementById("cpLive");
  if (toastEl) {
    toastEl.textContent = `Added "${dishData.name}" to cart.`;
  }
}

function bindAddToCartButtons(grid) {
  grid.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
    if (btn.dataset.cartBound === "1") return;
    btn.dataset.cartBound = "1";

    btn.addEventListener("mouseenter", () => {
      btn.style.background = "linear-gradient(135deg, #d9b24c, #b88c28)";
      btn.style.color = "#1f1417";
      btn.style.transform = "translateY(-1px)";
      btn.style.boxShadow = "0 6px 14px rgba(217, 178, 76, 0.35)";
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.background = "linear-gradient(135deg, #8b1e32, #4a0d1b)";
      btn.style.color = "#f6dc96";
      btn.style.transform = "translateY(0)";
      btn.style.boxShadow = "0 3px 10px rgba(0, 0, 0, 0.28)";
    });

    btn.addEventListener("mousedown", () => {
      btn.style.transform = "scale(0.97)";
    });

    btn.addEventListener("mouseup", () => {
      btn.style.transform = "translateY(-1px)";
    });

    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const card = btn.closest("[data-dish-id]");
      const dishId = btn.getAttribute("data-add-to-cart") || (card ? card.getAttribute("data-dish-id") : "");
      const nameEl = card ? card.querySelector('[data-dish-field="name"]') : null;
      const priceEl = card ? card.querySelector('[data-dish-field="price"]') : null;
      const imgEl = card ? card.querySelector(".mi-pic img") : null;

      const name = nameEl ? nameEl.textContent.trim() : "Dish";
      const priceLabel = priceEl ? priceEl.textContent.trim() : "Rs 0";
      const priceValue = parsePriceNumber(priceLabel);
      const image = imgEl ? imgEl.getAttribute("src") || "" : "";

      addDishToCart({
        id: dishId,
        name,
        priceLabel,
        price: priceValue,
        image
      });
    });
  });
}

function renderDishes() {
  if (MENU_MANAGED) return;
  const grid = document.getElementById("mg");
  if (!grid) return;

  const extraContainer = document.getElementById("menu-items-container");
  if (extraContainer) {
    extraContainer.remove();
  }

  let addBar = document.getElementById("admin-menu-add-bar");
  if (!addBar && grid.parentElement) {
    addBar = document.createElement("div");
    addBar.id = "admin-menu-add-bar";
    addBar.style.cssText = "display: none; justify-content: flex-end; gap: 10px; flex-wrap: wrap; margin: 0 0 14px;";
    addBar.innerHTML = `
      <button
        type="button"
        id="admin-prominent-add-category-btn"
        style="padding: 10px 16px; border-radius: 999px; border: 1px solid rgba(217, 178, 76, 0.85); background: #2c0710; color: #f6dc96; font-weight: 700; font-size: 13px; cursor: pointer; box-shadow: 0 4px 14px rgba(0,0,0,0.18);"
      >
        + Add Category
      </button>
      <button
        type="button"
        id="admin-prominent-add-dish-btn"
        style="padding: 10px 18px; border-radius: 999px; border: 2px solid #e70f45; background: #d9b24c; color: #1f1417; font-weight: 700; font-size: 14px; cursor: pointer; box-shadow: 0 6px 18px rgba(0,0,0,0.18);"
      >
        + Add New Dish
      </button>
    `;
    grid.parentElement.insertBefore(addBar, grid);

    addBar.querySelector("#admin-prominent-add-category-btn").addEventListener("click", () => {
      if (!isAdmin) return;
      const dlg = ensureAddCategoryDialog();
      const errEl = dlg.querySelector("#add-category-error");
      if (errEl) errEl.textContent = "";
      dlg.showModal();
    });

    addBar.querySelector("#admin-prominent-add-dish-btn").addEventListener("click", () => {
      if (!isAdmin) return;
      const dlg = ensureQuickAddDishDialog();
      const errEl = dlg.querySelector("#quick-add-dish-error");
      if (errEl) errEl.textContent = "";
      dlg.showModal();
    });
  }
  if (addBar) {
    addBar.style.display = isAdmin ? "flex" : "none";
  }

  renderCategories();

  if (!Array.isArray(state.dishes) || state.dishes.length === 0) {
    bindMenuFilters();
    applyMenuFilters();
    return;
  }

  grid.innerHTML = state.dishes
    .map((dish) => {
      const imgSrc = resolveMediaUrl(dish.image);
      const spiceCount = Math.min(4, Math.max(1, Number(dish.spice) || 1));
      const flames = Array.from({ length: 4 }, (_, idx) =>
        `<i class="${idx < spiceCount ? "on" : ""}" aria-hidden="true"></i>`
      ).join("");

      return `
        <article class="mi ${dish.special ? "special" : ""}" data-dish-id="${escapeAttr(dish.id)}" data-cat="${escapeAttr(dish.category || "Tandoori")}" style="position: relative;">
          ${dish.special ? `<span class="mi-badge">Chef's Special</span>` : ""}
          <button
            type="button"
            class="admin-dish-delete-btn"
            data-delete-dish-id="${escapeAttr(dish.id)}"
            aria-label="Delete ${escapeAttr(dish.name)}"
            style="display: none; position: absolute; top: 10px; right: 10px; z-index: 5; padding: 5px 11px; border-radius: 999px; border: none; background: #a11a1a; color: #fff; font-size: 12px; font-weight: 600; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.25);"
          >
            Delete
          </button>
          <div class="mi-pic" data-dish-img-id="${escapeAttr(dish.id)}" title="Click to change dish image">
            ${imgSrc ? `<img src="${escapeAttr(imgSrc)}" alt="${escapeAttr(dish.name)}" loading="lazy" />` : ""}
          </div>
          <div class="mi-body">
            <h3 data-dish-field="name">${escapeHtml(dish.name)}</h3>
            <span class="pr" data-dish-field="price">${escapeHtml(dish.price)}</span>
            <div class="mi-spice" title="Spice level ${spiceCount} of 4">${flames}<em>Spice ${spiceCount}/4</em></div>
            <div class="admin-card-name-edit" style="display: none; margin: 6px 0; font-size: 12px;">
              <span>Dish Name: </span>
              <strong data-dish-field="name" title="Click to rename dish">${escapeHtml(dish.name)}</strong>
            </div>
            <div class="admin-card-cat-edit" style="margin: 4px 0; font-size: 12px;">
              <span>Category: </span>
              <span data-dish-field="category" title="Click to edit category">${escapeHtml(dish.category || "Tandoori")}</span>
            </div>
            <p data-dish-field="description">${escapeHtml(dish.description)}</p>
            <button
              type="button"
              class="dish-add-cart-btn"
              data-add-to-cart="${escapeAttr(dish.id)}"
              aria-label="Add ${escapeAttr(dish.name)} to cart"
              style="margin-top: 10px; padding: 6px 14px; border-radius: 999px; border: 1px solid rgba(217, 178, 76, 0.85); background: linear-gradient(135deg, #8b1e32, #4a0d1b); color: #f6dc96; font-size: 12px; font-weight: 600; letter-spacing: 0.03em; line-height: 1.25; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; width: fit-content; box-shadow: 0 3px 10px rgba(0, 0, 0, 0.28); transition: transform 160ms ease, background 160ms ease, color 160ms ease, box-shadow 160ms ease;"
            >
              <span aria-hidden="true" style="font-size: 13px; font-weight: 700;">+</span>
              <span>Add to Cart</span>
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  bindAddToCartButtons(grid);
  bindMenuFilters();
  applyMenuFilters();
}

function ensureAddCategoryDialog() {
  if (addCategoryDialog) return addCategoryDialog;

  addCategoryDialog = document.createElement("dialog");
  addCategoryDialog.id = "admin-add-category-dialog";
  addCategoryDialog.style.cssText = [
    "width: min(380px, 92vw)",
    "border: 1px solid rgba(217, 178, 76, 0.45)",
    "border-radius: 16px",
    "padding: 20px",
    "background: #2c0710",
    "color: #fff",
    "box-shadow: 0 20px 50px rgba(0,0,0,0.55)"
  ].join(";");

  addCategoryDialog.innerHTML = `
    <form id="add-category-form" method="dialog" style="display: flex; flex-direction: column; gap: 12px;">
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <h3 style="margin: 0; font-size: 1.15rem; color: #d9b24c;">Add New Category</h3>
        <button type="button" id="close-add-category" aria-label="Close" style="background: transparent; border: none; color: #fff; font-size: 22px; cursor: pointer; line-height: 1;">&times;</button>
      </div>

      <label style="display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
        Category Name *
        <input type="text" name="categoryName" required placeholder="e.g. Karahi, BBQ, Biryani, Desserts" style="padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff; font: inherit;" />
      </label>

      <p id="add-category-error" style="margin: 0; color: #fca5a5; font-size: 12px;"></p>

      <div style="display: flex; justify-content: flex-end; gap: 8px;">
        <button type="button" id="cancel-add-category" style="padding: 8px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.3); background: transparent; color: #fff; cursor: pointer; font: inherit; font-size: 13px;">Cancel</button>
        <button type="submit" style="padding: 8px 18px; border-radius: 999px; border: none; background: #d9b24c; color: #1f1417; font-weight: 700; cursor: pointer; font: inherit; font-size: 13px;">Save Category</button>
      </div>
    </form>
  `;

  document.body.appendChild(addCategoryDialog);

  const form = addCategoryDialog.querySelector("#add-category-form");
  const errEl = addCategoryDialog.querySelector("#add-category-error");
  const closeBtn = addCategoryDialog.querySelector("#close-add-category");
  const cancelBtn = addCategoryDialog.querySelector("#cancel-add-category");

  closeBtn.addEventListener("click", () => addCategoryDialog.close());
  cancelBtn.addEventListener("click", () => addCategoryDialog.close());

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    errEl.textContent = "";

    const fd = new FormData(form);
    const catName = String(fd.get("categoryName") || "").trim();
    if (!catName) {
      errEl.textContent = "Please enter a category name.";
      return;
    }

    const exists = state.categories.some((c) => c.toLowerCase() === catName.toLowerCase());
    if (!exists) {
      state.categories.push(catName);
    }

    try {
      await persistSiteData();
      renderCategories();
      form.reset();
      addCategoryDialog.close();
      showBannerMsg(`Admin portal is open — category "${catName}" added!`);
    } catch (err) {
      errEl.textContent = err.message || "Failed to save category";
    }
  });

  return addCategoryDialog;
}

function ensureHiddenFileInput() {
  if (hiddenFileInput) return hiddenFileInput;
  hiddenFileInput = document.createElement("input");
  hiddenFileInput.type = "file";
  hiddenFileInput.accept = "image/*";
  hiddenFileInput.style.display = "none";
  document.body.appendChild(hiddenFileInput);

  hiddenFileInput.addEventListener("change", async () => {
    const file = hiddenFileInput.files && hiddenFileInput.files[0];
    hiddenFileInput.value = "";
    if (!file || !isAdmin || !activeImageTarget) return;

    const target = activeImageTarget;
    activeImageTarget = null;

    try {
      showBannerMsg(`Uploading ${file.name}...`);
      const uploadedUrl = await uploadImageFile(file);

      if (target.type === "section") {
        state.images[target.key] = uploadedUrl;
        applyImagesToPage();
        await persistSiteData();
      } else if (target.type === "dish") {
        await updateDishOnServer(target.dishId, { image: uploadedUrl });
        renderDishes();
        syncEditableMode();
      }
      showBannerMsg("Admin portal is open — image updated on website!");
    } catch (err) {
      showBannerMsg(err.message || "Image upload failed", true);
    }
  });

  return hiddenFileInput;
}

function ensureQuickAddDishDialog() {
  if (quickAddDishDialog) return quickAddDishDialog;

  quickAddDishDialog = document.createElement("dialog");
  quickAddDishDialog.id = "admin-quick-add-dish-dialog";
  quickAddDishDialog.style.cssText = [
    "width: min(440px, 92vw)",
    "border: 1px solid rgba(217, 178, 76, 0.45)",
    "border-radius: 16px",
    "padding: 20px",
    "background: #2c0710",
    "color: #fff",
    "box-shadow: 0 20px 50px rgba(0,0,0,0.55)"
  ].join(";");

  quickAddDishDialog.innerHTML = `
    <form id="quick-add-dish-form" method="dialog" style="display: flex; flex-direction: column; gap: 11px;">
      <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 2px;">
        <h3 style="margin: 0; font-size: 1.2rem; color: #d9b24c;">Add New Dish</h3>
        <button type="button" id="close-quick-add-dish" aria-label="Close" style="background: transparent; border: none; color: #fff; font-size: 22px; cursor: pointer; line-height: 1;">&times;</button>
      </div>

      <label style="display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
        Dish Name *
        <input type="text" name="name" required placeholder="e.g. Chicken Malai Boti" style="padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff; font: inherit;" />
      </label>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
        <label style="display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
          Category *
          <input type="text" name="category" required value="Tandoori" placeholder="Tandoori / Karahi / Naan" style="padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff; font: inherit;" />
        </label>
        <label style="display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
          Price *
          <input type="text" name="price" required placeholder="Rs 1,250" style="padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff; font: inherit;" />
        </label>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; align-items: end;">
        <label style="display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
          Spice Level (1–4)
          <input type="number" name="spice" min="1" max="4" value="2" style="padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff; font: inherit;" />
        </label>
        <label style="display: flex; align-items: center; gap: 8px; font-size: 13px; padding-bottom: 8px; cursor: pointer;">
          <input type="checkbox" name="special" />
          Chef's Special
        </label>
      </div>

      <label style="display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
        Upload Dish Image (or paste URL below)
        <input type="file" name="imageFile" accept="image/*" style="font-size: 12px;" />
        <input type="text" name="image" placeholder="https://... or /uploads/..." style="margin-top: 4px; padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff; font: inherit;" />
      </label>

      <label style="display: flex; flex-direction: column; gap: 4px; font-size: 13px;">
        Description *
        <textarea name="description" rows="3" required placeholder="Tender boneless chicken marinated in cream and mild spices, grilled over charcoal." style="padding: 8px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.25); background: rgba(255,255,255,0.08); color: #fff; font: inherit;"></textarea>
      </label>

      <p id="quick-add-dish-error" style="margin: 0; color: #fca5a5; font-size: 12px;"></p>

      <div style="display: flex; justify-content: flex-end; gap: 8px; margin-top: 4px;">
        <button type="button" id="cancel-quick-add-dish" style="padding: 8px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.3); background: transparent; color: #fff; cursor: pointer; font: inherit; font-size: 13px;">Cancel</button>
        <button type="submit" style="padding: 8px 18px; border-radius: 999px; border: none; background: #d9b24c; color: #1f1417; font-weight: 700; cursor: pointer; font: inherit; font-size: 13px;">Save New Dish</button>
      </div>
    </form>
  `;

  document.body.appendChild(quickAddDishDialog);

  const form = quickAddDishDialog.querySelector("#quick-add-dish-form");
  const errEl = quickAddDishDialog.querySelector("#quick-add-dish-error");
  const closeBtn = quickAddDishDialog.querySelector("#close-quick-add-dish");
  const cancelBtn = quickAddDishDialog.querySelector("#cancel-quick-add-dish");

  closeBtn.addEventListener("click", () => quickAddDishDialog.close());
  cancelBtn.addEventListener("click", () => quickAddDishDialog.close());

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!isAdmin) return;
    errEl.textContent = "";

    const fd = new FormData(form);
    const name = String(fd.get("name") || "").trim();
    const category = String(fd.get("category") || "Tandoori").trim();
    const price = String(fd.get("price") || "").trim();
    const spice = Math.min(4, Math.max(1, Number(fd.get("spice") || 2)));
    const description = String(fd.get("description") || "").trim();
    const special = fd.get("special") === "on";
    const imageFile = fd.get("imageFile");
    let imageUrl = String(fd.get("image") || "").trim();

    if (!name || !price || !description) {
      errEl.textContent = "Please fill in dish name, price, and description.";
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;

    try {
      showBannerMsg("Adding new dish...");
      if (imageFile && typeof imageFile === "object" && imageFile.size > 0) {
        imageUrl = await uploadImageFile(imageFile);
      }
      if (!imageUrl) {
        imageUrl = state.images["about.photo"] || state.images["hero.bg"] || "images/food-hero3.jpg";
      }

      await createDishOnServer({
        name,
        category,
        price,
        spice,
        image: imageUrl,
        description,
        special
      });

      syncDishCountsToStats();
      await persistSiteData().catch(() => {});
      form.reset();
      quickAddDishDialog.close();
      renderDishes();
      syncEditableMode();
      showBannerMsg(`Admin portal is open — "${name}" added to website!`);
    } catch (err) {
      errEl.textContent = err.message || "Failed to add dish";
      showBannerMsg(err.message || "Failed to add dish", true);
    } finally {
      submitBtn.disabled = false;
    }
  });

  return quickAddDishDialog;
}

function ensureFloatingBanner() {
  if (floatingBanner) return;

  floatingBanner = document.createElement("div");
  floatingBanner.id = "admin-live-banner";
  floatingBanner.style.cssText = [
    "position: fixed",
    "bottom: 16px",
    "right: 16px",
    "z-index: 9999",
    "display: none",
    "flex-wrap: wrap",
    "align-items: center",
    "gap: 10px",
    "padding: 11px 16px",
    "border-radius: 999px",
    "background: #1f1417",
    "color: #fff",
    "font-size: 13px",
    "box-shadow: 0 10px 28px rgba(0,0,0,0.35)",
    "border: 1px solid rgba(255,255,255,0.28)"
  ].join(";");

  bannerTextEl = document.createElement("span");
  bannerTextEl.textContent = "Admin portal is open — click any text, price, or image to edit";

  const logoutActionBtn = document.createElement("button");
  logoutActionBtn.type = "button";
  logoutActionBtn.textContent = "Exit Admin";
  logoutActionBtn.style.cssText = [
    "padding: 6px 12px",
    "border-radius: 999px",
    "border: 1px solid rgba(255,255,255,0.35)",
    "background: transparent",
    "color: #fff",
    "font-size: 12px",
    "cursor: pointer"
  ].join(";");

  logoutActionBtn.addEventListener("click", async () => {
    isAdmin = false;
    await logoutAdminRequest();
    window.dispatchEvent(new Event("th-admin-change"));
    applyTextsToPage();
    renderDishes();
    renderFaqs();
    syncEditableMode();
  });

  floatingBanner.append(bannerTextEl, logoutActionBtn);
  document.body.appendChild(floatingBanner);
}

function attachTextHandlers(el, onCommit, singleLine = false) {
  if (el.dataset.adminTextBound === "1") return;
  el.dataset.adminTextBound = "1";

  el.addEventListener("keydown", (e) => {
    if (!isAdmin) return;
    if (singleLine && e.key === "Enter") {
      e.preventDefault();
      el.blur();
    }
  });

  el.addEventListener("blur", async () => {
    if (!isAdmin) return;
    const nextVal = el.textContent.trim();
    await onCommit(nextVal, el);
  });
}

function syncEditableMode() {
  ensureFloatingBanner();
  ensureHiddenFileInput();
  ensureQuickAddDishDialog();
  ensureAddCategoryDialog();
  ensureAddFaqDialog();
  ensureHeaderIconsIntact();
  positionAdminSignInButton();

  if (dashboard) dashboard.hidden = true;

  const addBar = document.getElementById("admin-menu-add-bar");
  if (addBar) {
    addBar.style.display = isAdmin ? "flex" : "none";
  }

  const addFaqBar = document.getElementById("admin-faq-add-bar");
  if (addFaqBar) {
    addFaqBar.style.display = isAdmin ? "block" : "none";
  }

  renderCategories();

  if (floatingBanner) {
    floatingBanner.style.display = isAdmin ? "flex" : "none";
    if (isAdmin) {
      showBannerMsg("Admin portal is open — click any text, price, or image to edit");
    }
  }

  document.querySelectorAll("[data-key]").forEach((el) => {
    if (el.tagName === "TITLE" || el.closest("header .hdr-r a.ic")) return;
    const key = el.getAttribute("data-key");
    if (!key) return;

    if (el.tagName === "A" && el.dataset.adminLinkGuard !== "1") {
      el.dataset.adminLinkGuard = "1";
      el.addEventListener("click", (e) => {
        if (isAdmin) e.preventDefault();
      });
    }

    const isSingleLine =
      el.tagName === "H1" ||
      el.tagName === "H2" ||
      el.tagName === "H3" ||
      el.tagName === "A" ||
      el.tagName === "SPAN" ||
      el.tagName === "B";

    el.contentEditable = isAdmin ? "true" : "false";
    el.style.outline = isAdmin ? "1px dashed rgba(217, 178, 76, 0.85)" : "";
    el.style.cursor = isAdmin ? "text" : "";

    attachTextHandlers(
      el,
      async (nextVal) => {
        if (!nextVal) return;
        state.texts[key] = nextVal;
        if (el.tagName === "A" && key.toLowerCase().includes("phone")) {
          const digits = nextVal.replace(/[^\d+]/g, "");
          if (digits) el.setAttribute("href", `tel:${digits}`);
        }
        scheduleTextSave("Admin portal is open — saved text change.");
      },
      isSingleLine
    );
  });

  document.querySelectorAll("[data-faq-field]").forEach((el) => {
    const field = el.getAttribute("data-faq-field");
    const detailsEl = el.closest("[data-faq-id]");
    const faqId = detailsEl ? detailsEl.getAttribute("data-faq-id") : "";
    if (!field || !faqId) return;

    if (field === "q" && el.dataset.faqSummaryGuard !== "1") {
      el.dataset.faqSummaryGuard = "1";
      el.addEventListener("click", (e) => {
        if (isAdmin) e.preventDefault();
      });
    }

    el.contentEditable = isAdmin ? "true" : "false";
    el.style.outline = isAdmin ? "1px dashed rgba(217, 178, 76, 0.85)" : "";
    el.style.cursor = isAdmin ? "text" : "";

    attachTextHandlers(
      el,
      async (nextVal) => {
        if (!nextVal) return;
        state.faqs = normalizeFaqs(
          state.faqs.map((item) =>
            item.id === faqId ? { ...item, [field]: nextVal } : item
          )
        );
        scheduleTextSave("Admin portal is open — saved FAQ update.");
      },
      field === "q"
    );
  });

  document.querySelectorAll("[data-delete-faq-id]").forEach((btn) => {
    const faqId = btn.getAttribute("data-delete-faq-id");
    btn.style.display = isAdmin ? "inline-block" : "none";

    if (faqId && btn.dataset.adminFaqDelBound !== "1") {
      btn.dataset.adminFaqDelBound = "1";
      btn.addEventListener("click", async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isAdmin) return;
        btn.disabled = true;
        try {
          state.faqs = normalizeFaqs(state.faqs.filter((item) => item.id !== faqId));
          await persistSiteData();
          renderFaqs();
          syncEditableMode();
          showBannerMsg("Admin portal is open — FAQ removed!");
        } catch (err) {
          btn.disabled = false;
          showBannerMsg(err.message || "Failed to delete FAQ", true);
        }
      });
    }
  });

  document.querySelectorAll(".admin-card-name-edit").forEach((box) => {
    box.style.display = isAdmin ? "block" : "none";
  });

  document.querySelectorAll("[data-dish-field]").forEach((el) => {
    const field = el.getAttribute("data-dish-field");
    const card = el.closest("[data-dish-id]");
    const dishId = card ? card.getAttribute("data-dish-id") : "";
    if (!field || !dishId) return;

    const singleLine = field === "name" || field === "price" || field === "category";
    el.contentEditable = isAdmin ? "true" : "false";
    el.style.outline = isAdmin ? "1px dashed rgba(217, 178, 76, 0.85)" : "";
    el.style.cursor = isAdmin ? "text" : "";

    attachTextHandlers(
      el,
      async (nextVal) => {
        if (!nextVal) return;
        if (field === "name" && card) {
          card.querySelectorAll('[data-dish-field="name"]').forEach((nameEl) => {
            if (nameEl !== el && document.activeElement !== nameEl) {
              nameEl.textContent = nextVal;
            }
          });
        }
        if (field === "category" && card) {
          card.setAttribute("data-cat", nextVal);
          if (!state.categories.some((c) => c.toLowerCase() === nextVal.toLowerCase())) {
            state.categories.push(nextVal);
            renderCategories();
          }
        }
        try {
          await updateDishOnServer(dishId, { [field]: nextVal });
          showBannerMsg(`Admin portal is open — updated dish ${field}.`);
        } catch (err) {
          showBannerMsg(err.message || "Failed to update dish", true);
        }
      },
      singleLine
    );
  });

  document.querySelectorAll("[data-img-key]").forEach((el) => {
    const key = el.getAttribute("data-img-key");
    if (!key) return;
    el.style.cursor = isAdmin ? "pointer" : "";
    el.style.outline = isAdmin ? "2px dashed rgba(217, 178, 76, 0.9)" : "";

    if (el.dataset.adminImgBound !== "1") {
      el.dataset.adminImgBound = "1";
      el.addEventListener("click", (e) => {
        if (!isAdmin) return;
        e.preventDefault();
        activeImageTarget = { type: "section", key };
        hiddenFileInput.click();
      });
    }
  });

  document.querySelectorAll("[data-dish-img-id]").forEach((el) => {
    const dishId = el.getAttribute("data-dish-img-id");
    if (!dishId) return;
    el.style.cursor = isAdmin ? "pointer" : "";
    el.style.outline = isAdmin ? "2px dashed rgba(217, 178, 76, 0.9)" : "";

    if (el.dataset.adminDishImgBound !== "1") {
      el.dataset.adminDishImgBound = "1";
      el.addEventListener("click", (e) => {
        if (!isAdmin) return;
        e.preventDefault();
        e.stopPropagation();
        activeImageTarget = { type: "dish", dishId };
        hiddenFileInput.click();
      });
    }
  });

  document.querySelectorAll("[data-delete-dish-id]").forEach((btn) => {
    const dishId = btn.getAttribute("data-delete-dish-id");
    btn.style.display = isAdmin ? "inline-block" : "none";

    if (dishId && btn.dataset.adminDelBound !== "1") {
      btn.dataset.adminDelBound = "1";
      btn.addEventListener("click", async (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isAdmin) return;
        btn.disabled = true;
        try {
          showBannerMsg("Deleting dish...");
          await deleteDishOnServer(dishId);
          syncDishCountsToStats();
          await persistSiteData().catch(() => {});
          renderDishes();
          syncEditableMode();
          showBannerMsg("Admin portal is open — dish removed!");
        } catch (err) {
          btn.disabled = false;
          showBannerMsg(err.message || "Failed to delete dish", true);
        }
      });
    }
  });

  ensureHeaderIconsIntact();
  positionAdminSignInButton();
  bindMenuFilters();
  applyMenuFilters();
}

// ===== Event listeners =====
if (loginBtn && loginDialog) {
  loginBtn.addEventListener("click", () => {
    if (loginError) loginError.textContent = "";
    const closeNav = document.getElementById("close");
    if (closeNav) closeNav.click(); // close the side menu first
    loginDialog.showModal();
  });
}

if (cancelLogin && loginDialog) {
  cancelLogin.addEventListener("click", () => loginDialog.close());
}

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (loginError) loginError.textContent = "";
    const formData = new FormData(loginForm);
    try {
      const auth = await verifyAdminLogin(formData.get("email"), formData.get("password"));
      isAdmin = Boolean(auth && auth.role === "admin");
      if (!isAdmin) throw new Error("Not authorized as admin");
      if (loginDialog) loginDialog.close();
      loginForm.reset();
      window.dispatchEvent(new Event("th-admin-change"));

      if (state.dishes.length === 0) {
        const domDishes = extractExistingDomDishes();
        if (domDishes.length > 0) {
          state.dishes = ensureDishIds(domDishes);
          await persistSiteData().catch(() => {});
        }
      }

      renderDishes();
      renderFaqs();
      syncEditableMode();
    } catch (err) {
      if (loginError) loginError.textContent = err.message || "Sign in failed";
    }
  });
}

// ===== Init =====
(async function init() {
  positionAdminSignInButton();
  await checkSession();
  await fetchPublicData();
  applyTextsToPage();
  applyImagesToPage();
  renderDishes();
  renderFaqs();
  syncEditableMode();
})();