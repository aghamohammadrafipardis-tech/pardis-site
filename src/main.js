/* =========================================================
   پردیس آقامحمدرفیع — وب‌سایت شخصی
   پوسته (تیره/روشن)، زبان (فارسی/انگلیسی)، منوی موبایل،
   فیلتر پروژه‌ها، پروانه‌ی سه‌بعدی
   ========================================================= */

const root = document.documentElement;
const THEME_KEY = "pardis-theme";
const LANG_KEY = "pardis-lang";

const themeToggle = document.querySelector("[data-theme-toggle]");
const navPanel = document.querySelector(".nav-panel");

let lang = root.dataset.lang === "en" ? "en" : "fa";
let refreshFilterStatus = () => {};

const readStore = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
};

const writeStore = (key, value) => {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    /* ذخیره‌سازی در دسترس نیست؛ انتخاب فقط برای همین صفحه اعمال می‌شود */
  }
};

/* ---------- پوسته: تیره / روشن ---------- */

const applyTheme = (theme) => {
  const isLight = theme === "light";
  root.dataset.theme = isLight ? "light" : "dark";

  if (!themeToggle) return;

  const label = isLight
    ? lang === "en"
      ? "Dark mode"
      : "پوسته‌ی تیره"
    : lang === "en"
      ? "Light mode"
      : "پوسته‌ی روشن";

  const aria = isLight
    ? lang === "en"
      ? "Switch to dark theme"
      : "تغییر به پوسته‌ی تیره"
    : lang === "en"
      ? "Switch to light theme"
      : "تغییر به پوسته‌ی روشن";

  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute("aria-label", aria);

  const target = themeToggle.querySelector("[data-theme-label]");
  if (target) target.textContent = label;
};

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    writeStore(THEME_KEY, next);
  });
}

/* ---------- زبان: فارسی / انگلیسی ---------- */

const LANG_SWITCH_MARKUP =
  '<button type="button" data-lang-btn="fa" aria-pressed="true" lang="fa">FA</button>' +
  '<button type="button" data-lang-btn="en" aria-pressed="false" lang="en">EN</button>';

const langSwitch = document.createElement("div");
langSwitch.className = "lang-switch";
langSwitch.setAttribute("role", "group");
langSwitch.setAttribute("aria-label", "Language / زبان");
langSwitch.innerHTML = LANG_SWITCH_MARKUP;

if (navPanel) {
  navPanel.insertBefore(langSwitch, navPanel.querySelector("[data-theme-toggle]"));
} else if (themeToggle) {
  themeToggle.insertAdjacentElement("beforebegin", langSwitch);
}

const NAV_EN = {
  "index.html": "Home",
  "about.html": "About me",
  "skills.html": "Skills & certificates",
  "projects.html": "Projects",
  "courses.html": "Learning",
  "cv.html": "Résumé",
  "contact.html": "Contact",
};

const EN_TITLES = {
  "index.html": "Pardis Aghamohammadrafi — computer engineering, Python & machine learning",
  "about.html": "About — Pardis Aghamohammadrafi",
  "skills.html": "Skills & certificates — Pardis Aghamohammadrafi",
  "projects.html": "Projects — Pardis Aghamohammadrafi",
  "courses.html": "Learning path — Pardis Aghamohammadrafi",
  "cv.html": "Résumé — Pardis Aghamohammadrafi",
  "contact.html": "Contact — Pardis Aghamohammadrafi",
  "python-and-cli.html": "Python & CLI applications — Pardis Aghamohammadrafi",
  "machine-learning.html": "Getting started with machine learning — Pardis Aghamohammadrafi",
};

const titleFa = document.title;

const pageFile = () => {
  const file = window.location.pathname.split("/").pop();
  return file && file.endsWith(".html") ? file : "index.html";
};

/* متن‌های مشترک همه‌ی صفحه‌ها (هدر، ناوبری، فوتر) */

const chrome = [];
const remember = (element, en) => {
  if (element && en) chrome.push({ element, fa: element.textContent, en });
};

