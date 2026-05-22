/* ================= ADVANCED LOADER JS ================= */

window.addEventListener("load", () => {

  const loader =
  document.querySelector(".loader-wrapper");

  /* PREVENT SCROLL WHILE LOADING */

  document.body.style.overflow = "hidden";

  /* LOADER HIDE */

  setTimeout(() => {

    loader.style.opacity = "0";

    loader.style.visibility = "hidden";

    loader.style.transition =
    "all 1s ease";

    /* ENABLE SCROLL */

    document.body.style.overflow = "auto";

  }, 2000);

});

/* ================= OPTIONAL DOT EFFECT ================= */

const dots =
document.querySelectorAll(".dots span");

dots.forEach((dot, index) => {

  dot.addEventListener("animationiteration", () => {

    dot.style.transform =
    "scale(1.3)";

    setTimeout(() => {

      dot.style.transform =
      "scale(1)";

    }, 150);

  });

});

/* ================= CART SYSTEM ================= */

const addButtons =
document.querySelectorAll(".add-cart-btn");

const plusButtons =
document.querySelectorAll(".plus");

const minusButtons =
document.querySelectorAll(".minus");

/* CART */

let cartCount = 0;

/* CART TEXT */

const cartText =
document.querySelector(
".icon-box:last-child span"
);

/* ================= ADD BUTTON ================= */

addButtons.forEach((button)=>{

  button.addEventListener("click",()=>{

    /* HIDE ADD BUTTON */

    button.style.display = "none";

    /* SHOW QUANTITY BOX */

    const qtyBox =
    button.parentElement.querySelector(".qty-box");

    qtyBox.classList.remove("hidden");

    /* DEFAULT QTY */

    const qty =
    qtyBox.querySelector(".qty");

    qty.innerText = 1;

    /* UPDATE CART */

    cartCount++;

    updateCart();

  });

});

/* ================= PLUS BUTTON ================= */

plusButtons.forEach((button)=>{

  button.addEventListener("click",()=>{

    const qtyElement =
    button.parentElement.querySelector(".qty");

    let qty =
    parseInt(qtyElement.innerText);

    qty++;

    qtyElement.innerText = qty;

    /* UPDATE CART */

    cartCount++;

    updateCart();

    /* ANIMATION */

    button.parentElement.classList.add("active-cart");

    setTimeout(()=>{

      button.parentElement.classList.remove("active-cart");

    },300);

  });

});

/* ================= MINUS BUTTON ================= */

minusButtons.forEach((button)=>{

  button.addEventListener("click",()=>{

    const qtyBox =
    button.parentElement;

    const qtyElement =
    qtyBox.querySelector(".qty");

    let qty =
    parseInt(qtyElement.innerText);

    /* DECREASE */

    if(qty > 1){

      qty--;

      qtyElement.innerText = qty;

      cartCount--;

    }

    /* REMOVE ITEM */

    else{

      qtyBox.classList.add("hidden");

      const addButton =
      qtyBox.parentElement.querySelector(
      ".add-cart-btn"
      );

      addButton.style.display = "block";

      cartCount--;

    }

    /* FIX NEGATIVE */

    if(cartCount < 0){

      cartCount = 0;
    }

    /* UPDATE CART */

    updateCart();

  });

});

/* ================= UPDATE CART ================= */

function updateCart(){

  cartText.innerText =
  `Cart (${cartCount})`;

}

/* ================= SEARCH FILTER ================= */

const searchInput =
document.querySelector(".search-box input");

const products =
document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup",()=>{

  let value =
  searchInput.value.toLowerCase();

  products.forEach((product)=>{

    let title =
    product.querySelector("h3")
    .innerText
    .toLowerCase();

    if(title.includes(value)){

      product.style.display = "block";
    }

    else{

      product.style.display = "none";
    }

  });

});

 

/* ================= HERO AUTO SLIDER ================= */

const banners =
document.querySelectorAll(".banner");

let currentBanner = 0;

setInterval(()=>{

  banners.forEach((banner)=>{

    banner.style.opacity = "0.5";

  });

  banners[currentBanner].style.opacity = "1";

  currentBanner++;

  if(currentBanner >= banners.length){

    currentBanner = 0;
  }

},3000);

/* ================= PAGE LOAD ANIMATION ================= */

window.addEventListener("load",()=>{

  document.body.classList.add("loaded");

});

/* ================= SMOOTH SCROLL ================= */

document.documentElement.style.scrollBehavior =
"smooth";

 

let cart = JSON.parse(localStorage.getItem("cart")) || {};

function addToCart(name, price, image) {
  if (cart[name]) {
    cart[name].qty += 1;
  } else {
    cart[name] = { price, qty: 1, image };
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}

// SAVE CART
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartUI();
}

