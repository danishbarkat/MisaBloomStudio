/* =========================================================
   Misa Bloom Studio — store script
   ---------------------------------------------------------
   👉 SETTINGS — change these:
   ========================================================= */

const WHATSAPP_NUMBER = "923368978631"; // 0336-8978631 (for customized orders & chat)
const PAYMENT_NUMBER  = "0312-6691321"; // EasyPaisa & JazzCash
const DELIVERY_CHARGE = 250;            // Rs. delivery charge per order — CHANGE to your real charge
const FREE_DELIVERY_ABOVE = 0;          // e.g. 5000 = free delivery on orders above Rs. 5000 (0 = off)

// Orders are emailed to you through Web3Forms (free).
// 1) Go to https://web3forms.com  2) Enter your email  3) Paste the Access Key here.
// While this is empty the site runs in DEMO mode (orders are NOT sent anywhere).
const WEB3FORMS_KEY = "";

/* Products & categories live in products.js (defaults) or come from admin.html. */
let PRODUCTS = DEFAULT_PRODUCTS;
let CATEGORIES = DEFAULT_CATEGORIES;

const CATEGORY_EMOJI = { "Key Chains": "🔑", "Bouquets": "💐", "Gajray": "🌹", "Bags": "👜", "Hair Clips & Bands": "🎀", "Quran Covers": "📖" };
// Category names stay in English inside the data (links, admin panel, database);
// customers see these Arabic names.
const CATEGORY_AR = {
  "All": "الكل",
  "Key Chains": "ميداليات المفاتيح",
  "Bouquets": "باقات الورد",
  "Gajray": "أساور الزهور",
  "Bags": "الحقائب",
  "Hair Clips & Bands": "مشابك وربطات الشعر",
  "Quran Covers": "أغلفة المصحف",
};
const catName = (c) => CATEGORY_AR[c] || c;
const PRICE_RANGES = {
  "0-499": "أقل من 500 روبية",
  "500-999": "500 – 999 روبية",
  "1000-2999": "1,000 – 2,999 روبية",
  "3000-": "3,000 روبية فأكثر",
};

/* ================= HELPERS ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = (n) => Number(n).toLocaleString("en-PK") + " روبية";
const countLabel = (n, one, many) => (n === 1 ? one : `${n} ${many}`);
const waLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const escapeHTML = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const customizeLink = (p) =>
  waLink(`السلام عليكم! 🌸 أرغب في طلب *${p.name}* بشكل مخصّص (${fmt(p.price)}).\n\nالألوان / التفاصيل: `);
const catLink = (c) => `#shop/cat/${encodeURIComponent(c)}`;

function load(key) { try { return JSON.parse(localStorage.getItem(key)) || []; } catch { return []; } }
function store(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} }

// Pretty yarn-ball placeholder (used when a product has no photo)
function placeholder(p) {
  const color = p && /^#[0-9a-f]{6}$/i.test(p.color) ? p.color : "#f4d2dc";
  const dark = shade(color, -28);
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 500'>
    <rect width='400' height='500' fill='${color}'/>
    <circle cx='330' cy='80' r='90' fill='#ffffff' opacity='.25'/>
    <circle cx='60' cy='440' r='70' fill='#ffffff' opacity='.2'/>
    <g transform='translate(200 225)'>
      <circle r='85' fill='#ffffff' opacity='.85'/>
      <g fill='none' stroke='${dark}' stroke-width='6' stroke-linecap='round'>
        <path d='M-72 -22 Q0 -70 72 -22'/><path d='M-82 6 Q0 -45 82 6'/>
        <path d='M-70 38 Q0 -10 70 38'/><path d='M-40 -72 Q-5 0 -40 72'/>
        <path d='M10 -84 Q45 0 10 84'/>
      </g>
      <path d='M60 60 Q100 95 80 120' fill='none' stroke='#ffffff' stroke-width='6' stroke-linecap='round'/>
    </g>
    <text x='200' y='400' text-anchor='middle' font-family='Georgia, serif' font-size='24' fill='${dark}'>${escapeHTML(p ? p.name : "")}</text>
    <text x='200' y='432' text-anchor='middle' font-family='Arial, sans-serif' font-size='15' fill='${dark}' opacity='.7'>الصورة قريبًا</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function shade(hex, pct) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => Math.max(0, Math.min(255, c + Math.round(2.55 * pct)));
  return "#" + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map((c) => c.toString(16).padStart(2, "0")).join("");
}

const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
const photosOf = (p) => (p.imgs && p.imgs.length ? p.imgs : [placeholder(p)]);
// <img> attributes; if a photo file is missing, swap in the placeholder
// Only allow safe image addresses (site files, Supabase https links, data:image)
const safeSrc = (u) => (/^(https:\/\/|images\/|data:image\/|blob:)/i.test(String(u || "")) ? String(u) : "");
const imgAttrs = (p, src = photosOf(p)[0]) => `src="${escapeHTML(safeSrc(src) || placeholder(p))}" data-pid="${Number(p.id)}"`;
// (no inline onerror="" — blocked by the Content-Security-Policy; one listener for every image instead)
document.addEventListener("error", (e) => {
  const el = e.target;
  if (el.tagName !== "IMG" || !el.dataset.pid || el.dataset.failed) return;
  el.dataset.failed = "1";
  el.src = placeholder(findProduct(+el.dataset.pid));
}, true);

const onSale = (p) => p.oldPrice && p.oldPrice > p.price;
const discount = (p) => Math.round((1 - p.price / p.oldPrice) * 100);
const priceHTML = (p) =>
  (p.custom ? "ابتداءً من " : "") + fmt(p.price) + (onSale(p) ? ` <s>${fmt(p.oldPrice)}</s>` : "");

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

/* ================= WISHLIST ================= */
let wish = new Set(load("misaWish"));
const saveWish = () => store("misaWish", [...wish]);
function toggleWish(id) {
  const p = findProduct(id);
  if (!p) return;
  if (wish.has(id)) { wish.delete(id); toast("💔 تمت الإزالة من المفضلة"); }
  else { wish.add(id); toast(`❤ تم حفظ ${p.name} في المفضلة`); }
  saveWish(); updateWishUI();
}
function updateWishUI() {
  const n = [...wish].filter(findProduct).length;
  $("#wishCount").textContent = n;
  $("#wishCount").hidden = n === 0;
  $$("[data-wish]").forEach((b) => {
    const on = wish.has(+b.dataset.wish);
    b.classList.toggle("on", on);
    b.textContent = on ? "♥" : "♡";
    b.setAttribute("aria-label", on ? "إزالة من المفضلة" : "أضف إلى المفضلة");
  });
  if (!$("#wishlist").hidden) renderWishlist();
}
function renderWishlist() {
  const list = PRODUCTS.filter((p) => wish.has(p.id));
  $("#wishGrid").innerHTML = list.map(productCard).join("");
  $("#wishEmpty").hidden = list.length > 0;
  $("#wishNote").textContent = list.length ? `المنتجات المحفوظة: ${list.length}` : "";
}

