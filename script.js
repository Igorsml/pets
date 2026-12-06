const rescued = [
  ["Сакура", [["sakura-before.jpg", "До", "На улице"], ["sakura-after.jpg", "После", "Дома"]]],
  ["Сима", [["sima-before.jpg", "До"], ["sima-after.jpg", "После"]]],
  ["Дымка", [
    ["dymka-before.jpg", "До"],
    ["dymka-after-1.webp", "После 1", "Дома"],
    ["dymka-after-2.webp", "После 2", "Дома"]
  ]],
  ["Хвоя", [["khvoya-before.jpg", "До"], ["khvoya-after.jpg", "После"]]],
  ["Рыжий и чёрный котята", [
    ["vk-457271035.jpg", "До 1", "Вместе у кирпичной стены"],
    ["vk-457271036.jpg", "До 2", "Рыжий котёнок в укрытии"],
    ["vk-457271033.jpg", "После 1", "Вместе на подстилке"],
    ["vk-457271032.jpg", "После 2", "Чёрный котёнок на полотенце"],
    ["vk-457271031.jpg", "После 3", "Светлый котёнок на руках"]
  ]],
  ["Два рыжих котёнка", [
    ["vk-457270970.jpg", "До", "В укрытии вместе с ещё одной кошкой"],
    ["vk-457270972.jpg", "После"]
  ]],
  ["Спящий рыжий котёнок", "vk-457270613.jpg"],
  ["Шерри", [["Шерри.jpg", "До"], ["Шерри_вырос.jpg", "После"]]],
  ["Шарик", [["Шарик.jpg", "Шарик"], ["Шарик и Ириска.jpg", "С Ириской"]]],
  ["Честер", [["Честер_котенок.jpg", "До", "Первые дни дома"], ["Честер.jpg", "После"]]],
  ["Черныш", [
    ["Черныш (2).jpg", "До", "В переноске"],
    ["Черныш.jpg", "После 1", "Дома"],
    ["chernysh-after-2.jpg", "После 2", "Дома"]
  ]],
  ["Фантик", "Фантик.jpg"],
  ["Тори", "Тори.jpg"],
  ["Кузя", [["Стич_улица.jpg", "До", "На улице"], ["Кузя.jpg", "После"]]],
  ["Стич дома", "Стич.jpg"],
  ["Серая", "Серая.jpg"],
  ["Серая девочка", "Серая девочка.jpg"],
  ["Рыжик", "Рыжик.jpg"],
  ["Рыжий и Серый", "рыжий и серый.jpg"],
  ["Пушильда", "Пушильда.jpg"],
  ["Пух", [["Пух (2).jpg", "До"], ["Пух.jpg", "После"]]],
  ["Пирожок", "Пирожок.jpg"],
  ["Персик", "Персик.jpg"],
  ["Моника", "Моника.jpg"],
  ["Милла", "Милла.jpg"],
  ["Механик", "Механик.jpg"],
  ["Лучик", "Лучик.jpg"],
  ["Лесси", "Лесси.jpg"],
  ["Кнопка", "Кнопка.jpg"],
  ["Клавдия", "Клавдия.jpg"],
  ["Кисель", "Кисель.jpg"],
  ["Квакозябра", "Квакозябра.jpg"],
  ["Каштанчик", "Каштанчик.jpg"],
  ["Евсей", "Евсей.jpg"],
  ["Бетмен", "Бетмен.jpg"],
  ["Белла", [["bella-before.jpg", "До"], ["bella-after.jpg", "После"], ["Белла.jpg", "Ещё фото"]]],
  ["Две сестрёнки", "wXSxF8JgMFSeVI4ejehkNTkbBRy7LJi3WNgI71qhnvd54_MDAzDcSJKGcf1erpzbxDonQQREkTnwUpY-FQ-LXWgY.jpg"],
  ["Рыжий малыш", "GY_2djOPi_tUgdVduAqMR0JTbHibuWCX-XtmV9v_famo4dUXT66NUb-m2gYPaoUlcGonC5gS8W11m-1sK4yajxpF.jpg"],
  ["Трёхцветка", [["3цветка_1.jpg", "До"], ["3хцветка_2.jpg", "После", "Дома"]]]
].map(([title, files]) => ({
  title,
  photos: (typeof files === "string" ? [[files]] : files).map(([file, label = "", note = ""]) => ({
    title, label, note, src: `assets/img/pets/${file}`
  }))
}));