const linkLabel = (element) => {
  const href = element.getAttribute("href") || "";
  if (href.startsWith("mailto:")) return "Email";

  const file = href.split("#")[0].split("?")[0].split("/").pop();
  return NAV_EN[file] || null;
};

const digitMap = { "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9" };
const toLatinDigits = (text) => text.replace(/[۰-۹]/g, (digit) => digitMap[digit] || digit);

document.querySelectorAll(".brand-mark").forEach((el) => remember(el, "P"));
document
  .querySelectorAll(".feature .num, .course-num, .syllabus tbody td:first-child")
  .forEach((el) => remember(el, toLatinDigits(el.textContent.trim())));
document.querySelectorAll(".skip-link").forEach((el) => remember(el, "Skip to main content"));
document.querySelectorAll(".nav-toggle").forEach((el) => remember(el, "Menu"));
document
  .querySelectorAll(".brand-text > span")
  .forEach((el) => remember(el, "Computer engineering · Python"));
document.querySelectorAll(".header-cta").forEach((el) => remember(el, "Contact"));
document.querySelectorAll(".nav-link, .footer-links a, .breadcrumb a").forEach((el) => {
  remember(el, linkLabel(el));
});
document.querySelectorAll(".footer-title").forEach((el, index) => {
  remember(el, index === 0 ? "Pages" : "Connect");
});
document
  .querySelectorAll(".site-footer .muted.small")
  .forEach((el) =>
    remember(
      el,
      "BSc computer engineering student in Isfahan. This site holds my projects and my learning path."
    )
  );
document.querySelectorAll(".footer-note > span").forEach((el, index) => {
  if (index === 1) remember(el, "Built with Python, curiosity and a little neon.");
});

const footerNote = document.querySelector(".footer-note > span");
const footerNoteFa = footerNote ? footerNote.innerHTML : "";

const updateYear = () => {
  const year =
    lang === "en"
      ? String(new Date().getFullYear())
      : new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date());

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = year;
  });
};

const applyLang = (next) => {
  lang = next === "en" ? "en" : "fa";

  root.lang = lang;
  root.dir = lang === "en" ? "ltr" : "rtl";
  root.dataset.lang = lang;

  chrome.forEach(({ element, fa, en }) => {
    element.textContent = lang === "en" ? en : fa;
  });

  if (footerNote) {
    footerNote.innerHTML =
      lang === "en"
        ? '© <span data-year></span> Pardis Aghamohammadrafi — all rights reserved.'
        : footerNoteFa;
  }

  document.querySelectorAll("[data-en]").forEach((element) => {
    if (!element.dataset.fa) element.dataset.fa = element.innerHTML;
    element.innerHTML = lang === "en" ? element.dataset.en : element.dataset.fa;
  });

  document
    .querySelectorAll(".nav-panel[aria-label]")
    .forEach((el) => el.setAttribute("aria-label", lang === "en" ? "Main navigation" : "ناوبری اصلی"));
  document
    .querySelectorAll(".breadcrumb[aria-label]")
    .forEach((el) => el.setAttribute("aria-label", lang === "en" ? "Breadcrumb" : "مسیر صفحه"));
  document
    .querySelectorAll(".filter-bar[aria-label]")
    .forEach((el) => el.setAttribute("aria-label", lang === "en" ? "Filter projects" : "فیلتر پروژه‌ها"));
  document
    .querySelectorAll(".lang-switch")
    .forEach((el) => el.setAttribute("aria-label", lang === "en" ? "Language" : "زبان"));

  langSwitch.querySelectorAll("[data-lang-btn]").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.langBtn === lang));
  });

  document.title = lang === "en" ? EN_TITLES[pageFile()] || titleFa : titleFa;

  applyTheme(root.dataset.theme === "light" ? "light" : "dark");
  updateYear();
  refreshFilterStatus();
};

langSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-lang-btn]");
  if (!button) return;

  const next = button.dataset.langBtn;
  if (next === lang) return;

  applyLang(next);
  writeStore(LANG_KEY, next);
});

