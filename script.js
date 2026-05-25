const fallbackImages = [
  "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80",
];

const tagLabels = {
  glass: "玻璃珠",
  stone: "石质珠",
  etched: "蚀花珠",
  trade: "贸易珠",
};

const attachFallback = (img, index) => {
  img.addEventListener(
    "error",
    () => {
      img.src = fallbackImages[index % fallbackImages.length];
    },
    { once: true },
  );
};

const renderCarousel = () => {
  const track = document.querySelector("[data-carousel-track]");
  const dots = document.querySelector("[data-carousel-dots]");
  const prev = document.querySelector("[data-prev]");
  const next = document.querySelector("[data-next]");
  if (!track || !dots || !prev || !next) return;

  let active = 0;
  const slides = window.CAROUSEL_ITEMS.map((item, index) => {
    const slide = document.createElement("a");
    slide.className = `carousel-slide${index === 0 ? " is-active" : ""}`;
    slide.href = `bead.html?id=${item.id}`;
    slide.innerHTML = `
      <img src="${item.image}" alt="${item.title}" loading="${index === 0 ? "eager" : "lazy"}">
      <span class="carousel-caption">
        <strong>${item.title}</strong>
        <span>${item.summary}</span>
      </span>
    `;
    attachFallback(slide.querySelector("img"), index);
    track.appendChild(slide);
    return slide;
  });

  const dotButtons = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = index === 0 ? "is-active" : "";
    dot.setAttribute("aria-label", `切换到第 ${index + 1} 张`);
    dot.addEventListener("click", () => setActive(index));
    dots.appendChild(dot);
    return dot;
  });

  const setActive = (index) => {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => slide.classList.toggle("is-active", slideIndex === active));
    dotButtons.forEach((dot, dotIndex) => dot.classList.toggle("is-active", dotIndex === active));
  };

  prev.addEventListener("click", () => setActive(active - 1));
  next.addEventListener("click", () => setActive(active + 1));
  window.setInterval(() => setActive(active + 1), 5200);
};

const renderGallery = () => {
  const gallery = document.querySelector("[data-gallery]");
  if (!gallery) return;

  const draw = (filter = "all") => {
    gallery.innerHTML = "";
    window.BEAD_ITEMS.filter((item) => filter === "all" || item.tag === filter).forEach((item, index) => {
      const card = document.createElement("a");
      card.className = "bead-card";
      card.href = `bead.html?id=${item.id}`;
      card.innerHTML = `
        <figure>
          <img src="${item.image}" alt="${item.title}" loading="lazy">
          <figcaption>
            <span class="type">${tagLabels[item.tag]}</span>
            <h3>${item.title}</h3>
            <p>${item.summary}</p>
          </figcaption>
        </figure>
      `;
      attachFallback(card.querySelector("img"), index);
      gallery.appendChild(card);
    });
  };

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      draw(button.dataset.filter);
    });
  });

  draw();
};

renderCarousel();
renderGallery();
