const products = [
  { name: "Smartphone", category: "electronics", price: 12000, rating: 4.5, image: "image/smartphonev.jpg" },
  { name: "T-Shirt", category: "clothing", price: 500, rating: 4.2, image: "image/tshirt.jpeg" },
  { name: "Laptop", category: "electronics", price: 45000, rating: 4.8, image: "image/laptop.jpeg"},
  { name: "Jeans", category: "clothing", price: 1200, rating: 3.9, image: "image/jeans.jpeg" },
  { name: "Novel Book", category: "books", price: 300, rating: 4.7, image: "image/novel.jpeg" },
  { name: "Tablet", category: "electronics", price: 15000, rating: 4.1, image: "image/tablet.jpeg" }
];

const container = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const priceSort = document.getElementById("priceSort");
const ratingSort = document.getElementById("ratingSort");

// Initial render
renderProducts(products);

// Render function
function renderProducts(list) {
  container.innerHTML = "";
  list.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p class="price">₹${product.price}</p>
      <p class="rating">⭐ ${product.rating}</p>
    `;
    container.appendChild(card);
  });
}

// Event listeners
categoryFilter.addEventListener("change", applyFilters);
priceSort.addEventListener("change", applyFilters);
ratingSort.addEventListener("change", applyFilters);

// Filter and Sort Logic
function applyFilters() {
  let filtered = [...products];

  // Filter by category
  const category = categoryFilter.value;
  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  // Sort by price
  const price = priceSort.value;
  if (price === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (price === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  // Sort by rating
  const rating = ratingSort.value;
  if (rating === "high") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (rating === "low") {
    filtered.sort((a, b) => a.rating - b.rating);
  }

  renderProducts(filtered);
}
