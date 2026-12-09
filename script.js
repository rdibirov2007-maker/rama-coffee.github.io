
const products = [
  {id:1,name:"Эспрессо",category:"coffee",type:"Горячий кофе",description:"Насыщенный эспрессо с плотной кремовой пенкой.",price:150,photo:"photo-1510707577719-ae7c14805e3a"},
  {id:2,name:"Американо",category:"coffee",type:"Горячий кофе",description:"Классический кофе с мягким и глубоким вкусом.",price:190,photo:"photo-1495474472287-4d71bcdd2085"},
  {id:3,name:"Капучино",category:"coffee",type:"Горячий кофе",description:"Эспрессо, нежное молоко и воздушная пенка.",price:250,photo:"photo-1570968915860-54d5c301fa9f"},
  {id:4,name:"Латте",category:"coffee",type:"Горячий кофе",description:"Мягкий молочный кофе для уютного настроения.",price:280,photo:"photo-1461023058943-07fcbe16d735"},
  {id:5,name:"Флэт уайт",category:"coffee",type:"Горячий кофе",description:"Двойной эспрессо с бархатистым молоком.",price:280,photo:"photo-1442512595331-e89e73853f31"},
  {id:6,name:"Мокка",category:"coffee",type:"Горячий кофе",description:"Кофе, шоколад и нежная молочная текстура.",price:320,photo:"https://images.pexels.com/photos/14704656/pexels-photo-14704656.jpeg?auto=compress&dpr=1&h=750&w=1260"},
  {id:7,name:"Карамельный латте",category:"coffee",type:"Горячий кофе",description:"Латте с нежным карамельным вкусом.",price:330,photo:"photo-1461023058943-07fcbe16d735"},
  {id:8,name:"Ванильный латте",category:"coffee",type:"Горячий кофе",description:"Молочный кофе с ароматной ванилью.",price:330,photo:"photo-1570968915860-54d5c301fa9f"},
  {id:9,name:"Айс-латте",category:"cold",type:"Холодный напиток",description:"Освежающий латте со льдом.",price:300,photo:"photo-1517701604599-bb29b565090c"},
  {id:10,name:"Айс-американо",category:"cold",type:"Холодный напиток",description:"Крепкий кофе со льдом и прохладной водой.",price:230,photo:"photo-1517701604599-bb29b565090c"},
  {id:11,name:"Матча со льдом",category:"cold",type:"Холодный напиток",description:"Матча с молоком и кубиками льда.",price:350,photo:"photo-1515823064-d6e0c04616a7"},
  {id:12,name:"Клубничная матча",category:"cold",type:"Холодный напиток",description:"Матча, клубника и нежное молоко.",price:390,photo:"photo-1515823064-d6e0c04616a7"},
  {id:13,name:"Колд брю",category:"cold",type:"Холодный напиток",description:"Кофе холодного заваривания с мягким вкусом.",price:300,photo:"photo-1461023058943-07fcbe16d735"},
  {id:14,name:"Шоколадный фраппе",category:"cold",type:"Холодный напиток",description:"Холодный шоколадный кофейный напиток.",price:350,photo:"photo-1572490122747-3968b75cc699"},
  {id:15,name:"Персиковый чай со льдом",category:"tea",type:"Холодный чай",description:"Освежающий чай с ароматом спелого персика.",price:250,photo:"photo-1556679343-c7306c1976bc"},
  {id:16,name:"Матча латте",category:"tea",type:"Горячий чай",description:"Японская матча с нежным молоком.",price:320,photo:"photo-1515823064-d6e0c04616a7"},
  {id:17,name:"Эрл Грей",category:"tea",type:"Горячий чай",description:"Чёрный чай с ароматом бергамота.",price:220,photo:"photo-1544787219-7f47ccb76574"},
  {id:18,name:"Ягодный чай",category:"tea",type:"Горячий чай",description:"Ягодный чай с насыщенным фруктовым вкусом.",price:260,photo:"photo-1576092768241-dec231879fc3"},
  {id:19,name:"Шоколадный торт",category:"dessert",type:"Десерт",description:"Шоколадный торт с нежным кремом.",price:350,photo:"photo-1578985545062-69928b1d9587"},
  {id:20,name:"Чизкейк",category:"dessert",type:"Десерт",description:"Классический сливочный чизкейк.",price:330,photo:"photo-1533134242443-d4fd215305ad"},
  {id:21,name:"Тирамису",category:"dessert",type:"Десерт",description:"Итальянский десерт с маскарпоне и кофе.",price:320,photo:"photo-1571877227200-a0d98ea607e9"},
  {id:22,name:"Шоколадный фондан",category:"dessert",type:"Тёплый десерт",description:"Тёплый шоколадный фондан с жидкой начинкой.",price:380,photo:"photo-1606313564200-e75d5e30476c"},
  {id:23,name:"Круассан",category:"dessert",type:"Выпечка",description:"Свежий слоёный круассан с хрустящей корочкой.",price:220,photo:"photo-1555507036-ab1f4038808a"},
  {id:24,name:"Фисташковый торт",category:"dessert",type:"Десерт",description:"Нежный фисташковый крем и воздушный бисквит.",price:390,photo:"photo-1578985545062-69928b1d9587"},
  {id:25,name:"Булочка с корицей",category:"dessert",type:"Выпечка",description:"Мягкая булочка с корицей и сладкой глазурью.",price:260,photo:"photo-1509365465985-25d11c17e812"},
  {id:26,name:"Макаруны",category:"dessert",type:"Десерт",description:"Французские миндальные пирожные.",price:300,photo:"photo-1569864358642-9d1684040f43"},
  {id:27,name:"Брауни",category:"dessert",type:"Десерт",description:"Плотный шоколадный брауни с орехами.",price:280,photo:"photo-1606313564200-e75d5e30476c"},
  {id:28,name:"Морковный торт",category:"dessert",type:"Десерт",description:"Морковный бисквит с нежным сливочным кремом.",price:320,photo:"photo-1621303837174-89787a7d4729"},
  {id:29,name:"Черничный маффин",category:"dessert",type:"Выпечка",description:"Воздушный маффин с сочной черникой.",price:220,photo:"photo-1607958996333-41aef7caefaa"},
  {id:30,name:"Вафли",category:"dessert",type:"Десерт",description:"Золотистые вафли с ягодами и сладким соусом.",price:350,photo:"photo-1562376552-0d160a2f238d"},
  {id:31,name:"Раф RAMA",category:"coffee",type:"Фирменный кофе",description:"Фирменный раф с нежным сливочным вкусом и ванилью.",price:350,photo:"photo-1461023058943-07fcbe16d735"},
  {id:32,name:"Латте с халвой",category:"coffee",type:"Фирменный кофе",description:"Авторский латте с восточными нотками халвы.",price:330,photo:"photo-1570968915860-54d5c301fa9f"},
  {id:33,name:"Раф с урбечем",category:"coffee",type:"Фирменный кофе",description:"Нежный сливочный раф с ореховым урбечем.",price:380,photo:"photo-1442512595331-e89e73853f31"},
  {id:34,name:"Бабл-ти классический",category:"bubble",type:"Холодный напиток",description:"Молочный чай с нежными шариками тапиоки и льдом.",price:320,photo:"https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/recipe_pics_v2/medium/classic_bubble_milk_tea.jpg"},
  {id:35,name:"Клубничный бабл-ти",category:"bubble",type:"Холодный напиток",description:"Сладкая клубника, молочная основа и жевательная тапиока.",price:350,photo:"https://foodservice502.com.gt/cdn/shop/files/Bebidas.Bubbletea.Syrufresa2.5kg.receta_1024x1024.jpg?v=1740757499"},
  {id:36,name:"Бабл-ти с коричневым сахаром",category:"bubble",type:"Холодный напиток",description:"Молоко, карамельные ноты коричневого сахара и тапиока.",price:370,photo:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/20/9f/e5/e3/signature-drinks.jpg?h=-1&s=1&w=1200"}
];

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categories = document.getElementById("categories");
const emptyMessage = document.getElementById("emptyMessage");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const toast = document.getElementById("toast");

let activeCategory = "all";
let cart = [];

function formatPrice(price) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0
  }).format(price);
}

