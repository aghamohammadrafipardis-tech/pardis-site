/* =========================================================
   پردیس آقامحمدرفیع — وب‌سایت شخصی
   پوسته (تیره/روشن)، منوی موبایل، فیلتر پروژه‌ها، پروانه‌ی سه‌بعدی
   ========================================================= */

const root = document.documentElement;
const THEME_KEY = "pardis-theme";

const themeToggle = document.querySelector("[data-theme-toggle]");
const navPanel = document.querySelector(".nav-panel");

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

  themeToggle.setAttribute("aria-pressed", String(isLight));
  themeToggle.setAttribute(
    "aria-label",
    isLight ? "تغییر به پوسته‌ی تیره" : "تغییر به پوسته‌ی روشن"
  );

  const target = themeToggle.querySelector("[data-theme-label]");
  if (target) target.textContent = isLight ? "پوسته‌ی تیره" : "پوسته‌ی روشن";
};

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
    writeStore(THEME_KEY, next);
  });
}

const updateYear = () => {
  const year = new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date());

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = year;
  });
};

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
  const formatCount = (value) => new Intl.NumberFormat("fa-IR").format(value);

  refreshFilterStatus = () => {
    if (!status) return;
    const shown = cards.filter((card) => !card.hidden).length;
    status.textContent = `${formatCount(shown)} پروژه نمایش داده می‌شود.`;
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
updateYear();