/* ================= PRODUCT CARD ================= */
function productCard(p, i = 0) {
  const hasOpts = p.options && p.options.length;
  const photos = p.imgs || [];
  const badges = [
    onSale(p) ? `<span class="tag tag-sale">-${discount(p)}%</span>` : "",
    p.tag ? `<span class="tag ${p.custom ? "tag-custom" : ""}">${escapeHTML(p.tag)}</span>` : "",
  ].join("");
  const action = p.custom
    ? `<a class="quick-add wa" href="${customizeLink(p)}" target="_blank" rel="noopener">💬 خصّصه عبر واتساب</a>`
    : hasOpts
      ? `<button class="quick-add" data-view="${p.id}">اختر الخيار</button>`
      : `<button class="quick-add" data-add="${p.id}">＋ أضف إلى السلة</button>`;
  return `
  <article class="product" style="animation-delay:${Math.min(i, 8) * 40}ms">
    <div class="p-img" data-view="${p.id}">
      <img ${imgAttrs(p)} alt="${escapeHTML(p.name)}" loading="lazy">
      ${photos[1] ? `<img class="img2" ${imgAttrs(p, photos[1])} alt="" loading="lazy">` : ""}
      <div class="badges">${badges}</div>
      ${photos.length > 1 ? `<span class="more-photos">📷 ${photos.length}</span>` : ""}
      <button class="wish-btn ${wish.has(p.id) ? "on" : ""}" data-wish="${p.id}" aria-label="${wish.has(p.id) ? "إزالة من المفضلة" : "أضف إلى المفضلة"}">${wish.has(p.id) ? "♥" : "♡"}</button>
      ${action}
    </div>
    <div class="p-body">
      <span class="p-cat">${escapeHTML(catName(p.category))}</span>
      <h3 class="p-name" data-view="${p.id}">${escapeHTML(p.name)}</h3>
      ${hasOpts ? `<span class="p-opts">🎨 ${p.options.length} ألوان / تصاميم</span>` : ""}
      <div class="p-price ${onSale(p) ? "sale" : ""}">${priceHTML(p)}</div>
    </div>
  </article>`;
}

/* ================= HOME ================= */
function renderHome() {
  // category circles
  $("#catCircles").innerHTML = CATEGORIES.filter((c) => c !== "All").map((c) => {
    const items = PRODUCTS.filter((p) => p.category === c);
    const withPhoto = items.find((p) => p.imgs && p.imgs.length);
    const pic = withPhoto
      ? `<img ${imgAttrs(withPhoto)} alt="">`
      : `<span>${CATEGORY_EMOJI[c] || "🧶"}</span>`;
    return `<a class="cat-circle" href="${catLink(c)}">
      <div class="ring">${pic}</div>
      <strong>${escapeHTML(catName(c))}</strong><small>${countLabel(items.length, "منتج واحد", "منتجات")}</small></a>`;
  }).join("");

  // rails
  const featured = [...PRODUCTS.filter((p) => p.tag || onSale(p)), ...PRODUCTS.filter((p) => !p.tag && !onSale(p))].slice(0, 10);
  $("#railFeatured").innerHTML = featured.map(productCard).join("");
  const keys = PRODUCTS.filter((p) => p.category === "Key Chains");
  $("#railKeychains").innerHTML = keys.map(productCard).join("");
  $("#railKeychains").closest("section").classList.toggle("no-items", !keys.length);
  updateWishUI();
}

