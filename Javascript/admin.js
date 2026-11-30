

// const role=localStorage.getItem("role");

// if(role !== "admin"){
//   alert("access denied");

//   window.location.href="../index..html";
// }

const totalUsers=document.getElementById("totalUsers");

fetch(`${api_url}/dashboard/users`)
.then(response=>response.json())
.then(data=>{
  totalUsers.textContent=data;
});
