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

const products = [
  {
    id: 1,
    name: "明前龙井",
    price: "¥128 / 50g",
    category: "green",
    categoryLabel: "绿茶",
    desc: "豆香明显，汤色清亮，适合日常清饮。",
    image: makeCover("明前龙井", "#5fa76f", "#355f47"),
  },
  {
    id: 2,
    name: "祁门红茶",
    price: "¥98 / 50g",
    category: "black",
    categoryLabel: "红茶",
    desc: "花果香突出，口感柔和，冷热泡都合适。",
    image: makeCover("祁门红茶", "#bf6c44", "#723b2a"),
  },
  {
    id: 3,
    name: "凤凰单丛",
    price: "¥158 / 50g",
    category: "oolong",
    categoryLabel: "乌龙茶",
    desc: "高香型乌龙，回甘持久，耐泡度高。",
    image: makeCover("凤凰单丛", "#c79b4e", "#7f5a2d"),
  },
  {
    id: 4,
    name: "碧螺春",
    price: "¥118 / 50g",
    category: "green",
    categoryLabel: "绿茶",
    desc: "芽叶细嫩，香气清鲜，入口甘醇。",
    image: makeCover("碧螺春", "#6eb88a", "#3f7d5a"),
  },
  {
    id: 5,
    name: "正山小种",
    price: "¥108 / 50g",
    category: "black",
    categoryLabel: "红茶",
    desc: "松烟香细腻，滋味醇厚，适合秋冬。",
    image: makeCover("正山小种", "#a65038", "#65312a"),
  },
  {
    id: 6,
    name: "铁观音",
    price: "¥136 / 50g",
    category: "oolong",
    categoryLabel: "乌龙茶",
    desc: "兰花香明显，汤感饱满，回甘快。",
    image: makeCover("铁观音", "#739f58", "#465f31"),
  },
];

const grid = document.querySelector("#products");
const chips = document.querySelectorAll(".chip");
const tpl = document.querySelector("#card-template");

function render(list) {
  grid.innerHTML = "";

  list.forEach((item) => {
    const node = tpl.content.cloneNode(true);
    node.querySelector(".card-image").src = item.image;
    node.querySelector(".card-image").alt = item.name;
    node.querySelector(".card-title").textContent = item.name;
    node.querySelector(".card-price").textContent = item.price;
    node.querySelector(".card-desc").textContent = item.desc;
    node.querySelector(".card-category").textContent = item.categoryLabel;
    grid.appendChild(node);
  });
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

render(products);