const diplomas = [
  ["Винни — ноузворк, класс 1", "winnie-nosework-2026.jpg", "05.12.2026", "2026", "nosework"],
  ["Майли — Petshop Run, 2 место", "2 место petshop run 2023 Майли.jpg", "2024", "2024", "petshop"],
  ["Тимми — городской класс, 2 место", "2 место улица Тимми 2023.jpg", "2023", "2023", "nosework"],
  ["Винни — послушание, 3 место", "3 место Винни послушка.jpg", "Соревнования", "unknown", "obedience"],
  ["Майли — ноузворк, класс 0", "eHxEMrBi5RlAcEHWEcaqgtD0aH1cExX79vFZ2PwwXmuAGS3AVgYbCASqKhFyMfqq6V4T2WbjgayHr5afxXsUz3Be.jpg", "2023", "2023", "nosework"],
  ["Майли — Petshop Run, 1 место", "petshop run 2023 Майли 1 место.jpg", "2023", "2023", "petshop"],
  ["Винни — первые соревнования", "Винни подлива 0 класс 1 соревы.jpg", "Класс 0", "unknown", "nosework"],
  ["Майли — класс 0", "Майли 2023 0 класс.jpg", "2024", "2024", "nosework"],
  ["Майли — класс 0, 3 место", "Ника Майли 3 место 0 класс 2024 год.jpg", "2024", "2024", "nosework"],
  ["Тимми — «Хвостатый сыщик», 2 место", "Хвостатый сищик 2 место Тимми.jpg", "Petshop × Clever Dog", "unknown", "nosework"]
].map(([title, file, note, year, category]) => ({ title, note, year, category, src: `assets/img/awards/diploms/${file}` }));

const awards = [
  ["Участник спортивного сезона", "nosework-season-2026.jpg", "2026", "2026", "nosework"],
  ["Первое участие", "0 класс 1 частие.jpg", "Класс 0", "unknown", "nosework"],
  ["Городской класс — 2 место", "2 место улица 0 класс.jpg", "Соревнования", "unknown", "nosework"],
  ["Petshop Days", "2024 petshopdays.jpg", "2024", "2024", "petshop"],
  ["Послушание — 3 место", "3 место послушка.jpg", "Бронза", "unknown", "obedience"],
  ["Поиск предметов — 3 место", "3 место предметы.jpg", "Бронза", "unknown", "nosework"],
  ["Petshop Days", "petshop days 2021.jpg", "2021", "2021", "petshop"],
  ["Petshop Days", "petshop days 2022.jpg", "2022", "2022", "petshop"],
  ["Petshop Days", "petshop days 2023.jpg", "2023", "2023", "petshop"],
  ["Petshop Days", "petshop days 2024.jpg", "2024", "2024", "petshop"]
].map(([title, file, note, year, category]) => ({ title, note, year, category, src: `assets/img/awards/medals/${file}` }));

const petPhotos = rescued.flatMap((item) => item.photos);
const categories = [["nosework", "Ноузворк"], ["petshop", "Petshop"], ["obedience", "Послушание"]];
const galleries = { rescued, diplomas, awards };
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxTitle = lightbox.querySelector("figcaption span");
const lightboxNote = lightbox.querySelector("figcaption small");
const lightboxPrev = lightbox.querySelector(".prev");
const lightboxNext = lightbox.querySelector(".next");
let activePhoto = 0;
let lightboxPhotos = [];

function imagePath(path) {
  return encodeURI(path);
}

function petCard(item) {
  const figure = document.createElement("figure");
  figure.className = "photo-card observed-card";
  figure.innerHTML = `
    <button class="photo-open" type="button" aria-label="Открыть фото: ${item.title}">
      <img alt="" loading="lazy" />
    </button>
    <figcaption><h3>${item.title}</h3><p></p></figcaption>
  `;

  const openButton = figure.querySelector(".photo-open");
  const image = openButton.querySelector("img");
  const note = figure.querySelector("figcaption p");
  const isGallery = item.photos.length > 1;
  const gallery = isGallery ? item.photos : petPhotos;
  let selectedPhoto = 0;

  const switcher = document.createElement("div");
  switcher.className = "photo-switcher";
  switcher.setAttribute("role", "group");
  switcher.setAttribute("aria-label", `Фото: ${item.title}`);

  function selectPhoto(photoIndex) {
    selectedPhoto = photoIndex;
    const photo = item.photos[photoIndex];
    image.src = imagePath(photo.src);
    note.textContent = isGallery ? photo.note : [photo.label, photo.note].filter(Boolean).join(" · ");
    openButton.setAttribute("aria-label", `Открыть фото: ${[item.title, photo.label].filter(Boolean).join(" — ")}`);
    Array.from(switcher.children).forEach((button, buttonIndex) => {
      button.setAttribute("aria-pressed", String(buttonIndex === photoIndex));
    });
  }

  if (isGallery) {
    item.photos.forEach((photo, photoIndex) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = photo.label;
      button.addEventListener("click", () => selectPhoto(photoIndex));
      switcher.append(button);
    });
    figure.querySelector("figcaption").before(switcher);
  }

  openButton.addEventListener("click", () => {
    openPhoto(isGallery ? selectedPhoto : petPhotos.indexOf(item.photos[0]), gallery);
  });
  selectPhoto(0);
  return figure;
}

