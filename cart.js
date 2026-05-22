// ==========================
// LOAD CART
// ==========================
let cart = JSON.parse(localStorage.getItem("cart")) || {};

const container = document.getElementById("cart-items");
const totalEl = document.getElementById("total");

// ==========================
// RENDER CART
// ==========================
function renderCart() {
  container.innerHTML = "";
  let total = 0;

  const keys = Object.keys(cart);

  // EMPTY CART
  if (keys.length === 0) {
    container.innerHTML = `<div class="empty">Your cart is empty 🛒</div>`;
    totalEl.innerText = 0;
    return;
  }

  // CART ITEMS
  keys.forEach((name) => {
    const item = cart[name];

    const itemTotal = item.price * item.qty;
    total += itemTotal;

    container.innerHTML += `
      <div class="cart-item">

        <div class="item-left">
          <img src="${item.image}" style="width:50px;height:50px;border-radius:8px;object-fit:cover;margin-right:10px;">
          <div>
            <h3>${name}</h3>
            <small>₹${item.price} each</small>
          </div>
        </div>

        <div class="item-right">

          <button onclick="decreaseQty('${name}')">-</button>

          <span>${item.qty}</span>

          <button onclick="increaseQty('${name}')">+</button>

          <span class="price">₹${itemTotal}</span>

          <button class="remove-btn" onclick="removeItem('${name}')">
            Remove
          </button>

        </div>

      </div>
    `;
  });

  totalEl.innerText = total;
}

// ==========================
// INCREASE QTY
// ==========================
function increaseQty(name) {
  cart[name].qty += 1;
  saveCart();
  renderCart();
}

// ==========================
// DECREASE QTY
// ==========================
function decreaseQty(name) {
  if (cart[name].qty > 1) {
    cart[name].qty -= 1;
  } else {
    delete cart[name];
  }
  saveCart();
  renderCart();
}

// ==========================
// REMOVE ITEM
// ==========================
function removeItem(name) {
  delete cart[name];
  saveCart();
  renderCart();
}

// ==========================
// SAVE CART
// ==========================
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

// ==========================
// CHECKOUT
// ==========================
function checkout() {
  if (Object.keys(cart).length === 0) {
    alert("Cart is empty!");
    return;
  }

  alert("Order placed successfully 🚀");

  localStorage.removeItem("cart");
  cart = {};
  renderCart();

  window.location.href = "404.html";
}

// ==========================
// BACK BUTTON
// ==========================
function goBack() {
  window.location.href = "index.html";
}

// ==========================
// INIT
// ==========================
renderCart();