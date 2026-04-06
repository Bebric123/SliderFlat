/** Заголовок секции (две строки) — меняйте текст здесь */
const sectionTitle = {
  line1: "COMPLETED",
  line2: "PROJECTS",
};

const slides = [
  {
    tabLabel: "Rostov-on-Don, Admiral",
    desc: "Only a small part of the work performed by our company is presented on the site. For 14 years on in the construction market we have made happy more than 1000 families",
    cityLine1: "Rostov-on-Don",
    cityLine2: "LCD admiral",
    area: "81 m²",
    time: "3.5 months",
    cost: "Upon request",
    image: "img/image 2.1.png",
    imageAlt: "Интерьер проекта Admiral, Ростов-на-Дону",
  },
  {
    tabLabel: "Sochi Thieves",
    desc: "Only a small part of the work performed by our company is presented on the site. For 14 years on in the construction market we have made happy more than 1000 families",
    cityLine1: "Sochi",
    cityLine2: "Thieves",
    area: "105 m²",
    time: "4 months",
    cost: "Upon request",
    image: "img/image 2.png",
    imageAlt: "Интерьер проекта Admiral, Ростов-на-Дону",
  },
  {
    tabLabel: "Rostov-on-Don Patriotic",
    desc: "Only a small part of the work performed by our company is presented on the site. For 14 years on in the construction market we have made happy more than 1000 families",
    cityLine1: "Rostov-on-Don",
    cityLine2: "Patriotic",
    area: "93 m²",
    time: "3 months",
    cost: "Upon request",
    image: "img/image 3.png",
    imageAlt: "Интерьер проекта Admiral, Ростов-на-Дону",
  },
];

const total = slides.length;

let currentIndex = 0;

const descEl = document.querySelector("[data-slide-desc]");
const titleLine1El = document.querySelector("[data-title-line1]");
const titleLine2El = document.querySelector("[data-title-line2]");
const cityLine1El = document.querySelector("[data-city-line1]");
const cityLine2El = document.querySelector("[data-city-line2]");
const imgEl = document.querySelector("[data-slide-img]");
const tabsNav = document.querySelector(".projects__tabs");
const dotsWrap = document.querySelector(".projects__dots");
const prevBtn = document.querySelector('[data-dir="prev"]');
const nextBtn = document.querySelector('[data-dir="next"]');

function normalizeIndex(i) {
  return ((i % total) + total) % total;
}

function applySectionTitle() {
  titleLine1El.textContent = sectionTitle.line1;
  titleLine2El.textContent = sectionTitle.line2;
}

function updateTextAndChrome(i) {
  const s = slides[i];
  descEl.textContent = s.desc;
  cityLine1El.textContent = s.cityLine1;
  cityLine2El.textContent = s.cityLine2;
  document.querySelector('[data-field="area"]').textContent = s.area;
  document.querySelector('[data-field="time"]').textContent = s.time;
  document.querySelector('[data-field="cost"]').textContent = s.cost;

  tabsNav.querySelectorAll(".projects__tab").forEach((btn, idx) => {
    btn.classList.toggle("is-active", idx === i);
    btn.setAttribute("aria-selected", idx === i ? "true" : "false");
  });

  dotsWrap.querySelectorAll(".projects__dot").forEach((dot, idx) => {
    dot.classList.toggle("is-active", idx === i);
    dot.setAttribute("aria-current", idx === i ? "true" : "false");
  });
}

function setImage(s) {
  imgEl.src = s.image;
  imgEl.alt = s.imageAlt;
}

function renderSlide(index, { withFade } = { withFade: false }) {
  const i = normalizeIndex(index);
  const s = slides[i];
  currentIndex = i;
  updateTextAndChrome(i);

  if (!withFade) {
    imgEl.classList.remove("is-fading");
    setImage(s);
    return;
  }

  const FADE_MS = 350;
  imgEl.classList.add("is-fading");

  let fadeOutDone = false;
  const afterFadeOut = () => {
    if (fadeOutDone) return;
    fadeOutDone = true;
    imgEl.removeEventListener("transitionend", onFadeOut);
    setImage(s);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => imgEl.classList.remove("is-fading"));
    });
  };

  const onFadeOut = (e) => {
    if (e.propertyName !== "opacity") return;
    afterFadeOut();
  };

  imgEl.addEventListener("transitionend", onFadeOut);
  window.setTimeout(afterFadeOut, FADE_MS + 60);
}

function goToSlide(index) {
  renderSlide(index, { withFade: true });
}

function step(delta) {
  goToSlide(currentIndex + delta);
}

slides.forEach((slide, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "projects__tab";
  btn.textContent = slide.tabLabel;
  btn.setAttribute("role", "tab");
  btn.setAttribute("aria-selected", idx === 0 ? "true" : "false");
  btn.addEventListener("click", () => goToSlide(idx));
  tabsNav.appendChild(btn);
});

slides.forEach((_, idx) => {
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = "projects__dot";
  dot.setAttribute("role", "tab");
  dot.setAttribute("aria-label", `Слайд ${idx + 1}`);
  dot.setAttribute("aria-current", idx === 0 ? "true" : "false");
  dot.addEventListener("click", () => goToSlide(idx));
  dotsWrap.appendChild(dot);
});

prevBtn.addEventListener("click", () => step(-1));
nextBtn.addEventListener("click", () => step(1));

applySectionTitle();
renderSlide(0);
