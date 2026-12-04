const rescued = [
  ["Рыжий котёнок в укрытии", "vk-457271036.jpg"],
  ["Два котёнка у кирпичной стены", "vk-457271035.jpg"],
  ["Рыжий и чёрный котята на подстилке", "vk-457271033.jpg"],
  ["Чёрный котёнок на полотенце", "vk-457271032.jpg"],
  ["Светлый котёнок на руках", "vk-457271031.jpg"],
  ["Два рыжих котёнка", "vk-457270972.jpg"],
  ["Три котёнка в укрытии", "vk-457270970.jpg"],
  ["Спящий рыжий котёнок", "vk-457270613.jpg"],
  ["Шерри", "Шерри.jpg"],
  ["Шерри выросла", "Шерри_вырос.jpg"],
  ["Шарик", "Шарик.jpg"],
  ["Шарик и Ириска", "Шарик и Ириска.jpg"],
  ["Честер", "Честер_котенок.jpg", "Первые дни дома"],
  ["Честер вырос", "Честер.jpg"],
  ["Черныш", "Черныш.jpg"],
  ["Черныш дома", "Черныш (2).jpg"],
  ["Фантик", "Фантик.jpg"],
  ["Тори", "Тори.jpg"],
  ["Кузя  на улице", "Стич_улица.jpg", "До спасения"],
  ["Стич дома", "Стич.jpg", ""],
  ["Серая", "Серая.jpg"],
  ["Серая девочка", "Серая девочка.jpg"],
  ["Рыжик", "Рыжик.jpg"],
  ["Рыжий и Серый", "рыжий и серый.jpg"],
  ["Пушильда", "Пушильда.jpg"],
  ["Пух", "Пух.jpg"],
  ["Пух дома", "Пух (2).jpg"],
  ["Пирожок", "Пирожок.jpg"],
  ["Персик", "Персик.jpg"],
  ["Моника", "Моника.jpg"],
  ["Милла", "Милла.jpg"],
  ["Механик", "Механик.jpg"],
  ["Лучик", "Лучик.jpg"],
  ["Лесси", "Лесси.jpg"],
  ["Кузя", "Кузя.jpg"],
  ["Кнопка", "Кнопка.jpg"],
  ["Клавдия", "Клавдия.jpg"],
  ["Кисель", "Кисель.jpg"],
  ["Квакозябра", "Квакозябра.jpg"],
  ["Каштанчик", "Каштанчик.jpg"],
  ["Евсей", "Евсей.jpg"],
  ["Бетмен", "Бетмен.jpg"],
  ["Белла", "Белла.jpg"],
  ["Две сестрёнки", "wXSxF8JgMFSeVI4ejehkNTkbBRy7LJi3WNgI71qhnvd54_MDAzDcSJKGcf1erpzbxDonQQREkTnwUpY-FQ-LXWgY.jpg"],
  ["Рыжий малыш", "GY_2djOPi_tUgdVduAqMR0JTbHibuWCX-XtmV9v_famo4dUXT66NUb-m2gYPaoUlcGonC5gS8W11m-1sK4yajxpF.jpg"],
  ["Трёхцветка", "3цветка_1.jpg"],
  ["Трёхцветка дома", "3хцветка_2.jpg"]
].map(([title, file, note = ""]) => ({ title, note, src: `assets/img/pets/${file}` }));

const diplomas = [
  ["Майли — Petshop Run, 2 место", "2 место petshop run 2023 Майли.jpg", "2023", "2023"],
  ["Тимми — городской класс, 2 место", "2 место улица Тимми 2023.jpg", "2023", "2023"],
  ["Винни — послушание, 3 место", "3 место Винни послушка.jpg", "Соревнования", "unknown"],
  ["Майли — Nosework, класс 0", "eHxEMrBi5RlAcEHWEcaqgtD0aH1cExX79vFZ2PwwXmuAGS3AVgYbCASqKhFyMfqq6V4T2WbjgayHr5afxXsUz3Be.jpg", "2023", "2023"],
  ["Майли — Petshop Run, 1 место", "petshop run 2023 Майли 1 место.jpg", "2023", "2023"],
  ["Винни — первые соревнования", "Винни подлива 0 класс 1 соревы.jpg", "Класс 0", "unknown"],
  ["Майли — класс 0", "Майли 2023 0 класс.jpg", "2023", "2023"],
  ["Майли — класс 0, 3 место", "Ника Майли 3 место 0 класс 2024 год.jpg", "2024", "2024"],
  ["Тимми — «Хвостатый сыщик», 2 место", "Хвостатый сищик 2 место Тимми.jpg", "Nosework", "unknown"]
].map(([title, file, note, year]) => ({ title, note, year, src: `assets/img/awards/diploms/${file}` }));

