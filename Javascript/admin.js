

// const role=localStorage.getItem("role");

// if(role !== "admin"){
//   alert("access denied");

//   window.location.href="../index..html";
// }

const totalUsers=document.getElementById("totalUsers"),
      totalOrders=document.getElementById("totalOrders");

// total users
fetch(`${api_url}/dashboard/users`)
.then(response=>response.json())
.then(data=>{
  totalUsers.textContent=data;
});

// total orders
fetch(`${api_url}/dashboard/orders`)
.then(r=>r.json())
.then(d=>{
  totalOrders.textContent=d;
});