/* hero slider */
const slides = $$(".slide");
let slideIdx = 0, slideTimer = null;
$("#slideDots").innerHTML = slides.map((_, i) => `<button aria-label="الشريحة ${i + 1}" data-slide="${i}"></button>`).join("");
function goSlide(i) {
  slideIdx = (i + slides.length) % slides.length;
  slides.forEach((s, j) => s.classList.toggle("active", j === slideIdx));
  $$("#slideDots button").forEach((d, j) => d.classList.toggle("active", j === slideIdx));
}
function autoSlide() { clearInterval(slideTimer); slideTimer = setInterval(() => goSlide(slideIdx + 1), 5500); }
$("#slidePrev").onclick = () => { goSlide(slideIdx - 1); autoSlide(); };
$("#slideNext").onclick = () => { goSlide(slideIdx + 1); autoSlide(); };
$(".hero-slider").addEventListener("mouseenter", () => clearInterval(slideTimer));
$(".hero-slider").addEventListener("mouseleave", autoSlide);
let touchX = null;
$(".hero-slider").addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
$(".hero-slider").addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  // right-to-left page: swiping right shows the next slide
  if (Math.abs(dx) > 40) { goSlide(slideIdx + (dx > 0 ? 1 : -1)); autoSlide(); }
  touchX = null;
});
goSlide(0); autoSlide();

/* rail arrows */
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-rail]");
  if (!b) return;
  const rail = document.getElementById(b.dataset.rail);
  rail.scrollBy({ left: rail.clientWidth * 0.8 * +b.dataset.dir, behavior: "smooth" });
});

/* ================= NAVIGATION ================= */
function renderNavCats() {
  const cats = CATEGORIES.filter((c) => c !== "All");
  $("#catDropdown").innerHTML = `<a href="#shop">جميع المنتجات <small>${PRODUCTS.length}</small></a>` +
    cats.map((c) => `<a href="${catLink(c)}">${CATEGORY_EMOJI[c] || "🧶"} ${escapeHTML(catName(c))} <small>${PRODUCTS.filter((p) => p.category === c).length}</small></a>`).join("");
  $("#footerCats").innerHTML = cats.map((c) => `<a href="${catLink(c)}">${escapeHTML(catName(c))}</a>`).join("");
}

const isMobile = () => window.matchMedia("(max-width: 900px)").matches;
function openNav() { $("#nav").classList.add("open"); $("#overlay").classList.add("show"); document.body.classList.add("nav-open"); }
function closeNav() { $("#nav").classList.remove("open"); document.body.classList.remove("nav-open"); }
$("#menuBtn").onclick = openNav;
$("#closeMenu").onclick = () => { closeNav(); closeOverlays(); };
// on mobile, tapping "Shop" / "Shop by Price" opens its sub-menu
$$(".has-drop > a").forEach((a) => a.addEventListener("click", (e) => {
  if (!isMobile()) return;
  e.preventDefault();
  a.parentElement.classList.toggle("open");
}));

/* ================= SEARCH ================= */
function openSearch() {
  $("#searchOverlay").hidden = false;
  $("#searchInput").value = "";
  $("#searchResults").innerHTML = "";
  setTimeout(() => $("#searchInput").focus(), 30);
}
function closeSearch() { $("#searchOverlay").hidden = true; }
const matches = (p, q) =>
  [p.name, p.category, catName(p.category), p.desc, ...(p.options || [])].join(" ").toLowerCase().includes(q);
$("#openSearch").onclick = openSearch;
$("#closeSearch").onclick = closeSearch;
$("#searchOverlay").addEventListener("click", (e) => { if (e.target.id === "searchOverlay") closeSearch(); });
$("#searchInput").addEventListener("input", () => {
  const q = $("#searchInput").value.trim().toLowerCase();
  if (!q) { $("#searchResults").innerHTML = ""; return; }
  const hits = PRODUCTS.filter((p) => matches(p, q));
  $("#searchResults").innerHTML = hits.length
    ? hits.slice(0, 6).map((p) => `
      <a class="sr-item" href="#" data-sr="${p.id}">
        <img ${imgAttrs(p)} alt="">
        <div><strong>${escapeHTML(p.name)}</strong><span>${escapeHTML(catName(p.category))} · ${fmt(p.price)}</span></div>
      </a>`).join("") + `<a class="sr-all" href="#shop/q/${encodeURIComponent(q)}">عرض كل النتائج (${hits.length}) ←</a>`
    : `<p class="sr-empty">لا توجد منتجات لـ «${escapeHTML(q)}»</p>`;
});
$("#searchResults").addEventListener("click", (e) => {
  const a = e.target.closest("[data-sr]");
  if (a) { e.preventDefault(); closeSearch(); openProduct(+a.dataset.sr); }
  else if (e.target.closest(".sr-all")) closeSearch();
});
$("#searchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const q = $("#searchInput").value.trim();
  closeSearch();
  location.hash = q ? `#shop/q/${encodeURIComponent(q)}` : "#shop";
});

/* ================= SHOP (filters) ================= */
const F = { cats: new Set(), price: "", sale: false, options: false, q: "" };

function setFiltersFromRoute(parts) {
  F.cats = new Set(); F.price = ""; F.sale = false; F.options = false; F.q = "";
  const [kind, val] = parts;
  if (kind === "cat" && val) F.cats.add(val);
  if (kind === "price" && PRICE_RANGES[val]) F.price = val;
  if (kind === "q" && val) F.q = val;
  if (kind === "sale") F.sale = true;
  $("#search").value = F.q;
}
const inRange = (price, r) => {
  if (!r) return true;
  const [lo, hi] = r.split("-");
  return price >= +lo && (hi === "" || price <= +hi);
};

