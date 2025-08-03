const products = [
  {
    title: "Smartphone",
    category: "electronics",
    price: 12000,
    rating: 4.5,
    image: "images/smartphone.jpeg"
  },
  {
    title: "Jeans",
    category: "fashion",
    price: 1500,
    rating: 4.2,
    image: "images/jeans.jpeg"
  },
  {
    title: "Headphones",
    category: "electronics",
    price: 2200,
    rating: 4.8,
    image: "images/headphones.jpeg"
  }
];

const productContainer = document.getElementById("productContainer");
const categoryFilter = document.getElementById("categoryFilter");
const sortOption = document.getElementById("sortOption");

function displayProducts(productList) {
  productContainer.innerHTML = "";

  productList.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}">
      <div class="product-title">${product.title}</div>
      <div class="product-price">₹${product.price}</div>
      <div class="product-rating">Rating: ${product.rating}</div>
    `;

    productContainer.appendChild(card);
  });
}

function filterAndSortProducts() {
  let filteredProducts = [...products];

  // Filter by category
  const selectedCategory = categoryFilter.value;
  if (selectedCategory !== "all") {
    filteredProducts = filteredProducts.filter(product => product.category === selectedCategory);
  }

  // Sort by selected option
  const selectedSort = sortOption.value;
  switch (selectedSort) {
    case "priceLowHigh":
      filteredProducts.sort((a, b) => a.price - b.price);
      break;
    case "priceHighLow":
      filteredProducts.sort((a, b) => b.price - a.price);
      break;
    case "ratingHighLow":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
  }

  displayProducts(filteredProducts);
}

// Event listeners
categoryFilter.addEventListener("change", filterAndSortProducts);
sortOption.addEventListener("change", filterAndSortProducts);

// Initial load
displayProducts(products);