// UPDATE HEADER COUNT (optional but useful)
function updateCartUI() {
  let count = 0;

  Object.values(cart).forEach(item => {
    count += item.qty;
  });

  const cartText = document.querySelector(".icon-box:last-child span");
  if (cartText) {
    cartText.innerText = `Cart (${count})`;
  }
}

// PLUS BUTTON
function increaseQty(name) {
  if (cart[name]) {
    cart[name].qty += 1;
    saveCart();
  }
}

// MINUS BUTTON
function decreaseQty(name) {
  if (cart[name]) {
    cart[name].qty -= 1;

    if (cart[name].qty <= 0) {
      delete cart[name];
    }

    saveCart();
  }
}

/* ================= LOCATION DROPDOWN TOGGLE ================= */

function toggleLocation(){
  const dropdown = document.getElementById("locationDropdown");

  if(!dropdown) return;

  if(dropdown.style.display === "block"){
    dropdown.style.display = "none";
  } else {
    dropdown.style.display = "block";
  }
}

/* ================= SET LOCATION ================= */

function setLocation(place){
  const selected = document.getElementById("selected-location");
  const dropdown = document.getElementById("locationDropdown");

  if(selected){
    selected.innerText = place;
  }

  if(dropdown){
    dropdown.style.display = "none";
  }

  // save in browser
  localStorage.setItem("selectedLocation", place);
}

/* ================= FILTER LOCATION SEARCH ================= */

function filterLocation(value){
  const items = document.querySelectorAll("#locationList li");

  items.forEach((item)=>{
    const text = item.innerText.toLowerCase();

    if(text.includes(value.toLowerCase())){
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

/* ================= CLOSE WHEN CLICK OUTSIDE ================= */

document.addEventListener("click", function(e){

  const box = document.querySelector(".location-box");
  const dropdown = document.getElementById("locationDropdown");

  if(!box || !dropdown) return;

  if(!box.contains(e.target) && !dropdown.contains(e.target)){
    dropdown.style.display = "none";
  }

});

/* ================= LOAD SAVED LOCATION ================= */

window.addEventListener("load", ()=>{

  const saved = localStorage.getItem("selectedLocation");

  if(saved){
    const selected = document.getElementById("selected-location");

    if(selected){
      selected.innerText = saved;
    }
  }

});

/* =========================
   CONTACT FORM SCRIPT
========================= */

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");
  const successMsg = document.getElementById("successMsg");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    // Basic validation
    if (name === "" || email === "" || message === "") {
      successMsg.style.color = "red";
      successMsg.innerText = "Please fill all required fields!";
      return;
    }

    // Simulate sending message
    successMsg.style.color = "green";
    successMsg.innerText = `Thank you ${name}! Your message has been sent successfully.`;

    // Reset form
    form.reset();

    // Hide message after 4 seconds
    setTimeout(() => {
      successMsg.innerText = "";
    }, 4000);

    console.log("Contact Form Data:");
    console.log({ name, email, subject, message });
  });

});


// Contact page
// ==========================
// CONTACT FORM VALIDATION
// ==========================

const form = document.getElementById("contactForm");

// create success message box
const successMsg = document.createElement("p");
successMsg.className = "success-message";
form.appendChild(successMsg);

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  const nameError = name.nextElementSibling;
  const emailError = email.nextElementSibling;
  const subjectError = subject.nextElementSibling;
  const messageError = message.nextElementSibling;

  let isValid = true;

  // clear old errors
  document.querySelectorAll(".error").forEach(e => e.innerText = "");
  successMsg.innerText = "";

  // NAME
  if (name.value.trim() === "") {
    nameError.innerText = "Name is required";
    isValid = false;
  }

  // EMAIL
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email.value.trim() === "") {
    emailError.innerText = "Email is required";
    isValid = false;
  } else if (!emailPattern.test(email.value)) {
    emailError.innerText = "Enter valid email";
    isValid = false;
  }

  // SUBJECT
  if (subject.value.trim() === "") {
    subjectError.innerText = "Subject is required";
    isValid = false;
  }

  // MESSAGE
  if (message.value.trim() === "") {
    messageError.innerText = "Message is required";
    isValid = false;
  }

  // SUCCESS
  if (isValid) {
    successMsg.innerText = "Message sent successfully! Redirecting...";
    successMsg.style.color = "green";
    successMsg.style.marginTop = "10px";
    successMsg.style.fontWeight = "500";

    // redirect after 2 seconds
    setTimeout(() => {
      window.location.href = "404.html";
    }, 2000);
  }
});

// ==========================
// SCROLL ANIMATION
// ==========================

const elements = document.querySelectorAll(".scroll-animate");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

elements.forEach((el) => observer.observe(el));


// about us page
