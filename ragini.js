function searchSite() {
  let query = document.getElementById("search").value.toLowerCase().trim();

  if (query === "") {
    alert("Please type something to search!");
    return;
  }

  // 🎸 Instruments
  if (query.includes("guitar") || query.includes("piano") || query.includes("violin") || query.includes("instruments")) {
    window.location.href = "buy.html#instruments";
  }

  // 🎤 Microphones / Speakers
  else if (query.includes("mic") || query.includes("microphone") || query.includes("speaker")) {
    window.location.href = "buy.html#speakers";
  }

  // 🎧 Headphones
  else if (query.includes("headphone") || query.includes("earphone")) {
    window.location.href = "buy.html#headphones";
  }

  // 📚 Courses
  else if (query.includes("course") || query.includes("lesson") || query.includes("learn")) {
    window.location.href = "courses.html";
  }

  // 🎥 Tutorials
  else if (query.includes("tutorial") || query.includes("video")) {
    window.location.href = "tutorials.html";
  }

  // About / Contact
  else if (query.includes("about")) {
    window.location.href = "about.html";
  }
  else if (query.includes("contact")) {
    window.location.href = "contact.html";
  }

  // If nothing matches
  else {
    alert("No results found! Try searching for instruments, courses, or speakers.");
  }
}

//cart functionality to add the items to the cart and increase decrease the quantity of the items in the cart
// -------------------- CART MANAGEMENT --------------------

// Load cart from localStorage or start empty
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart back to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// -------------------- ADD TO CART --------------------
function addToCart(name, price, image) {
  // Check if item already exists
  let existingItem = cart.find(item => item.name === name);

  if (existingItem) {
    existingItem.quantity += 1; // increase quantity
  } else {
    cart.push({ name, price, image, quantity: 1 });
  }

  saveCart();
  alert(name + " added to cart!");
}

// -------------------- REMOVE ITEM --------------------
function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  displayCart();
}

// -------------------- CHANGE QUANTITY --------------------
function changeQuantity(index, amount) {
  if (cart[index].quantity + amount > 0) {
    cart[index].quantity += amount;
  } else {
    cart.splice(index, 1);
  }
  saveCart();
  displayCart();
}

// -------------------- DISPLAY CART --------------------
function displayCart() {
  let cartItems = document.getElementById("cart-items");
  let cartTotal = document.getElementById("cart-total");

  if (!cartItems || !cartTotal) return; // Run only on cart.html

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.quantity;

    let div = document.createElement("div");
    div.classList.add("cart-item");

    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" class="cart-img">
      <p>${item.name}</p>
      <p>₹${item.price}</p>
      <div class="quantity-controls">
        <button onclick="changeQuantity(${index}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="changeQuantity(${index}, 1)">+</button>
      </div>
      <p>₹${item.price * item.quantity}</p>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;

    cartItems.appendChild(div);
  });

  cartTotal.innerText = total;
}

// -------------------- UPDATE NAVBAR CART COUNT --------------------
function updateCartCount() {
  let count = cart.reduce((sum, item) => sum + item.quantity, 0);
  let cartIcon = document.querySelector(".cart-icon a");
  if (cartIcon) {
    cartIcon.setAttribute("data-count", count);
  }
}

// -------------------- RUN ON PAGE LOAD --------------------
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  displayCart(); // will only run on cart.html if cart-items exists
});

//checkout page functionality
function proceedToCheckout() {
  window.location.href = "checkout.html";
}
document.addEventListener("DOMContentLoaded", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let checkoutItems = document.getElementById("checkout-items");
    let checkoutTotal = document.getElementById("checkout-total");

    if (!checkoutItems || !checkoutTotal) return; // Run only on checkout.html

    checkoutItems.innerHTML = "";
    let total = 0;

     cart.forEach(item => {
    total += item.price * item.quantity;

    let p = document.createElement("p");
    p.textContent = `${item.name} x${item.quantity} - ₹${item.price * item.quantity}`;
    checkoutItems.appendChild(p);
  });

  checkoutTotal.textContent = total;
});

function buyNow(name, price) {
  // Clear existing cart
  cart = [];
  // Add the single item to cart
  cart.push({ name, price, image: '', quantity: 1 });
  saveCart();
  // Redirect to checkout
  window.location.href = "checkout.html";
}
