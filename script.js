const IMAGE_INDEXES = [1, 2, 3, 4];
const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "svg"];
const FALLBACK_IMAGE =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 900'>
  <rect width='1200' height='900' fill='#e9e3d8'/>
  <text x='80' y='450' fill='#4f4a44' font-size='70' font-family='Arial, sans-serif'>Image Missing</text>
  <text x='80' y='530' fill='#6e665e' font-size='36' font-family='Arial, sans-serif'>Please replace product images in assets/products</text>
</svg>`);

function buildImageCandidates(folder, index) {
  return IMAGE_EXTENSIONS.map((ext) => `./assets/products/${folder}/${index}.${ext}`);
}

function buildGallery(folder) {
  return IMAGE_INDEXES.map((index) => buildImageCandidates(folder, index));
}

function applyImageWithFallback(imgElement, candidates, alt) {
  let cursor = 0;
  imgElement.alt = alt;

  const tryNext = () => {
    if (cursor >= candidates.length) {
      imgElement.onerror = null;
      imgElement.src = FALLBACK_IMAGE;
      return;
    }
    imgElement.src = candidates[cursor];
    cursor += 1;
  };

  imgElement.onerror = tryNext;
  tryNext();
}

const products = [
  {
    id: 1,
    folder: "longjing",
    name: "明前龙井",
    price: "¥128 / 50g",
    category: "green",
    categoryLabel: "绿茶",
    desc: "豆香明显，汤色清亮，适合日常清饮。",
  },
  {
    id: 2,
    folder: "qimen",
    name: "祁门红茶",
    price: "¥98 / 50g",
    category: "black",
    categoryLabel: "红茶",
    desc: "花果香突出，口感柔和，冷热泡都合适。",
  },
  {
    id: 3,
    folder: "dancong",
    name: "凤凰单丛",
    price: "¥158 / 50g",
    category: "oolong",
    categoryLabel: "乌龙茶",
    desc: "高香型乌龙，回甘持久，耐泡度高。",
  },
  {
    id: 4,
    folder: "biluochun",
    name: "碧螺春",
    price: "¥118 / 50g",
    category: "green",
    categoryLabel: "绿茶",
    desc: "芽叶细嫩，香气清鲜，入口甘醇。",
  },
  {
    id: 5,
    folder: "lapsang",
    name: "正山小种",
    price: "¥108 / 50g",
    category: "black",
    categoryLabel: "红茶",
    desc: "松烟香细腻，滋味醇厚，适合秋冬。",
  },
  {
    id: 6,
    folder: "tieguanyin",
    name: "铁观音",
    price: "¥136 / 50g",
    category: "oolong",
    categoryLabel: "乌龙茶",
    desc: "兰花香明显，汤感饱满，回甘快。",
  },
].map((product) => ({
  ...product,
  images: buildGallery(product.folder),
}));

const grid = document.querySelector("#products");
const chips = document.querySelectorAll(".chip");
const tpl = document.querySelector("#card-template");
const modal = document.querySelector("#gallery-modal");
const mainImage = modal.querySelector(".gallery-main-image");
const galleryTitle = modal.querySelector(".gallery-title");
const thumbs = modal.querySelector(".gallery-thumbs");
const closeBtn = modal.querySelector(".gallery-close");
const navButtons = modal.querySelectorAll(".gallery-nav");

let activeProduct = null;
let activeIndex = 0;

function render(list) {
  grid.innerHTML = "";

  list.forEach((item) => {
    const node = tpl.content.cloneNode(true);
    const card = node.querySelector(".card");
    const cardImage = node.querySelector(".card-image");

    applyImageWithFallback(cardImage, item.images[0], item.name);
    node.querySelector(".card-title").textContent = item.name;
    node.querySelector(".card-price").textContent = item.price;
    node.querySelector(".card-desc").textContent = item.desc;
    node.querySelector(".card-category").textContent = item.categoryLabel;

    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `查看${item.name}的详细图片`);
    card.addEventListener("click", () => openGallery(item, 0));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openGallery(item, 0);
      }
    });

    grid.appendChild(node);
  });
}

function setActiveImage(index) {
  if (!activeProduct) return;
  const total = activeProduct.images.length;
  activeIndex = (index + total) % total;
  applyImageWithFallback(
    mainImage,
    activeProduct.images[activeIndex],
    `${activeProduct.name} 图 ${activeIndex + 1}`,
  );

  thumbs.querySelectorAll(".gallery-thumb").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === activeIndex);
  });
}

function openGallery(product, index) {
  activeProduct = product;
  galleryTitle.textContent = product.name;
  thumbs.innerHTML = "";

  product.images.forEach((candidates, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-thumb";

    const img = document.createElement("img");
    applyImageWithFallback(img, candidates, `${product.name} 缩略图 ${idx + 1}`);

    btn.appendChild(img);
    btn.addEventListener("click", () => setActiveImage(idx));
    thumbs.appendChild(btn);
  });

  setActiveImage(index);
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeGallery() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((n) => n.classList.remove("active"));
    chip.classList.add("active");

    const filter = chip.dataset.filter;
    if (filter === "all") {
      render(products);
      return;
    }
    render(products.filter((item) => item.category === filter));
  });
});

closeBtn.addEventListener("click", closeGallery);

modal.addEventListener("click", (event) => {
  if (event.target === modal) closeGallery();
});

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const direction = button.dataset.nav === "next" ? 1 : -1;
    setActiveImage(activeIndex + direction);
  });
});

document.addEventListener("keydown", (event) => {
  if (!modal.classList.contains("show")) return;
  if (event.key === "Escape") closeGallery();
  if (event.key === "ArrowRight") setActiveImage(activeIndex + 1);
  if (event.key === "ArrowLeft") setActiveImage(activeIndex - 1);
});

render(products);
