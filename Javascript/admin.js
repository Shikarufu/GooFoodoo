const role = localStorage.getItem("role");

if (role !== "Admin") {
  // alert("access denied");
  console.log("Wait who are you");

  // window.location.href="../index..html";
}

const content = document.getElementById("content"),
  dashboardLink = document.getElementById("dashboardLink"),
  ordersLink = document.getElementById("ordersLink"),
  usersLink = document.getElementById("usersLink"),
  logoutLink = document.getElementById("logoutLink"),
  revenueLink = document.getElementById("revenueLink");
productLink = document.getElementById("productLink");

function loadDashboardStat() {
  const totalUsers = document.getElementById("totalUsers"),
    totalOrders = document.getElementById("totalOrders"),
    revenue = document.getElementById("revenue");

  // total users
  fetch(`${api_url}/users/dashboard/users`)
    .then((response) => response.json())
    .then((data) => {
      totalUsers.textContent = data;
    });

  // total orders
  fetch(`${api_url}/users/dashboard/orders`)
    .then((r) => r.json())
    .then((d) => {
      totalOrders.textContent = d;
    });
  // revenue
  fetch(`${api_url}/users/dashboard/revenue`)
    .then((r) => r.json())
    .then((d) => {
      revenue.textContent = "$" + d.toFixed(2);
    });
}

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

fetch(`${api_url}/users/dashboard/recent-orders`)
  .then((r) => r.json())
  .then((d) => {
    renderOrder(d);
  });

document.querySelectorAll(".nav-link").forEach((item) => {
  item.addEventListener("click", () => {
    document
      .querySelectorAll(".nav-link")
      .forEach((x) => x.classList.remove("active"));
    // tmr do revenue

    item.classList.add("active");
  });
});

logoutLink.addEventListener("click", () => {
  localStorage.removeItem("userId");
  document.body.classList.add("fade-out");
  setTimeout(() => {
    window.location.href = "../index.html";
  }, 500);
});