function createArtwork(product) {
  const isDessert = product.category === "dessert";
  const isCold = product.category === "cold" ||
    (product.category === "tea" && product.id === 15);

  const image = product.photo.startsWith("http")
    ? product.photo
    : `https://images.unsplash.com/${product.photo}?auto=format&fit=crop&w=850&q=85`;

  return `
    <div class="product-art">
      <img src="${image}" alt="${product.name}" loading="lazy"
        onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#59402d,#241a14)'">
      <span class="art-label">${product.type}</span>
      ${isDessert
        ? '<div class="dessert-glow"></div><div class="chocolate-drip"></div>'
        : `<div class="liquid-wave"></div>
           ${isCold
             ? '<div class="ice-effect"><i></i><i></i><i></i></div>'
             : '<div class="steam-effect"><i></i><i></i><i></i></div>'}`}
    </div>
  `;
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = products.filter(product => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query) ||
      product.type.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  grid.innerHTML = filtered.map(product => `
    <article class="product-card">
      ${createArtwork(product)}
      <div class="product-info">
        <span class="product-category">${({coffee:"Кофе",cold:"Холодные напитки",tea:"Чай",bubble:"Бабл-ти",dessert:"Десерты"})[product.category] || product.category}</span>
        <h3>${product.name}</h3>
        <p class="product-description">${product.description}</p>
        <div class="product-footer">
          <span class="product-price">${formatPrice(product.price)}</span>
          <button class="add-button" data-add="${product.id}" aria-label="Добавить ${product.name} в корзину">+</button>
        </div>
      </div>
    </article>
  `).join("");

  emptyMessage.hidden = filtered.length !== 0;
}