function renderFilterCats() {
  $("#filterCats").innerHTML = CATEGORIES.filter((c) => c !== "All").map((c) => `
    <label class="f-check"><input type="checkbox" value="${escapeHTML(c)}" ${F.cats.has(c) ? "checked" : ""}>
      ${escapeHTML(catName(c))} <small>${PRODUCTS.filter((p) => p.category === c).length}</small></label>`).join("");
}

function syncFilterInputs() {
  $$("#filterCats input").forEach((i) => (i.checked = F.cats.has(i.value)));
  $$('input[name="price"]').forEach((i) => (i.checked = i.value === F.price));
  $("#fSale").checked = F.sale;
  $("#fOptions").checked = F.options;
}

function applyShop() {
  const q = F.q.trim().toLowerCase();
  let list = PRODUCTS.filter((p) =>
    (!F.cats.size || F.cats.has(p.category)) &&
    inRange(p.price, F.price) &&
    (!F.sale || onSale(p)) &&
    (!F.options || (p.options && p.options.length)) &&
    (!q || matches(p, q)));
  const sort = $("#sort").value;
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  if (sort === "az") list = [...list].sort((a, b) => a.name.localeCompare(b.name, "ar"));

  $("#productGrid").innerHTML = list.map(productCard).join("");
  $("#emptyMsg").hidden = list.length > 0;
  $("#shopCount").textContent = `عدد المنتجات: ${list.length}`;

  const title = F.cats.size === 1 ? catName([...F.cats][0])
    : q ? `بحث: «${F.q}»`
    : F.price ? PRICE_RANGES[F.price]
    : F.sale ? "التخفيضات" : "جميع المنتجات";
  $("#shopTitle").textContent = title;
  $("#shopCrumb").textContent = title;

  const chips = [
    ...[...F.cats].map((c) => `<button class="af-chip" data-unfilter="cat" data-val="${escapeHTML(c)}">${escapeHTML(catName(c))} ✕</button>`),
    F.price ? `<button class="af-chip" data-unfilter="price">${PRICE_RANGES[F.price]} ✕</button>` : "",
    F.sale ? `<button class="af-chip" data-unfilter="sale">عليه خصم ✕</button>` : "",
    F.options ? `<button class="af-chip" data-unfilter="options">عدة ألوان ✕</button>` : "",
    F.q ? `<button class="af-chip" data-unfilter="q">«${escapeHTML(F.q)}» ✕</button>` : "",
  ].join("");
  $("#activeFilters").innerHTML = chips;
  syncFilterInputs();
  updateWishUI();
}

$("#filters").addEventListener("change", (e) => {
  const t = e.target;
  if (t.closest("#filterCats")) t.checked ? F.cats.add(t.value) : F.cats.delete(t.value);
  if (t.name === "price") F.price = t.value;
  if (t.id === "fSale") F.sale = t.checked;
  if (t.id === "fOptions") F.options = t.checked;
  applyShop();
});
$("#activeFilters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-unfilter]");
  if (!b) return;
  const k = b.dataset.unfilter;
  if (k === "cat") F.cats.delete(b.dataset.val);
  if (k === "price") F.price = "";
  if (k === "sale") F.sale = false;
  if (k === "options") F.options = false;
  if (k === "q") { F.q = ""; $("#search").value = ""; }
  applyShop();
});
$("#clearFilters").onclick = () => { setFiltersFromRoute([]); applyShop(); };
$("#search").oninput = () => { F.q = $("#search").value; applyShop(); };
$("#sort").onchange = applyShop;
$("#openFilters").onclick = () => { $("#filters").classList.add("open"); $("#overlay").classList.add("show"); };
const closeFilters = () => $("#filters").classList.remove("open");
$("#closeFilters").onclick = () => { closeFilters(); closeOverlays(); };
$("#applyFilters").onclick = () => { closeFilters(); closeOverlays(); };

/* ================= CART ================= */
// cart line: { id, opt, qty } — same product in a different option = separate line
const lineKey = (c) => `${c.id}|${c.opt || ""}`;
const validLine = (c) => {
  const p = findProduct(c.id);
  if (!p || p.custom) return false;
  const opts = p.options || [];
  return opts.length ? opts.includes(c.opt) : !c.opt;
};
let cart = []; // filled in Init once products are loaded
const save = () => store("misaCart", cart);
const cartLines = () => cart.map((c) => ({ ...c, p: findProduct(c.id) })).filter((c) => c.p);
const lineName = (p, opt) => (opt ? `${p.name} (${opt})` : p.name);
const subtotal = () => cartLines().reduce((s, c) => s + c.p.price * c.qty, 0);
const delivery = () => {
  const sub = subtotal();
  if (!sub) return 0;
  if (FREE_DELIVERY_ABOVE && sub >= FREE_DELIVERY_ABOVE) return 0;
  return DELIVERY_CHARGE;
};
const total = () => subtotal() + delivery();

function addToCart(id, qty = 1, opt = "") {
  const p = findProduct(id);
  if (!p || p.custom) return;
  if ((p.options || []).length && !opt) { openProduct(id); return; }
  const key = lineKey({ id, opt });
  const line = cart.find((c) => lineKey(c) === key);
  line ? (line.qty += qty) : cart.push({ id, opt, qty });
  save(); renderCart();
  const b = $("#cartCount");
  b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  toast(`🌸 تمت إضافة ${lineName(p, opt)} إلى السلة`);
}
function changeQty(key, d) {
  const line = cart.find((c) => lineKey(c) === key);
  if (!line) return;
  line.qty += d;
  if (line.qty <= 0) cart = cart.filter((c) => lineKey(c) !== key);
  save(); renderCart();
}

