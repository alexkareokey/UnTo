const ordersEl = document.getElementById("orders");
const email = localStorage.getItem("userEmail");
const orders = JSON.parse(localStorage.getItem("orders")) || [];

const myOrders = orders.filter(o => o.email === email);

if (myOrders.length === 0) {
  ordersEl.innerHTML = `
    <div class="empty">
      <h2>No orders yet</h2>
      <a href="shop.html">Start Shopping</a>
    </div>
  `;
} else {
  myOrders.forEach(order => {
    const total = order.items.reduce(
      (sum, i) => sum + i.price * i.qty,
      0
    );

    const div = document.createElement("div");
    div.className = "order";

    div.innerHTML = `
      <div class="order-header">
        <span class="order-date">${order.date}</span>
        <span class="order-status status-${order.status}">
          ${order.status}
        </span>
      </div>

      <ul>
        ${order.items
          .map(
            i => `
          <li>
            <div>
              <div class="item-name">${i.name}</div>
              <div class="item-meta">Size: ${i.size} • Qty: ${i.qty}</div>
            </div>
            <div>$${i.price * i.qty}</div>
          </li>
        `
          )
          .join("")}
      </ul>

      <strong>Total: $${total}</strong><br>
      <button class="reorder-btn">Re-order</button>
    `;

    div.querySelector(".reorder-btn").onclick = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];

      order.items.forEach(item => {
        const existing = cart.find(
          c => c.id === item.id && c.size === item.size
        );

        if (existing) existing.qty += item.qty;
        else cart.push({ ...item });
      });

      localStorage.setItem("cart", JSON.stringify(cart));
      window.location.href = "cart.html";
    };

    ordersEl.appendChild(div);
  });
}
