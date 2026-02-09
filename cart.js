if (localStorage.getItem("loggedIn") !== "true") {
  window.location.href = "login.html";
}

const cartItemsEl = document.getElementById("cartItems");
const totalEl = document.getElementById("total");
const placeOrderBtn = document.getElementById("placeOrder");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  cartItemsEl.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <img src="${item.img}" />
      <div>
        <h3>${item.name}</h3>
        <p>$${item.price} × ${item.qty}</p>
      </div>
      <button>Remove</button>
    `;

    div.querySelector("button").addEventListener("click", () => {
      cart = cart.filter(p => p.id !== item.id);
      localStorage.setItem("cart", JSON.stringify(cart));
      renderCart();
    });

    cartItemsEl.appendChild(div);
  });

  totalEl.textContent = total;
}

placeOrderBtn.onclick = () => {
  if (cart.length === 0) {
    alert("Your cart is empty ❗");
    return;
  }

  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const email = localStorage.getItem("userEmail");

  orders.push({
    id: Date.now(),
    email,
    items: cart,
    status: "Processing",
    date: new Date().toLocaleString()
  });

  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.removeItem("cart");

  alert("Order placed ✔️");
  window.location.href = "orders.html";
};


renderCart();