const awards = [
  ["Первое участие", "0 класс 1 частие.jpg", "Класс 0", "unknown"],
  ["Городской класс — 2 место", "2 место улица 0 класс.jpg", "Соревнования", "unknown"],
  ["Petshop Days", "2024 petshopdays.jpg", "2024", "2024"],
  ["Послушание — 3 место", "3 место послушка.jpg", "Бронза", "unknown"],
  ["Поиск предметов — 3 место", "3 место предметы.jpg", "Бронза", "unknown"],
  ["Petshop Days", "petshop days 2021.jpg", "2021", "2021"],
  ["Petshop Days", "petshop days 2022.jpg", "2022", "2022"],
  ["Petshop Days", "petshop days 2023.jpg", "2023", "2023"],
  ["Petshop Days", "petshop days 2024.jpg", "2024", "2024"]
].map(([title, file, note, year]) => ({ title, note, year, src: `assets/img/awards/medals/${file}` }));

const allPhotos = [...rescued, ...diplomas, ...awards];
const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxTitle = lightbox.querySelector("figcaption span");
const lightboxNote = lightbox.querySelector("figcaption small");
let activePhoto = 0;

function imagePath(path) {
  return encodeURI(path);
}

function petCard(item, index) {
  const figure = document.createElement("figure");
  figure.className = "photo-card observed-card";
  figure.tabIndex = 0;
  figure.dataset.photoIndex = index;
  figure.setAttribute("aria-label", `Открыть фото: ${item.title}`);
  figure.innerHTML = `
    <img src="${imagePath(item.src)}" alt="${item.title}" loading="lazy" />
    <span class="card-index">${String(index + 1).padStart(2, "0")}</span>
    <figcaption><h3>${item.title}</h3><p>${item.note}</p></figcaption>
  `;
  return figure;
}

function documentCard(item, globalIndex, type) {
  const figure = document.createElement("figure");
  figure.className = type === "diploma" ? "document-card reveal" : "award-card reveal";
  figure.tabIndex = 0;
  figure.dataset.photoIndex = globalIndex;
  figure.dataset.year = item.year;
  figure.setAttribute("aria-label", `Открыть фото: ${item.title}`);
  figure.innerHTML = `
    <div class="image-wrap"><img src="${imagePath(item.src)}" alt="${item.title}" loading="lazy" /></div>
    <figcaption><h3>${item.title}</h3><small>${item.note}</small></figcaption>
  `;
  return figure;
}

const rescuedGrid = document.querySelector("#rescued-grid");
document.querySelector("#rescued-count").textContent = rescued.length;
rescued.forEach((item, index) => rescuedGrid.append(petCard(item, index)));

const diplomasGrid = document.querySelector("#diplomas-grid");
diplomas.forEach((item, index) => diplomasGrid.append(documentCard(item, rescued.length + index, "diploma")));

const awardsGrid = document.querySelector("#awards-grid");
awards.forEach((item, index) => awardsGrid.append(documentCard(item, rescued.length + diplomas.length + index, "award")));

function createYearFilter(containerId, grid, items) {
  const container = document.querySelector(containerId);
  const years = [...new Set(items.map((item) => item.year).filter((year) => year !== "unknown"))].sort().reverse();
  const filters = ["all", ...years, "unknown"];

  filters.forEach((year) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.year = year;
    button.textContent = year === "all" ? "Все" : year === "unknown" ? "Без года" : year;
    button.classList.toggle("active", year === "all");
    button.setAttribute("aria-pressed", String(year === "all"));
    button.addEventListener("click", () => {
      container.querySelectorAll("button").forEach((item) => {
        const isActive = item === button;
        item.classList.toggle("active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      [...grid.children].forEach((card) => {
        card.hidden = year !== "all" && card.dataset.year !== year;
      });
    });
    container.append(button);
  });
}

createYearFilter("#diplomas-filter", diplomasGrid, diplomas);
createYearFilter("#awards-filter", awardsGrid, awards);

function showPhoto(index) {
  activePhoto = (index + allPhotos.length) % allPhotos.length;
  const item = allPhotos[activePhoto];
  lightboxImage.src = imagePath(item.src);
  lightboxImage.alt = item.title;
  lightboxTitle.textContent = item.title;
  lightboxNote.textContent = item.note;
}

function openPhoto(index) {
  showPhoto(index);
  lightbox.showModal();
  document.body.classList.add("modal-open");
}

document.addEventListener("click", (event) => {
  const card = event.target.closest("[data-photo-index]");
  if (card) openPhoto(Number(card.dataset.photoIndex));
});

document.addEventListener("keydown", (event) => {
  const card = event.target.closest?.("[data-photo-index]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openPhoto(Number(card.dataset.photoIndex));
  }
  if (!lightbox.open) return;
  if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
  if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
});

lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".prev").addEventListener("click", () => showPhoto(activePhoto - 1));
lightbox.querySelector(".next").addEventListener("click", () => showPhoto(activePhoto + 1));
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

const navLinks = [...document.querySelectorAll("nav a")];
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => link.classList.toggle("active", link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: "-25% 0px -60%", threshold: 0 });

document.querySelectorAll("#rescued, #diplomas, #awards").forEach((section) => sectionObserver.observe(section));