function renderCart() {
  const lines = cartLines();
  $("#cartCount").textContent = lines.reduce((s, c) => s + c.qty, 0);
  $("#cartSubtotal").textContent = fmt(subtotal());
  $("#cartDelivery").textContent = delivery() === 0 && subtotal() ? "مجاني" : fmt(delivery());
  $("#cartTotal").textContent = fmt(total());
  $("#checkoutBtn").disabled = !lines.length;
  $("#checkoutBtn").style.opacity = lines.length ? 1 : 0.5;

  $("#cartItems").innerHTML = lines.length
    ? lines.map((c) => {
      const { p, qty, opt } = c;
      const key = escapeHTML(lineKey(c));
      return `
      <div class="cart-item">
        <img ${imgAttrs(p)} alt="">
        <div>
          <h4>${escapeHTML(p.name)}</h4>
          ${opt ? `<div class="opt">${escapeHTML(opt)}</div>` : ""}
          <div class="price">${fmt(p.price)}</div>
          <button class="remove" data-remove="${key}">إزالة</button>
        </div>
        <div class="qty sm">
          <button data-dec="${key}" aria-label="إنقاص">−</button>
          <span>${qty}</span>
          <button data-inc="${key}" aria-label="زيادة">+</button>
        </div>
      </div>`;
    }).join("")
    : `<div class="cart-empty"><span>🧺</span>سلتك فارغة.<br>هيا نجد لك شيئًا جميلًا!</div>`;
}

function openCart() { $("#cartDrawer").classList.add("open"); $("#overlay").classList.add("show"); }
function closeCart() { $("#cartDrawer").classList.remove("open"); }
function closeOverlays() {
  closeCart(); closeNav(); closeFilters();
  $("#overlay").classList.remove("show");
}

/* ================= PRODUCT MODAL ================= */
let pmProduct = null, pmQty = 1, pmOpt = "";

function showPhoto(i) {
  const photos = photosOf(pmProduct);
  $("#pmMain").innerHTML = `<img ${imgAttrs(pmProduct, photos[i])} alt="${escapeHTML(pmProduct.name)}">`;
  $$("#pmThumbs button").forEach((b, j) => b.classList.toggle("active", i === j));
}

function openProduct(id) {
  pmProduct = findProduct(id);
  if (!pmProduct) return;
  pmQty = 1; pmOpt = "";
  const c = !!pmProduct.custom;
  const photos = photosOf(pmProduct);
  const opts = pmProduct.options || [];

  $("#pmThumbs").innerHTML = photos.length > 1
    ? photos.map((src, i) => `<button type="button" data-photo="${i}" aria-label="الصورة ${i + 1}"><img ${imgAttrs(pmProduct, src)} alt=""></button>`).join("")
    : "";
  showPhoto(0);

  $("#pmCat").textContent = catName(pmProduct.category);
  $("#pmName").textContent = pmProduct.name;
  $("#pmPrice").innerHTML = priceHTML(pmProduct) + (onSale(pmProduct) ? ` <span class="tag tag-sale">-${discount(pmProduct)}%</span>` : "");
  $("#pmPrice").classList.toggle("sale", onSale(pmProduct));
  $("#pmDesc").textContent = pmProduct.desc;
  $("#pmQty").textContent = pmQty;
  $("#pmWish").dataset.wish = pmProduct.id;

  $("#pmOptions").hidden = c || !opts.length;
  $("#pmOptionList").innerHTML = opts
    .map((o) => `<button type="button" class="opt-chip" data-opt="${escapeHTML(o)}">${escapeHTML(o)}</button>`).join("");
  $("#pmOptError").hidden = true;

  $("#pmBuy").hidden = c;
  $("#pmCustom").href = customizeLink(pmProduct);
  $("#pmCustom").classList.toggle("btn-wa-solid", c);
  $("#pmNote").textContent = c
    ? "🎨 هذا المنتج يُصنع حسب الطلب — سنؤكّد معك التفاصيل والسعر على واتساب."
    : "🎨 تريد ألوانًا مختلفة أو إضافة اسم؟ اضغط على «خصّصه عبر واتساب».";
  updateWishUI();
  $("#productModal").hidden = false;
}

$("#pmMinus").onclick = () => { pmQty = Math.max(1, pmQty - 1); $("#pmQty").textContent = pmQty; };
$("#pmPlus").onclick = () => { pmQty++; $("#pmQty").textContent = pmQty; };
$("#pmAdd").onclick = () => {
  if ((pmProduct.options || []).length && !pmOpt) { $("#pmOptError").hidden = false; return; }
  addToCart(pmProduct.id, pmQty, pmOpt);
  $("#productModal").hidden = true;
};

/* ================= CHECKOUT ================= */
const summaryHTML = (lines, sub, del, tot) =>
  lines.map(({ name, price, qty }) => `<div class="line"><span>${escapeHTML(name)} × ${qty}</span><span>${fmt(price * qty)}</span></div>`).join("") +
  `<div class="line sub"><span>المجموع الفرعي</span><span>${fmt(sub)}</span></div>` +
  `<div class="line sub"><span>التوصيل</span><span>${del ? fmt(del) : "مجاني"}</span></div>` +
  `<div class="line total"><span>الإجمالي</span><span>${fmt(tot)}</span></div>`;

