/* ==========================
   DARK MODE
========================== */
document.addEventListener("DOMContentLoaded", () => {
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
  }
});
function toggleDarkMode() {
  document.body.classList.toggle("dark");
  localStorage.setItem("darkMode", document.body.classList.contains("dark"));
}

/* ==========================
   SCROLL REVEAL
========================== */
function revealOnScroll() {
  let elements = document.querySelectorAll(".reveal");
  elements.forEach(el => {
    let top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
document.addEventListener("DOMContentLoaded", revealOnScroll);

/* ==========================
   PRODUCTS PAGE ONLY
========================== */
const products = [
  { name: "Granola Bar", price: 2.5, img: "https://images.unsplash.com/photo-1524182576065-8a26f1e59c31" },
  { name: "Mixed Nuts", price: 3.0, img: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0" },
  { name: "GF Cookies", price: 4.0, img: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38" }
];

document.addEventListener("DOMContentLoaded", () => {
  if (document.body.id === "products-page") {
    loadProducts();
  }
});

function loadProducts() {
  const container = document.querySelector("#product-list");
  if (!container) return;

  products.forEach(p => {
    container.innerHTML += `
      <div class="product-card reveal">
        <img class="product-img" src="${p.img}">
        <h3>${p.name}</h3>
        <p class="product-price">$${p.price}</p>
      </div>
    `;
  });

  revealOnScroll();
}

/* ==========================
   SEARCH FILTER
========================== */
function filterProducts() {
  let query = document.querySelector("#searchBar").value.toLowerCase();
  document.querySelectorAll(".product-card").forEach(card => {
    let name = card.querySelector("h3").innerText.toLowerCase();
    card.style.display = name.includes(query) ? "block" : "none";
  });
}
// Register Form
const registerForm = document.getElementById('register-form');
if(registerForm){
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Registered successfully!');
    registerForm.reset();
  });
}

// Contact Form
const contactForm = document.getElementById('contact-form');
if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent!');
    contactForm.reset();
  });
}
// Add to cart
function addToCart(productName){
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cart.push(productName);
  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${productName} added to cart!`);
}

// Filter products
function filterProducts(){
  const query = document.getElementById('searchBar').value.toLowerCase();
  document.querySelectorAll('.product-card').forEach(card => {
    const name = card.dataset.name.toLowerCase();
    card.style.display = name.includes(query) ? 'block' : 'none';
  });
}

// On cart page - display items
function displayCart(){
  const cartContainer = document.getElementById('cart-items');
  const cartEmpty = document.getElementById('cart-empty');
  if(!cartContainer) return;
  
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  cartContainer.innerHTML = '';
  
  if(cart.length === 0){
    cartEmpty.style.display = 'block';
  } else {
    cartEmpty.style.display = 'none';
    const ul = document.createElement('ul');
    cart.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      ul.appendChild(li);
    });
    cartContainer.appendChild(ul);
  }
}

// Run displayCart if on cart page
if(document.getElementById('cart-container')){
  displayCart();
}
