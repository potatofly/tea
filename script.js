function makeCover(title, colorA, colorB) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 900'>
  <defs>
    <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0%' stop-color='${colorA}'/>
      <stop offset='100%' stop-color='${colorB}'/>
    </linearGradient>
  </defs>
  <rect width='1200' height='900' fill='url(#g)'/>
  <circle cx='980' cy='170' r='140' fill='rgba(255,255,255,.22)'/>
  <circle cx='250' cy='760' r='180' fill='rgba(255,255,255,.18)'/>
  <text x='80' y='470' fill='white' font-size='96' font-weight='700' font-family='Arial, sans-serif'>${title}</text>
  <text x='86' y='560' fill='rgba(255,255,255,.92)' font-size='44' font-family='Arial, sans-serif'>Tea Product</text>
</svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function makeGallery(title, palette) {
  return palette.map((colors, idx) => makeCover(`${title} ${idx + 1}`, colors[0], colors[1]));
}

const products = [
  {
    id: 1,
    name: "明前龙井",
    price: "¥128 / 50g",
    category: "green",
    categoryLabel: "绿茶",
    desc: "豆香明显，汤色清亮，适合日常清饮。",
    image: makeCover("明前龙井", "#5fa76f", "#355f47"),
    images: makeGallery("明前龙井", [
      ["#5fa76f", "#355f47"],
      ["#7bbd8a", "#487d5e"],
      ["#90ca9b", "#4a8f63"],
      ["#a3d7ae", "#5a9b73"],
    ]),
  },
  {
    id: 2,
    name: "祁门红茶",
    price: "¥98 / 50g",
    category: "black",
    categoryLabel: "红茶",
    desc: "花果香突出，口感柔和，冷热泡都合适。",
    image: makeCover("祁门红茶", "#bf6c44", "#723b2a"),
    images: makeGallery("祁门红茶", [
      ["#bf6c44", "#723b2a"],
      ["#c97f55", "#8a4c31"],
      ["#d39466", "#945136"],
      ["#d99f77", "#a46147"],
    ]),
  },
  {
    id: 3,
    name: "凤凰单丛",
    price: "¥158 / 50g",
    category: "oolong",
    categoryLabel: "乌龙茶",
    desc: "高香型乌龙，回甘持久，耐泡度高。",
    image: makeCover("凤凰单丛", "#c79b4e", "#7f5a2d"),
    images: makeGallery("凤凰单丛", [
      ["#c79b4e", "#7f5a2d"],
      ["#d3ae61", "#916536"],
      ["#dbbd74", "#9d7345"],
      ["#e0c786", "#a67e4f"],
    ]),
  },
  {
    id: 4,
    name: "碧螺春",
    price: "¥118 / 50g",
    category: "green",
    categoryLabel: "绿茶",
    desc: "芽叶细嫩，香气清鲜，入口甘醇。",
    image: makeCover("碧螺春", "#6eb88a", "#3f7d5a"),
    images: makeGallery("碧螺春", [
      ["#6eb88a", "#3f7d5a"],
      ["#7ac496", "#4b8d68"],
      ["#8dcda5", "#5d9672"],
      ["#9fd7b4", "#67a081"],
    ]),
  },
  {
    id: 5,
    name: "正山小种",
    price: "¥108 / 50g",
    category: "black",
    categoryLabel: "红茶",
    desc: "松烟香细腻，滋味醇厚，适合秋冬。",
    image: makeCover("正山小种", "#a65038", "#65312a"),
    images: makeGallery("正山小种", [
      ["#a65038", "#65312a"],
      ["#b3654a", "#763f34"],
      ["#c0785c", "#854f43"],
      ["#cb876d", "#956053"],
    ]),
  },
  {
    id: 6,
    name: "铁观音",
    price: "¥136 / 50g",
    category: "oolong",
    categoryLabel: "乌龙茶",
    desc: "兰花香明显，汤感饱满，回甘快。",
    image: makeCover("铁观音", "#739f58", "#465f31"),
    images: makeGallery("铁观音", [
      ["#739f58", "#465f31"],
      ["#84ad68", "#54703f"],
      ["#90b776", "#607e4a"],
      ["#9dc285", "#6f8f58"],
    ]),
  },
];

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
    node.querySelector(".card-image").src = item.image;
    node.querySelector(".card-image").alt = item.name;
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
  mainImage.src = activeProduct.images[activeIndex];
  mainImage.alt = `${activeProduct.name} 图 ${activeIndex + 1}`;
  thumbs.querySelectorAll(".gallery-thumb").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === activeIndex);
  });
}

function openGallery(product, index) {
  activeProduct = product;
  galleryTitle.textContent = product.name;
  thumbs.innerHTML = "";
  product.images.forEach((src, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-thumb";
    const img = document.createElement("img");
    img.src = src;
    img.alt = `${product.name} 缩略图 ${idx + 1}`;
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
