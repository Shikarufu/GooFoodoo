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
fetch(`${api_url}/dashboard/recent-orders`)
  .then((r) => r.json())
  .then((d) => {
    const tBody = document.getElementById("recentOrders");

    d.forEach((order) => {
      tBody.innerHTML += `
      <tr>
        <td>
          #${order.id}
        </td>

        <td>
          ${order.customerName}
        </td>

        <td>
          $${order.total}
        </td>

        <td>
          ${order.paymentMethod}
        </td>
      </tr>
    `;
    });
  });