const orderItems = () => cartLines().map(({ p, qty, opt }) => ({ id: p.id, name: lineName(p, opt), opt: opt || "", price: p.price, qty }));

function openCheckout() {
  if (!cartLines().length) return;
  $("#checkoutSummary").innerHTML = summaryHTML(orderItems(), subtotal(), delivery(), total());
  $("#payAmount").textContent = fmt(total());
  $("#orderError").hidden = true;
  closeOverlays();
  $("#checkoutModal").hidden = false;
}

function makeOrderId() {
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
  // 6 truly random characters (crypto) so order numbers can't be guessed
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const rnd = [...crypto.getRandomValues(new Uint8Array(6))].map((b) => abc[b % abc.length]).join("");
  return `MB-${ymd}-${rnd}`;
}

// one shared Supabase client (only when config.js is filled in)
let _shopDb = null;
const shopDb = () => (_shopDb ||= window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY));
const ONLINE = () => SUPABASE_READY && !!window.supabase;

// Save the order where the admin panel can see it (admin.html → Orders)
async function saveOrder(order) {
  const row = orderToRow(order);
  if (ONLINE()) {
    const { error } = await shopDb().from("orders").insert(row);
    if (error) throw error;
  } else {
    await LocalStore.addOrder(row); // local mode: this browser only
  }
}

// Optional: also email the order (Web3Forms). Failure here does not cancel the order.
async function sendOrder(order) {
  if (!WEB3FORMS_KEY) return;
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `🛍️ New Order ${order.id} — ${fmt(order.total)} (${order.payment})`,
      from_name: "Misa Bloom Studio Website",
      "Order No": order.id,
      "Date": order.date,
      "Customer Name": order.name,
      "Phone": order.phone,
      "City": order.city,
      "Address": order.address,
      "Note": order.note || "-",
      "Items": order.items.map((i) => `${i.name} × ${i.qty} = ${fmt(i.price * i.qty)}`).join("\n"),
      "Subtotal": fmt(order.subtotal),
      "Delivery": order.delivery ? fmt(order.delivery) : "FREE",
      "TOTAL": fmt(order.total),
      "Payment Method": order.payment,
      "Transaction ID": order.tid,
      "Paid From": order.paidFrom,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.message || "Order email could not be sent");
}

$("#checkoutForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!cartLines().length) return;
  const f = Object.fromEntries(new FormData(e.target));
  const order = {
    id: makeOrderId(),
    date: new Date().toLocaleString("en-PK"),
    name: f.name.trim(), phone: f.phone.trim(), city: f.city.trim(),
    address: f.address.trim(), note: f.note.trim(),
    payment: f.payment, tid: f.tid.trim(), paidFrom: f.paidFrom.trim(),
    items: orderItems(),
    subtotal: subtotal(), delivery: delivery(), total: total(),
  };

  const btn = $("#placeOrderBtn");
  btn.disabled = true; btn.textContent = "جارٍ التأكيد…";
  $("#orderError").hidden = true;

  try {
    await saveOrder(order);
    sendOrder(order).catch((err) => console.warn("Order email failed (order is still saved):", err));
    const demo = !ONLINE();
    store("misaOrders", [order, ...load("misaOrders")].slice(0, 20)); // customer's own order history
    cart = []; save(); renderCart();
    e.target.reset();
    $("#checkoutModal").hidden = true;

    $("#successId").textContent = order.id;
    $("#successPhone").textContent = order.phone;
    $("#successSummary").innerHTML =
      summaryHTML(order.items, order.subtotal, order.delivery, order.total) +
      `<div class="line sub"><span>الدفع عبر ${escapeHTML(order.payment)}</span><span>رقم العملية <bdi>${escapeHTML(order.tid)}</bdi></span></div>`;
    $("#demoWarning").hidden = !demo;
    $("#successModal").hidden = false;
  } catch (err) {
    const m = String((err && err.message) || "");
    $("#orderError").textContent =
      /too many orders/i.test(m) ? "عذرًا — تم إرسال طلبات كثيرة. يرجى المحاولة بعد قليل."
      : /very busy/i.test(m) ? "عذرًا — الخدمة مشغولة جدًا الآن. يرجى المحاولة بعد قليل."
      : /not available/i.test(m) ? "عذرًا — بعض المنتجات في سلتك غير متوفرة حاليًا."
      : /invalid/i.test(m) ? "عذرًا — يرجى التحقق من بياناتك والمحاولة مرة أخرى."
      : "عذرًا، تعذّر إتمام طلبك. يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.";
    $("#orderError").hidden = false;
    console.error(err);
  } finally {
    btn.disabled = false; btn.textContent = "تأكيد الطلب";
  }
});

