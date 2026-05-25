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

const params = new URLSearchParams(window.location.search);
const currentId = params.get("id");
const current = window.BEAD_ITEMS.find((item) => item.id === currentId) || window.BEAD_ITEMS[0];
const root = document.querySelector("[data-detail]");

const attachFallback = (img, index) => {
  img.addEventListener(
    "error",
    () => {
      img.src = fallbackImages[index % fallbackImages.length];
    },
    { once: true },
  );
};

const related = window.BEAD_ITEMS.filter((item) => item.id !== current.id && item.tag === current.tag).slice(0, 3);

if (!current) {
  root.innerHTML = `
    <section class="not-found">
      <div>
        <h1>没有找到这颗古珠</h1>
        <p>请回到图录重新选择。</p>
        <a class="primary-link" href="index.html#gallery">返回古珠图录</a>
      </div>
    </section>
  `;
} else {
  root.innerHTML = `
    <section class="detail-hero">
      <div class="detail-image">
        <img src="${current.image}" alt="${current.title}">
      </div>
      <article class="detail-panel">
        <p class="eyebrow">${tagLabels[current.tag]}</p>
        <h1>${current.title}</h1>
        <p>${current.summary}</p>
        <div class="meta-grid">
          <div>
            <span>年代线索</span>
            <strong>${current.period}</strong>
          </div>
          <div>
            <span>区域线索</span>
            <strong>${current.origin}</strong>
          </div>
          <div>
            <span>主要材质</span>
            <strong>${current.material}</strong>
          </div>
          <div>
            <span>图录编号</span>
            <strong>${current.id}</strong>
          </div>
        </div>
        <a class="source-link" href="${current.source}" target="_blank" rel="noreferrer">查看图片或馆藏参考</a>
      </article>
    </section>

    <section class="detail-story">
      <p class="eyebrow">Detail Notes</p>
      <h2>文字介绍</h2>
      <p>${current.story}</p>
      <p>
        断代与真伪判断不能只依赖照片。实际鉴赏应结合来源记录、尺寸、重量、孔道显微痕、表面风化、材质检测和同类考古资料。本页作为文化展示与网站原型，适合继续接入真实藏品数据、高清微距图和后台图录管理。
      </p>
      <h2>相关古珠</h2>
      <div class="related-grid">
        ${related
          .map(
            (item, index) => `
              <a class="bead-card" href="bead.html?id=${item.id}">
                <figure>
                  <img src="${item.image}" alt="${item.title}" loading="lazy" data-related-image="${index}">
                  <figcaption>
                    <span class="type">${tagLabels[item.tag]}</span>
                    <h3>${item.title}</h3>
                    <p>${item.summary}</p>
                  </figcaption>
                </figure>
              </a>
            `,
          )
          .join("")}
      </div>
    </section>
  `;

  attachFallback(document.querySelector(".detail-image img"), 0);
  document.querySelectorAll("[data-related-image]").forEach((img, index) => attachFallback(img, index + 1));
}