categories.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  activeCategory = button.dataset.category;

  document.querySelectorAll(".category").forEach(item => {
    item.classList.toggle("active", item === button);
  });

  renderProducts();
});

searchInput.addEventListener("input", renderProducts);

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");
  if (!button) return;

  addToCart(Number(button.dataset.add));
});

function addToCart(id) {
  const product = products.find(item => item.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...product, quantity: 1});
  }

  renderCart();
  showToast(`${product.name} добавлен в корзину`);
}

function changeQuantity(id, amount) {
  const item = cart.find(product => product.id === id);
  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    cart = cart.filter(product => product.id !== id);
  }

  renderCart();
}

function renderCart() {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = formatPrice(totalPrice);

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="cart-empty">Корзина пока пуста ☕</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div>
        <h4>${item.name}</h4>
        <small>${formatPrice(item.price * item.quantity)}</small>
      </div>
      <div class="quantity-controls">
        <button data-change="-1" data-id="${item.id}" aria-label="Уменьшить количество">−</button>
        <span>${item.quantity}</span>
        <button data-change="1" data-id="${item.id}" aria-label="Увеличить количество">+</button>
      </div>
    </div>
  `).join("");
}

cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-change]");
  if (!button) return;

  changeQuantity(Number(button.dataset.id), Number(button.dataset.change));
});

function openCart() {
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);

cartOverlay.addEventListener("click", event => {
  if (event.target === cartOverlay) closeCart();
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeCart();
});

document.getElementById("checkoutButton").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Сначала добавь товары в корзину");
    return;
  }

  showToast("Заказ готов! Для приёма заказов нужна настройка отправки.");
});

let toastTimeout;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// Снегопад
const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let snowflakes = [];

function resizeSnow() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const amount = Math.min(140, Math.max(45, Math.floor(window.innerWidth / 10)));

  snowflakes = Array.from({length: amount}, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 3.2 + 1.2,
    speed: Math.random() * 1.3 + .35,
    drift: Math.random() * .7 - .35,
    opacity: Math.random() * .55 + .3,
    phase: Math.random() * Math.PI * 2
  }));
}

function drawSnow() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  for (const flake of snowflakes) {
    flake.y += flake.speed;
    flake.x += flake.drift + Math.sin(flake.phase) * .25;
    flake.phase += .012;

    if (flake.y > window.innerHeight + 10) {
      flake.y = -10;
      flake.x = Math.random() * window.innerWidth;
    }

    if (flake.x > window.innerWidth + 10) flake.x = -10;
    if (flake.x < -10) flake.x = window.innerWidth + 10;

    ctx.beginPath();
    ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255,255,255,${flake.opacity})`;
    ctx.fill();
  }

  requestAnimationFrame(drawSnow);
}

resizeSnow();
drawSnow();
window.addEventListener("resize", resizeSnow);

renderProducts();
renderCart();