/* ================= TRACK ORDER ================= */
function renderMyOrders() {
  const orders = load("misaOrders");
  $("#myOrders").innerHTML = orders.length
    ? `<div class="my-orders"><h4>طلباتك الأخيرة على هذا الجهاز</h4>` +
      orders.map((o) => `
        <div class="mo-item">
          <div><strong dir="ltr">${escapeHTML(o.id)}</strong><br><span class="note"><bdi>${escapeHTML(o.date)}</bdi> · ${countLabel(o.items.length, "منتج واحد", "منتجات")} · ${fmt(o.total)}</span></div>
          <button class="btn btn-ghost sm" data-track="${escapeHTML(o.id)}">تتبّع</button>
        </div>`).join("") + `</div>`
    : "";
}
const trackLink = (id) => waLink(`السلام عليكم! 📦 أرجو إرسال حالة طلبي رقم *${id}*. شكرًا لكم!`);
const ORDER_STATUS = {
  new:        { label: "تم استلام الطلب", icon: "🧾", step: 1, text: "استلمنا طلبك وسنتحقق من الدفع قريبًا." },
  verified:   { label: "تم تأكيد الدفع",  icon: "✅", step: 2, text: "تم تأكيد الدفع — طلبك يُصنع الآن يدويًا بكل حب." },
  dispatched: { label: "تم الشحن",        icon: "🚚", step: 3, text: "طردك في الطريق إليك!" },
  delivered:  { label: "تم التوصيل",      icon: "🎁", step: 4, text: "تم توصيل طلبك. نتمنى أن ينال إعجابك! 🌸" },
  cancelled:  { label: "ملغى",            icon: "❌", step: 0, text: "تم إلغاء هذا الطلب. تواصل معنا على واتساب إذا كان لديك أي سؤال." },
};

$("#trackForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = e.target.elements.order.value.trim().toUpperCase();
  const phone = e.target.elements.phone.value.trim();
  if (!id || !phone) return;
  const btn = $("#trackBtn");
  btn.disabled = true; btn.textContent = "جارٍ البحث…";
  let res;
  try {
    res = ONLINE() ? await shopDb().rpc("track_order", { p_order_no: id, p_phone: phone })
                   : await createLocalClient().rpc("track_order", { p_order_no: id, p_phone: phone });
  } catch (err) { res = { error: err }; }
  btn.disabled = false; btn.textContent = "تتبّع الطلب";

  const o = res && !res.error && res.data && res.data[0];
  if (!o) {
    $("#trackResult").innerHTML = `
      <div class="track-status none">
        <p><strong>${res && res.error ? "تعذّر التحقق الآن." : "لم يتم العثور على الطلب"}</strong> — يرجى التحقق من رقم الطلب ورقم الهاتف.</p>
        <a class="btn btn-wa sm" href="${trackLink(id)}" target="_blank" rel="noopener">💬 اسألنا على واتساب</a>
      </div>`;
    return;
  }
  const s = ORDER_STATUS[o.status] || ORDER_STATUS.new;
  const steps = ["new", "verified", "dispatched", "delivered"];
  $("#trackResult").innerHTML = `
    <div class="track-status ${o.status}">
      <div class="ts-head"><span class="ts-icon">${s.icon}</span><div><strong>${s.label}</strong><p class="note">الطلب <bdi>${escapeHTML(o.order_no)}</bdi> · <bdi>${new Date(o.created_at).toLocaleDateString("en-PK")}</bdi> · ${countLabel(o.item_count, "منتج واحد", "منتجات")} · ${fmt(o.total)}</p></div></div>
      ${o.status === "cancelled" ? "" : `<ol class="ts-steps">${steps.map((k, i) => `<li class="${i < s.step ? "done" : ""}">${ORDER_STATUS[k].label}</li>`).join("")}</ol>`}
      <p>${s.text}</p>
      <a class="btn btn-wa sm" href="${trackLink(o.order_no)}" target="_blank" rel="noopener">💬 لديك سؤال؟ راسلنا على واتساب</a>
    </div>`;
});
$("#myOrders").addEventListener("click", (e) => {
  const b = e.target.closest("[data-track]");
  if (!b) return;
  const o = load("misaOrders").find((x) => x.id === b.dataset.track);
  const f = $("#trackForm").elements;
  f.order.value = b.dataset.track;
  if (o) f.phone.value = o.phone;
  $("#trackForm").requestSubmit();
});

/* ================= CUSTOM ORDER → WhatsApp ================= */
$("#customForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  const msg =
`🧶 *طلب منتج مخصّص* 🧶

*الاسم:* ${f.name}
*المنتج:* ${f.type}
*التفاصيل:* ${f.details}${f.date ? `\n*مطلوب قبل:* ${f.date}` : ""}`;
  window.open(waLink(msg), "_blank");
  e.target.reset();
  toast("🧶 جارٍ فتح واتساب…");
});

/* ================= COPY PAYMENT NUMBER ================= */
document.addEventListener("click", async (e) => {
  const b = e.target.closest("[data-copy]");
  if (!b) return;
  const num = b.dataset.copy;
  try { await navigator.clipboard.writeText(num); }
  catch {
    const t = document.createElement("textarea");
    t.value = num; document.body.appendChild(t); t.select();
    document.execCommand("copy"); t.remove();
  }
  const old = b.textContent;
  b.textContent = "تم النسخ ✓";
  setTimeout(() => (b.textContent = old), 1500);
  toast("📋 تم نسخ الرقم: " + num);
});

/* ================= GLOBAL CLICKS ================= */
document.addEventListener("click", (e) => {
  if (e.target.closest("a.quick-add")) return; // WhatsApp link on a card: just follow it
  const t = e.target.closest("[data-wish],[data-add],[data-view],[data-inc],[data-dec],[data-remove],[data-close],[data-photo],[data-opt],[data-slide]");
  if (!t) return;
  const d = t.dataset;
  if (d.wish) { e.stopPropagation(); toggleWish(+d.wish); }
  else if (d.add) addToCart(+d.add);
  else if (d.view) openProduct(+d.view);
  else if (d.inc) changeQty(d.inc, 1);
  else if (d.dec) changeQty(d.dec, -1);
  else if (d.remove) changeQty(d.remove, -Infinity);
  else if (d.photo) showPhoto(+d.photo);
  else if (d.slide) { goSlide(+d.slide); autoSlide(); }
  else if (d.opt) {
    pmOpt = d.opt;
    $$(".opt-chip").forEach((b) => b.classList.toggle("active", b === t));
    $("#pmOptError").hidden = true;
  }
  else if ("close" in d) t.closest(".modal").hidden = true;
});