function documentCard(item, type, open) {
  const figure = document.createElement("figure");
  figure.className = type === "diploma" ? "document-card reveal" : "award-card reveal";
  figure.tabIndex = 0;
  figure.setAttribute("role", "button");
  figure.setAttribute("aria-label", `Открыть фото: ${item.title}`);
  figure.innerHTML = `
    <div class="image-wrap"><img src="${imagePath(item.src)}" alt="${item.title}" loading="lazy" /></div>
    <figcaption><h3>${item.title}</h3><small>${item.note}</small></figcaption>
  `;
  figure.addEventListener("click", open);
  figure.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  });
  return figure;
}

function createFilter(container, options, onChange) {
  const buttons = options.map(([value, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-pressed", String(value === "all"));
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      onChange(value);
    });
    return button;
  });
  container.append(...buttons);
}

function renderAwards(root, items, type) {
  let selectedCategory = "all";
  let selectedYear = "all";
  let visiblePhotos = [];
  const container = root.querySelector(".award-groups");
  const empty = root.querySelector(".filter-empty");
  const groups = categories.filter(([category]) => items.some((item) => item.category === category))
    .map(([category, label]) => {
      const section = document.createElement("section");
      section.className = "award-group";
      section.innerHTML = `<h2>${label}</h2><div class="${type === "diploma" ? "document-grid" : "award-grid"}"></div>`;
      const grid = section.querySelector("div");
      const entries = items.filter((item) => item.category === category).map((item) => {
        const card = documentCard(item, type, () => openPhoto(visiblePhotos.indexOf(item), visiblePhotos));
        grid.append(card);
        return { item, card };
      });
      container.append(section);
      return { category, label, section, entries };
    });

  function applyFilters() {
    visiblePhotos = [];
    groups.forEach(({ category, section, entries }) => {
      const categoryMatches = selectedCategory === "all" || category === selectedCategory;
      entries.forEach(({ item, card }) => {
        card.hidden = !categoryMatches || (selectedYear !== "all" && item.year !== selectedYear);
        if (!card.hidden) visiblePhotos.push(item);
      });
      section.hidden = entries.every(({ card }) => card.hidden);
    });
    empty.hidden = visiblePhotos.length > 0;
  }

  const years = [...new Set(items.map((item) => item.year))].sort().reverse();
  const yearOptions = years.filter((year) => year !== "unknown").map((year) => [year, year]);
  if (years.includes("unknown")) yearOptions.push(["unknown", "Без года"]);
  createFilter(root.querySelector("[data-category-filter]"), [["all", "Все типы"], ...groups.map(({ category, label }) => [category, label])], (value) => {
    selectedCategory = value;
    applyFilters();
  });
  createFilter(root.querySelector("[data-year-filter]"), [["all", "Все годы"], ...yearOptions], (value) => {
    selectedYear = value;
    applyFilters();
  });
  applyFilters();
}

document.querySelectorAll("[data-gallery-count]").forEach((count) => {
  count.textContent = galleries[count.dataset.galleryCount].length;
});

const page = document.querySelector("[data-gallery]");
const galleryKey = page.dataset.gallery;
if (galleryKey === "rescued") {
  const grid = page.querySelector(".pet-grid");
  rescued.forEach((item) => grid.append(petCard(item)));
} else {
  renderAwards(page, galleries[galleryKey], galleryKey === "diplomas" ? "diploma" : "award");
}

function showPhoto(index) {
  activePhoto = (index + lightboxPhotos.length) % lightboxPhotos.length;
  const item = lightboxPhotos[activePhoto];
  lightboxImage.src = imagePath(item.src);
  lightboxImage.alt = item.title;
  lightboxTitle.textContent = [item.title, item.label].filter(Boolean).join(" — ");
  lightboxNote.textContent = item.note;
}

function openPhoto(index, photos) {
  lightboxPhotos = photos;
  lightboxPrev.hidden = photos.length < 2;
  lightboxNext.hidden = photos.length < 2;
  showPhoto(index);
  lightbox.showModal();
  document.body.classList.add("modal-open");
}

document.addEventListener("keydown", (event) => {
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
  if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightboxPrev.addEventListener("click", () => showPhoto(activePhoto - 1));
lightboxNext.addEventListener("click", () => showPhoto(activePhoto + 1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("close", () => document.body.classList.remove("modal-open"));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
      window.setTimeout(() => {
        entry.target.style.transitionDelay = "0ms";
      }, 800);
    }
  });
}, { rootMargin: "0px 0px -8%", threshold: .08 });

document.querySelectorAll(".reveal, .observed-card").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 6, 5) * 45}ms`;
  revealObserver.observe(element);
});
