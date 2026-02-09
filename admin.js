if (localStorage.getItem("role") !== "admin") {
  window.location.href = "login.html";
}

const adminOrdersEl = document.getElementById("adminOrders");
const dailySalesEl = document.getElementById("dailySales");

let orders = JSON.parse(localStorage.getItem("orders")) || [];

/* ===== Calculate Daily Sales ===== */
function calculateDailySales() {
  const sales = {};

  orders
    .filter(order => order.status === "Delivered")
    .forEach(order => {
      const day = new Date(order.date).toISOString().split("T")[0];

      const orderTotal = order.items.reduce(
        (sum, item) => sum + item.price * item.qty,
        0
      );

      sales[day] = (sales[day] || 0) + orderTotal;
    });

  renderDailySales(sales);
}

/* ===== Render Daily Sales ===== */
function renderDailySales(sales) {
  dailySalesEl.innerHTML = "";

  const days = Object.keys(sales);

  if (days.length === 0) {
    dailySalesEl.innerHTML = "<p>No delivered orders yet.</p>";
    return;
  }

  days
    .sort((a, b) => new Date(b) - new Date(a))
    .forEach(day => {
      const div = document.createElement("div");
      div.className = "sale-day";

      div.innerHTML = `
        <span class="sale-date">${day}</span>
        <span class="sale-total">$${sales[day].toFixed(2)}</span>
      `;

      dailySalesEl.appendChild(div);
    });
}

/* ===== Render Orders ===== */
function renderAdminOrders() {
  adminOrdersEl.innerHTML = "";

  orders.forEach(order => {
    const div = document.createElement("div");
    div.style.background = "#fff";
    div.style.padding = "15px";
    div.style.marginBottom = "15px";
    div.style.borderRadius = "12px";
    div.style.boxShadow = "0 8px 20px rgba(0,0,0,0.08)";

    const total = order.items.reduce(
      (sum, i) => sum + i.price * i.qty,
      0
    );

    div.innerHTML = `
      <strong>${order.email}</strong><br>
      <small>${order.date}</small><br>
      <strong>Total: $${total}</strong><br><br>

      Status:
      <select>
        <option ${order.status === "Processing" ? "selected" : ""}>Processing</option>
        <option ${order.status === "Shipped" ? "selected" : ""}>Shipped</option>
        <option ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
      </select>
    `;

    div.querySelector("select").onchange = e => {
      order.status = e.target.value;
      localStorage.setItem("orders", JSON.stringify(orders));
      calculateDailySales(); // 🔄 update totals live
    };

    adminOrdersEl.appendChild(div);
  });
}

/* ===== Init ===== */
renderAdminOrders();
calculateDailySales();
