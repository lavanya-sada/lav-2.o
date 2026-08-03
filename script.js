// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count on page load
updateCartCount();

// Add to Cart
function addToCart(name, price) {
  let product = { name, price };

  cart.push(product);

  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  alert(name + " added to cart 🛒");
}

// Update cart count
function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}
document.querySelector(".contact-form button").addEventListener("click", function() {
  alert("Message sent successfully ✅");
});
// Select all steps
const steps = document.querySelectorAll(".step");

// Loop through each step
steps.forEach((step, index) => {
  step.addEventListener("click", () => {
    
    // Remove active class from all
    steps.forEach(s => s.classList.remove("active"));

    // Add active class to clicked one
    step.classList.add("active");

    // Show message
    alert("Step " + (index + 1) + " selected ✅");
  });
});
function applyOffer(product) {
  alert("🎉 Offer applied on " + product + "!");
}
const container = document.getElementById("scrollContainer");

let scrollStep = 1;

function autoScroll() {
  container.scrollLeft += scrollStep;

  // Reset when end reached
  if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
    container.scrollLeft = 0;
  }
}

// Run continuously
let scrollInterval = setInterval(autoScroll, 20);

/* Pause on hover */
container.addEventListener("mouseover", () => {
  clearInterval(scrollInterval);
});

container.addEventListener("mouseout", () => {
  scrollInterval = setInterval(autoScroll, 20);
});
const container = document.getElementById("scrollContainer");

let interval;

function startScroll() {
  interval = setInterval(() => {
    container.scrollLeft += 1;

    if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
      container.scrollLeft = 0;
    }
  }, 20);
}

window.addEventListener("load", startScroll);

// Pause on hover
container.addEventListener("mouseenter", () => {
  clearInterval(interval);
});

container.addEventListener("mouseleave", startScroll);