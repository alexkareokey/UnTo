if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "login.html";
}

const defaultProducts = [
  {
    id: 1,
    name: "Hoodie",
    price: 49,
    category: "apparel",
    sizes: ["S", "M", "L", "XL"],
    img: "https://picsum.photos/300/200?1"
  },
  {
    id: 2,
    name: "Sneakers",
    price: 89,
    category: "shoes",
    sizes: ["40", "41", "42", "43", "44"],
    img: "https://picsum.photos/300/200?2"
  }
];

let products = JSON.parse(localStorage.getItem("products")) || defaultProducts;
localStorage.setItem("products", JSON.stringify(products));

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const productsEl = document.getElementById("products");
const cartCountEl = document.getElementById("cartCount");
const filterEl = document.getElementById("filter");

function updateCartCount() {
  cartCountEl.textContent = cart.reduce((s, i) => s + i.qty, 0);
}

function renderProducts(category = "all") {
  productsEl.innerHTML = "";

  products
    .filter(p => category === "all" || p.category === category)
    .forEach(product => {
      const div = document.createElement("div");
      div.className = "product";

      const sizeOptions = product.sizes
        .map(s => `<option value="${s}">${s}</option>`)
        .join("");

      div.innerHTML = `
        <img src="${product.img}">
        <h3>${product.name}</h3>
        <p>$${product.price}</p>
        <select class="size">${sizeOptions}</select>
        <button>Add to Cart</button>
      `;

      div.querySelector("button").onclick = () => {
        const size = div.querySelector(".size").value;

        const existing = cart.find(
          i => i.id === product.id && i.size === size
        );

        if (existing) existing.qty++;
        else cart.push({ ...product, size, qty: 1 });

        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
      };

      productsEl.appendChild(div);
    });
}

filterEl.onchange = e => renderProducts(e.target.value);

updateCartCount();
renderProducts();
