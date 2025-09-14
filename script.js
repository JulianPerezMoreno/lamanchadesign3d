const products = [
  { id: 1, name: "Figura Dragon Ball", price: 20, image: "assets/img/camiseta.jpg" },
  { id: 2, name: "Cuelga llaves Virgen El Rocio", price: 15, image: "assets/img/gorra.jpg" },
  { id: 3, name: "Miniaturas Juego Mesa WarGames", price: 35, image: "assets/img/sudadera.jpg" }
];

const cart = [];

function renderProducts() {
  const list = document.getElementById("product-list");
  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";
    div.innerHTML = `
      <img src="${p.image}" alt="${p.name}" />
      <h3>${p.name}</h3>
      <p>€${p.price}</p>
      <button onclick="addToCart(${p.id})">Añadir al carrito</button>
    `;
    list.appendChild(div);
  });
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  document.getElementById("cart-count").textContent = cart.length;
  const items = document.getElementById("cart-items");
  items.innerHTML = "";
  let total = 0;
  cart.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.name} - €${p.price}`;
    items.appendChild(li);
    total += p.price;
  });
  document.getElementById("cart-total").textContent = total;
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("hidden");
}

function checkout() {
  alert("Gracias por tu compra!");
  cart.length = 0;
  updateCart();
  toggleCart();
}

renderProducts();