$$(".modal").forEach((m) => m.addEventListener("click", (e) => { if (e.target === m) m.hidden = true; }));
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  $$(".modal").forEach((m) => (m.hidden = true));
  closeSearch(); closeOverlays();
});

$("#openCart").onclick = openCart;
$("#closeCart").onclick = closeOverlays;
$("#overlay").onclick = closeOverlays;
$("#checkoutBtn").onclick = openCheckout;

const hello = waLink("السلام عليكم! أرغب في معرفة المزيد عن منتجات Misa Bloom Studio 🌸");
["#waFloat", "#waContact", "#waSocial"].forEach((s) => ($(s).href = hello));

/* ================= PAGES (router) =================
   #home, #shop, #custom, #how, #faq, #contact, #track, #wishlist
   #shop/cat/Bags · #shop/price/0-499 · #shop/q/rose
   A link to an element inside a page (e.g. #payment) opens that page. */
const PAGE_TITLES = {
  home: "Misa Bloom Studio | كروشيه مصنوع يدويًا في باكستان",
  shop: "المتجر | Misa Bloom Studio",
  custom: "طلب مخصّص | Misa Bloom Studio",
  how: "طريقة الطلب | Misa Bloom Studio",
  faq: "الأسئلة الشائعة | Misa Bloom Studio",
  contact: "تواصل معنا | Misa Bloom Studio",
  track: "تتبّع الطلب | Misa Bloom Studio",
  wishlist: "المفضلة | Misa Bloom Studio",
};
const pageSections = $$("[data-page]");

function showPage() {
  const parts = location.hash.slice(1).split("/").map((s) => { try { return decodeURIComponent(s); } catch { return s; } });
  let page = "home", target = null;
  if (PAGE_TITLES[parts[0]]) page = parts[0];
  else if (parts[0]) {
    target = document.getElementById(parts[0]);
    const owner = target && target.closest("[data-page]");
    if (owner) page = owner.dataset.page; else target = null;
  }
  pageSections.forEach((s) => (s.hidden = s.dataset.page !== page));

  // highlight menu
  const navKey = page === "shop" && parts[1] === "price" ? "price" : page;
  $$("[data-nav]").forEach((a) => a.classList.toggle("active", a.dataset.nav === navKey));

  if (page === "shop") { setFiltersFromRoute(parts.slice(1)); applyShop(); }
  if (page === "wishlist") renderWishlist();
  if (page === "track") renderMyOrders();

  document.title = page === "shop" && parts[1] ? `${$("#shopTitle").textContent} | Misa Bloom Studio` : PAGE_TITLES[page];
  closeOverlays();
  $$(".has-drop.open").forEach((li) => li.classList.remove("open"));
  requestAnimationFrame(() => {
    if (target) target.scrollIntoView({ behavior: "instant", block: "start" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  });
}
window.addEventListener("hashchange", showPage);

/* ================= LOAD PRODUCTS ================= */
function buildCategories(products) {
  const used = [...new Set(products.map((p) => p.category).filter(Boolean))];
  const known = DEFAULT_CATEGORIES.filter((c) => c !== "All" && used.includes(c));
  return ["All", ...known, ...used.filter((c) => !known.includes(c))];
}

async function loadProducts() {
  const visible = (list) => sortRows(list.map((p, i) => ({ sort_order: i, ...p }))).filter((p) => p.active !== false);
  if (!SUPABASE_READY || !window.supabase) {
    // LOCAL MODE: use products saved by admin.html in this browser, if any
    const rows = await LocalStore.getRows();
    return visible(rows && rows.length ? rows.map(fromRow) : DEFAULT_PRODUCTS);
  }
  try {
    const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    const { data, error } = await db
      .from("products").select("*").eq("active", true)
      .order("sort_order", { ascending: true }).order("id", { ascending: true });
    if (error) throw error;
    if (!data.length) return visible(DEFAULT_PRODUCTS); // database empty → show defaults
    return data.map(fromRow);
  } catch (err) {
    console.error("Could not load products from database, using defaults:", err);
    return visible(DEFAULT_PRODUCTS);
  }
}

/* ================= INIT ================= */
// announcement bar: duplicate the messages so the scrolling loop has no gap
$("#announceTrack").innerHTML += $("#announceTrack").innerHTML;

(async () => {
  // show the built-in products straight away, then refresh once saved/online products load
  PRODUCTS = DEFAULT_PRODUCTS.filter((p) => p.active !== false);
  CATEGORIES = buildCategories(PRODUCTS);
  renderNavCats(); renderFilterCats(); renderHome();
  showPage();
  if (SUPABASE_READY) $("#productGrid").innerHTML = `<p class="loading">جارٍ تحميل المنتجات… 🧶</p>`;
  PRODUCTS = await loadProducts();
  CATEGORIES = buildCategories(PRODUCTS);
  cart = load("misaCart").filter(validLine); // drop items that no longer exist
  save();
  renderNavCats();
  renderFilterCats();
  renderHome();
  renderCart();
  updateWishUI();
  showPage();
})();