function loadProductData() {
  fetch(`${api_url}/products/allProducts`)
    .then((r) => r.json())
    .then((d) => {
      let container = document.getElementById("productsContainer");

      container.innerHTML = "";
      d.forEach((p) => {
        const rawImg = (p.img ?? "").trim();
        const fileName = rawImg
          .replace(/^(\.\.\/)+/, "")
          .replace(/^images\//, "");
        const imgSrc = rawImg.startsWith("http")
          ? rawImg
          : fileName
            ? `../images/${fileName}`
            : "";
        container.innerHTML += `
        <tr>
          <td>${p.id}</td>
          <td><img src="${imgSrc}" alt="${p.name ?? ""}" style="width: 50px; height: 50px; object-fit: cover;"></td>
          <td>${p.name}</td>
          <td>$${p.price}</td>
          <td>${p.category}</td>
          <td>
            <div class="btn">
              <button id="editBtn" onclick="editProduct(${p.id})">Edit</button>
              <button id="deleteBtn" onclick="deleteProduct(${p.id})">Delete</button>
            </div>
          </td>
        </tr>
      `;
      });
    });
}

const successModal = document.getElementById("successModal"),
  okBtn = document.getElementById("okBtn"),
  closeBtn=document.getElementById("closeBtn"),
  closeBtn1=document.getElementById("closeBtn1");

closeBtn.addEventListener("click",()=>{
  productModal.classList.remove("show");
});

closeBtn1.addEventListener("click",()=>{
  productModalUpdate.classList.remove("show");
});

function deleteProduct(id) {
  fetch(`${api_url}/products/${id}`, {
    method: "DELETE",
  }).then(() => {
    successModal.classList.add("show");
    msg.textContent = "Deletd Successfull";
    loadProduct();
  });
}
const productModalUpdate = document.getElementById("productModalUpdate"),
  productNameUpdate = document.getElementById("productNameUpdate"),
  productPriceUpdate = document.getElementById("productPriceUpdate"),
  productCategoryUpdate = document.getElementById("productCategoryUpdate"),
  productImgUpdate = document.getElementById("productImgUpdate"),
  updateBtn = document.getElementById("updateBtn");

let currentId = null;
function editProduct(id) {
  fetch(`${api_url}/products/${id}`)
    .then((r) => {
      if (!r.ok) console.log(`${r.status}`);
      return r.json();
    })
    .then((d) => {
      currentId = d.id;
      productNameUpdate.value = d.name;
      productPriceUpdate.value = d.price;
      productCategoryUpdate.value = d.category;
      productImgUpdate.value = d.img;
      productModalUpdate.classList.add("show");
    });
}
const msg = document.getElementById("msg");
updateBtn.addEventListener("click", () => {
  const updateProduct = {
    name: productNameUpdate.value,
    price: Number(productPriceUpdate.value),
    category: productCategoryUpdate.value,
    img: productImgUpdate.value,
  };

  fetch(`${api_url}/products/${currentId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(updateProduct),
  }).then(() => {
    successModal.classList.add("show");
    msg.textContent = "Updated Successfull";
    loadProduct();
  });
});

okBtn.addEventListener("click", () => {
  successModal.classList.remove("show");
  productModalUpdate.classList.remove("show");
});

function loadProduct() {
  content.innerHTML = `
    <div class="section-header">
      <h1>
        Production
      </h1>

      <button class="add-btn" id="addProductBtn">
        + add product
      </button>
    </div>
    <div class="container">
      <table class="products-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody id="productsContainer">
        </tbody>
      </table>
    </div>
  `;
  const addProduct = document.getElementById("addProductBtn");

  addProduct.addEventListener("click", () => {
    currentId = null;
    productName.value = "";
    productPrice.value = "";
    productCategory.value = "";
    productImg.value = "";
    productModal.classList.add("show");
  });

  loadProductData();
}

const productModal = document.getElementById("productModal"),
  savedProduct = document.getElementById("savedProduct");
// input variable
const productName = document.getElementById("productName"),
  productPrice = document.getElementById("productPrice"),
  productCategory = document.getElementById("productCategory"),
  productImg = document.getElementById("productImg");

savedProduct.addEventListener("click", () => {
  productModal.classList.remove("show");
  const product = {
    name: productName.value.trim() ?? "",
    price: Number(productPrice.value) ?? "",
    category: productCategory.value.trim() ?? "",
    img: productImg.value.trim() ?? "",
  };

  fetch(`${api_url}/products/addProduct`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(product),
  }).then(() => {
    loadProduct();
  });
});

function loadRevenueData() {
  fetch(`${api_url}/users/dashboard/revenue`)
    .then((r) => r.json())
    .then((d) => {
      document.getElementById("totalRevenue").textContent = d;
    });

  fetch(`${api_url}/users/dashboard/orders`)
    .then((r) => r.json())
    .then((d) => {
      document.getElementById("revenueOrders").textContent = d;
    });
}

function loadRevenue() {
  content.innerHTML = `
    <div class="section-header">
      <h1>
          💰 Revenue
      </h1>
    </div>
    <div class="stats">
        <div class="card">
            <h3>
                Total Revenue
            </h3>
            <h1 id="totalRevenue">
                $0
            </h1>
        </div>
        <div class="card">
            <h3>
                Total Orders
            </h3>
            <h1 id="revenueOrders">
                0
            </h1>
        </div>
    </div>
  `;

  loadRevenueData();
}

function loadDashboard() {
  content.innerHTML = `
    <h1>Dashboard</h1>

    <div class="stats">
      <div class="card">
        <h3>Total Orders</h3>
        <h2 id="totalOrders">0</h2>
      </div>

      <div class="card">
        <h3>Revenue</h3>
        <h2 id="revenue">$0</h2>
      </div>

      <div class="card">
        <h3>Users</h3>
        <h2 id="totalUsers">0</h2>
      </div>
    </div>
    <section class="recent-order-card">
      <div class="recent-order-header">
        <h2>Recent Orders</h2>
        <span class="order-subtitle">Lastest Activity</span>
      </div>

      <div class="table-responsive">
        <table  class="order-table">
          <thead>
            <tr>
              <th>Order Id</th>
              <th>Customer Name</th>
              <th>Total</th>
              <th>Payment Method</th>
            </tr>
          </thead>
          <tbody id="recentOrders">

          </tbody>

        </table>
      </div>
    </section>
  `;
  loadDashboardStat();
}

function loadOrders() {
  content.innerHTML = `
    <div class="section-header">
      <h1>📦 Orders</h1>
    </div>
    <div class="container">
      <table class="orders-table">
        <thead>
          <tr>
            <th>Id</th>
            <th>Customer Name</th>
            <th>Payment</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody id="orders-table">
          
        </tbody>

      </table>
    </div>
  `;

  fetch(`${api_url}/users/dashboard/allOrders`)
    .then((r) => r.json())
    .then((d) => {
      const ordersTable = document.getElementById("orders-table");

      d.forEach((order) => {
        ordersTable.innerHTML += `
        <td>${order.id ?? "No Id"}</td>
        <td>${order.customerName ?? "No Name"}</td>
        <td>${order.paymentMethod ?? "No Payment"}</td>
        <td>$${order.total ?? "No Total"}</td>
        <td>
          <span class="status delivered">Delivered</span>
        </td>
      `;
      });
    });
}

function loadUsersData() {
  fetch(`${api_url}/users/dashboard/allUsers`)
    .then((r) => r.json())
    .then((d) => {
      const table = document.getElementById("userstable");
      table.innerHTML = "";
      d.forEach((r) => {
        table.innerHTML += `
        <tr>
          <td>${r.id}</td>
          <td>${r.name}</td>
          <td>${r.email}</td>
          <td>
            <span class="role-badge ${r.role}">
              ${r.role}
            </span>
          </td>
        </tr>
      `;
      });
    });
}

function loadUsers() {
  content.innerHTML = `
    <div class="section-header">
      <h2>👥 Users</h2>
      <span id="msg"></span>
    </div>

    <div class="table-card">
      <input type="text" placeholder="Search user..." id="searchUsers" class="search-box">
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody id="userstable">

        </tbody>
      </table>
    </div>
  `;

  const searchInput = document.getElementById("searchUsers"),
    msg = document.getElementById("msg");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const keyword = this.value.toLowerCase();
      document.querySelectorAll("#userstable tr").forEach((r) => {
        r.style.display = r.textContent.toLowerCase().includes(keyword)
          ? ""
          : "none";
      });
    });
  } else {
    msg.textContent = "No data";
  }

  loadUsersData();
}

dashboardLink.addEventListener("click", loadDashboard);
ordersLink.addEventListener("click", loadOrders);
usersLink.addEventListener("click", loadUsers);
revenueLink.addEventListener("click", loadRevenue);
productLink.addEventListener("click", loadProduct);

loadDashboard();
