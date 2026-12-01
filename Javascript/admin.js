// const role=localStorage.getItem("role");

// if(role !== "admin"){
//   alert("access denied");

//   window.location.href="../index..html";
// }

const totalUsers = document.getElementById("totalUsers"),
  totalOrders = document.getElementById("totalOrders"),
  revenue = document.getElementById("revenue");

// total users
fetch(`${api_url}/dashboard/users`)
  .then((response) => response.json())
  .then((data) => {
    totalUsers.textContent = data;
  });

// total orders
fetch(`${api_url}/dashboard/orders`)
  .then((r) => r.json())
  .then((d) => {
    totalOrders.textContent = d;
  });
// revenue
fetch(`${api_url}/dashboard/revenue`)
  .then((r) => r.json())
  .then((d) => {
    revenue.textContent = "$" + d.toFixed(2);
  });
// recent orders

function renderOrder(orders = []) {
  const tbody = document.getElementById("recentOrders");
  if (!tbody) return;
  tbody.innerHTML = "";
  if (!Array.isArray(orders) || orders.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="4" class="empty-state">No recent orders found</td>
      </tr>
    `;

    return;
  }
  const fragment = document.createDocumentFragment();

  orders.forEach((order) => {
    const tr = document.createElement("tr");

    const idCell = document.createElement("td");
    idCell.className = "order-id";
    // either id or empty
    idCell.textContent = `#${order.id ?? ""}`;

    const customerCell = document.createElement("td");
    customerCell.textContent = `${order.customerName ?? "Guest"}`;

    const totalCell = document.createElement("td");
    totalCell.className = "order-total";
    const numericTotal = Number(order.total ?? 0);
    totalCell.textContent = `$${numericTotal.toFixed(2)}`;

    const paymentCell = document.createElement("td");
    const badge = document.createElement("span");
    badge.className = "payment-badge";
    badge.textContent = order.paymentMethod ?? "N/A";
    paymentCell.appendChild(badge);

    tr.append(idCell, customerCell, totalCell, paymentCell);
    fragment.appendChild(tr);
  });

  tbody.appendChild(fragment);
}

fetch(`${api_url}/dashboard/recent-orders`)
  .then((r) => r.json())
  .then((d) => {
    renderOrder(d);
  });

document.querySelectorAll(".nav-link").forEach((item) => {
  item.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-link")
      .forEach((x) => x.classList.remove("active"));

    item.classList.add("active");
  });
});
