const IMAGES = [
  "images/image-product-1.jpg",
  "images/image-product-2.jpg",
  "images/image-product-3.jpg",
  "images/image-product-4.jpg",
];
let currentIndex = 0;
let qty = 1;
const price = 125;
const mainImage = document.getElementById("mainImage");
const thumbRow = document.getElementById("thumbRow");
const prevBtn = document.getElementById("prevImg");
const nextBtn = document.getElementById("nextImg");
const quantityEl = document.getElementById("quantity");
const incBtn = document.getElementById("increase");
const decBtn = document.getElementById("decrease");
const addToCartBtn = document.getElementById("addToCart");
const cartBtn = document.getElementById("cartBtn");
const cartPanel = document.getElementById("cartPanel");
const cartBadge = document.getElementById("cartBadge");
const cartItems = document.getElementById("cartItems");
const cartContent = document.getElementById("cartContent");
const checkoutBtn = document.getElementById("checkoutBtn");
const overlay = document.getElementById("overlay");

const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const mainNav = document.getElementById("mainNav");

const lightbox = document.getElementById("lightbox");
const closeLightbox = document.getElementById("closeLightbox");
const lbImage = document.getElementById("lbImage");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");
const lbThumbs = document.getElementById("lbThumbs");

function setMainImage(idx) {
  currentIndex = idx;
  mainImage.src = IMAGES[idx];
  lbImage.src = IMAGES[idx];

  document
    .querySelectorAll(".thumb")
    .forEach((el) => el.classList.remove("selected"));
  document
    .querySelectorAll(`.thumb[data-index="${idx}"]`)
    .forEach((el) => el.classList.add("selected"));
}

function updateQuantity(newQty) {
  qty = Math.max(1, newQty);
  quantityEl.textContent = qty;
}

function renderCart() {
  cartItems.innerHTML = "";

  if (qty > 0) {
    const line = document.createElement("div");
    line.className = "cart-line";
    line.innerHTML = `
      <img src="images/image-product-1-thumbnail.jpg" class="cart-thumb">
      <div class="cart-meta">
        Fall Limited Edition Sneakers<br>
        $${price.toFixed(2)} × ${qty} <b>$${(price * qty).toFixed(2)}</b>
      </div>
      <button class="icon-btn removeItem"><img src="images/icon-delete.svg"></button>
    `;
    cartItems.appendChild(line);

    checkoutBtn.classList.remove("hidden");
    cartContent.classList.remove("empty");

    line.querySelector(".removeItem").addEventListener("click", () => {
      cartBadge.classList.add("hidden");
      cartContent.classList.add("empty");
      cartItems.innerHTML = "";
      checkoutBtn.classList.add("hidden");
    });
  } else {
    cartContent.classList.add("empty");
    checkoutBtn.classList.add("hidden");
  }
}
prevBtn.addEventListener("click", () =>
  setMainImage((currentIndex - 1 + IMAGES.length) % IMAGES.length)
);
nextBtn.addEventListener("click", () =>
  setMainImage((currentIndex + 1) % IMAGES.length)
);

thumbRow.addEventListener("click", (e) => {
  const thumb = e.target.closest(".thumb");
  if (thumb) setMainImage(+thumb.dataset.index);
});
incBtn.addEventListener("click", () => updateQuantity(qty + 1));
decBtn.addEventListener("click", () => updateQuantity(qty - 1));

addToCartBtn.addEventListener("click", () => {
  cartBadge.classList.remove("hidden");
  cartBadge.textContent = qty;
  renderCart();
});

cartBtn.addEventListener("click", () => {
  cartPanel.classList.toggle("hidden");
});
openMenu.addEventListener("click", () => {
  mainNav.classList.add("open");
  overlay.classList.remove("hidden");
});
closeMenu.addEventListener("click", () => {
  mainNav.classList.remove("open");
  overlay.classList.add("hidden");
});

overlay.addEventListener("click", () => {
  mainNav.classList.remove("open");
  cartPanel.classList.add("hidden");
  lightbox.classList.add("hidden");
  overlay.classList.add("hidden");
});

mainImage.addEventListener("click", () => {
  if (window.innerWidth >= 900) lightbox.classList.remove("hidden");
});
closeLightbox.addEventListener("click", () => lightbox.classList.add("hidden"));
lbPrev.addEventListener("click", () =>
  setMainImage((currentIndex - 1 + IMAGES.length) % IMAGES.length)
);
lbNext.addEventListener("click", () =>
  setMainImage((currentIndex + 1) % IMAGES.length)
);

lbThumbs.addEventListener("click", (e) => {
  const thumb = e.target.closest(".thumb");
  if (thumb) setMainImage(+thumb.dataset.index);
});
setMainImage(0);
updateQuantity(1);
