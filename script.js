// Site Configuration
const site = {
  brand: "Sona Enterprises",
  tagline: "Custom Bags • Gift Pouches • Branding Made Easy",
  phone: "+91 98765 43210",
  email: "sales@sonaenterprises.example",
  address: "Chennai, India",
};

// Products Data
//const scrollContainer = document.querySelector('.image-scroll-container');
//const leftArrow = document.querySelector('.left-arrow');
//const rightArrow = document.querySelector('.right-arrow');

//leftArrow.addEventListener('click', () => {
  //scrollContainer.scrollLeft -= 200; // adjust scroll step as needed
//});

//rightArrow.addEventListener('click', () => {
  //scrollContainer.scrollLeft += 200;
//});

// Testimonials Data
const testimonials = [
  {
    quote: "Quality printing and timely delivery. Our customers loved the bags!",
    user: "Aarav N.",
    place: "Coimbatore, India",
  },
  {
    quote: "Beautiful jute pouches—exactly as pictured. Great for gift hampers.",
    user: "Mei Lin",
    place: "Singapore",
  },
  {
    quote: "Sturdy non‑woven totes at a great price. Will reorder soon!",
    user: "Rahul S.",
    place: "Chennai, India",
  },
];

// Initialize site content
function initSite() {
  document.getElementById('current-year').textContent = new Date().getFullYear();
  document.getElementById('site-phone').textContent = site.phone;
  document.getElementById('site-email').textContent = site.email;
  document.getElementById('site-address').textContent = site.address;
  renderProducts();
  renderTestimonials();
}

// Render Products
function renderProducts() {
  const container = document.getElementById('products-container');
  container.innerHTML = products.map(product => `
    <div class="group rounded-3xl bg-white/80 ring-1 ring-white/60 p-6 shadow hover:shadow-lg hover-lift transition">
      <div class="flex items-baseline justify-between">
        <h3 class="text-xl font-bold text-slate-900">${product.name}</h3>
        <span class="text-sm font-semibold px-3 py-1 rounded-full bg-slate-900/90 text-white">
          ${product.price}
        </span>
      </div>
      <p class="mt-2 text-slate-700">${product.blurb}</p>