/* ---------- پروانه‌ی سه‌بعدی پس‌زمینه ---------- */

const BUTTERFLY_MARKUP = `
  <svg viewBox="0 0 640 520" role="presentation" focusable="false">
    <defs>
      <linearGradient id="wingPink" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff4fa3" />
        <stop offset="55%" stop-color="#ff2fd0" />
        <stop offset="100%" stop-color="#a855f7" />
      </linearGradient>
      <linearGradient id="wingPurple" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#d8b4fe" />
        <stop offset="50%" stop-color="#a855f7" />
        <stop offset="100%" stop-color="#7c3aed" />
      </linearGradient>
    </defs>
    <g class="wing wing--left">
      <path
        d="M305 240 C 268 150 198 62 120 52 C 54 44 20 110 58 178 C 90 236 198 262 305 258 Z"
      />
      <path
        class="wing-lower"
        d="M303 266 C 252 272 180 300 152 354 C 130 398 172 440 216 414 C 262 388 292 312 303 272 Z"
      />
      <path class="vein" d="M300 250 C 250 198 190 120 118 58" />
      <path class="vein" d="M296 268 C 244 300 196 344 168 392" />
    </g>
    <g class="wing wing--right">
      <path
        d="M335 240 C 372 150 442 62 520 52 C 586 44 620 110 582 178 C 550 236 442 262 335 258 Z"
      />
      <path
        class="wing-lower"
        d="M337 266 C 388 272 460 300 488 354 C 510 398 468 440 424 414 C 378 388 348 312 337 272 Z"
      />
      <path class="vein" d="M340 250 C 390 198 450 120 522 58" />
      <path class="vein" d="M344 268 C 396 300 444 344 472 392" />
    </g>
    <g class="butterfly-body">
      <ellipse cx="320" cy="288" rx="8.5" ry="72" />
      <circle cx="320" cy="206" r="11" />
      <path class="antenna" d="M316 198 C 300 156 276 136 254 128" />
      <path class="antenna" d="M324 198 C 340 156 364 136 386 128" />
    </g>
  </svg>`;

const createButterfly = () => {
  if (document.querySelector(".butterfly")) return;

  const layer = document.createElement("div");
  layer.className = "butterfly";
  layer.setAttribute("aria-hidden", "true");
  layer.innerHTML = BUTTERFLY_MARKUP;
  document.body.prepend(layer);
};

/* ---------- موبایل: باز و بسته کردن منو ---------- */

const navToggle = document.querySelector(".nav-toggle");

if (navToggle && navPanel) {
  const setOpen = (open) => {
    navToggle.setAttribute("aria-expanded", String(open));
    navPanel.classList.toggle("is-open", open);
  };

  navToggle.addEventListener("click", () => {
    setOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });

  navPanel.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

/* ---------- پروژه‌ها: فیلتر بر اساس تگ ---------- */

const filterBar = document.querySelector("[data-filter-bar]");

if (filterBar) {
  const buttons = [...filterBar.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("[data-tags]")];
  const status = document.querySelector("[data-filter-status]");

  const formatCount = (value) =>
    new Intl.NumberFormat(lang === "en" ? "en-US" : "fa-IR").format(value);

  refreshFilterStatus = () => {
    if (!status) return;
    const shown = cards.filter((card) => !card.hidden).length;
    status.textContent =
      lang === "en"
        ? `${formatCount(shown)} ${shown === 1 ? "project" : "projects"} shown.`
        : `${formatCount(shown)} پروژه نمایش داده می‌شود.`;
  };

  const apply = (filter) => {
    cards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(/\s+/);
      card.hidden = !(filter === "all" || tags.includes(filter));
    });

    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
    });

    refreshFilterStatus();
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => apply(button.dataset.filter));
  });

  apply("all");
}

/* ---------- راه‌اندازی ---------- */

applyTheme(readStore(THEME_KEY) === "light" ? "light" : "dark");
createButterfly();
applyLang(readStore(LANG_KEY) === "en" ? "en" : "fa");
