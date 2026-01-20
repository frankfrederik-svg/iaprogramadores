const products = [
  { id: 1, name: "Camiseta DevØX", price: 79, img: "https://m.media-amazon.com/images/I/314VZv0mnsL._AC_.jpg" },
  { id: 2, name: "Moletom DevØX", price: 159, img: "https://m.media-amazon.com/images/I/31-Rap2pPBL._AC_.jpg" },
  { id: 3, name: "Boné DevØX", price: 59, img: "https://m.media-amazon.com/images/I/21M-OVdFoiL._AC_.jpg" },
  { id: 4, name: "Jaqueta DevØX", price: 199, img: "https://m.media-amazon.com/images/I/31W0xV+wyVL._AC_.jpg" }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");
const cartCount = document.getElementById("cart-count");

products.forEach(p => {
  const div = document.createElement("div");
  div.className = "product";
  div.innerHTML = `
    <img src="${p.img}">
    <h3>${p.name}</h3>
    <p>R$ ${p.price}</p>
    <button onclick="addToCart(${p.id})">Adicionar</button>
  `;
  productList.appendChild(div);
});

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateCart();
}

function updateCart() {
  cartItems.innerHTML = "";
  let sum = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - R$ ${item.price}`;
    cartItems.appendChild(li);
    sum += item.price;
  });

  total.textContent = sum;
  cartCount.textContent = cart.length;
}

function checkout() {
  if(cart.length === 0) {
    alert("Seu carrinho está vazio!");
    return;
  }

  alert("Compra realizada com sucesso!");
  cart = [];
  updateCart();
}