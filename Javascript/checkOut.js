// import {cartProduct} from './main.js';

const backBtn = document.getElementById("backBtn");
const methods = document.querySelectorAll(".method"),
  pages = document.querySelectorAll(".page"),
  steps = document.querySelectorAll(".step");

let currentStep = 0,
  selectedPayment = "Card";

// load cart from storage
let cartProduct = JSON.parse(localStorage.getItem("cartProduct")) || [];

const deliveryFee = 0.5;

// const api_url="https://goofoodoobackend-production.up.railway.app";

// steps.forEach((step,index)=>{
//   step.addEventListener("click",()=>{
//     if(index <= currentStep){
//       gotoStep(index);
//     }
//   });
// });

backBtn.addEventListener("click", (e) => {
  e.preventDefault();

  document.body.classList.add("fade-in");
  setTimeout(() => {
    window.location.href = "../index.html";
  }, 500);
});

// methods.forEach((method) => {
//   method.addEventListener("click", () => {
//     methods.forEach(item=>
//       item.classList.remove("active")
//     );
//     method.classList.add("active");
//   });
// });

// function area

function renderCart() {
  // El=element
  const container = document.getElementById("cartItems"),
    subtotalEl = document.getElementById("subtotal"),
    totalEl = document.getElementById("total");

  if (cartProduct.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <i class="fa-solid fa-cart-shopping"></i>
        <h3>Your cart is empty</h3>
        <p>Go to add some Food or Drink</p>
      </div>
    `;
    subtotalEl.textContent = "$0.00";
    totalEl.textContent = "$0.00";
    return;
  }

  let subtotal = 0;
  container.innerHTML = cartProduct
    .map((item, index) => {
      const price = parseFloat(item.price.replace("$", "")),
        qty = item.quantity || 1;

      subtotal += price * qty;

      return `
      <div class="cart-item">
        <img src="../${item.image}" alt="${item.name}"/>
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="price">${item.price}</div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${index},-1)">-</button>
            <span>${qty}</span>
            <button class="qty-btn" onclick="changeQty(${index},1)">+</button>
          </div>
        </div>
        <div style="font-weight=700; min-width=70px; text-align:right;">
          $${(price * qty).toFixed(2)}
        </div>
      </div> 
    `;
    })
    .join("");
  subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  totalEl.textContent = `$${(subtotal + deliveryFee).toFixed(2)}`;
}

function changeQty(index, delta) {
  if (!cartProduct[index].quantity) {
    cartProduct[index].quantity = 1;
  }

  cartProduct[index].quantity += delta;

  if (cartProduct[index].quantity < 1) {
    cartProduct.splice(index, 1);
  }

  localStorage.setItem("cartProduct", JSON.stringify(cartProduct));
  renderCart();
}

function gotoStep(step) {
  pages.forEach((p) => p.classList.remove("active"));

  steps.forEach((s) => s.classList.remove("active", "completed"));

  pages[step].classList.add("active");

  for (let i = 0; i <= step; i++) {
    steps[i].classList.add(i === step ? "active" : "completed");
  }

  currentStep = step;

  if (currentStep === 3) {
    updatePreview();
  }

  // pages.forEach(page=>
  //   page.classList.remove("active")
  // );

  // steps.forEach(stepE=>
  //   stepE.classList.remove("active")
  // );

  // pages[step].classList.add("active");

  // // loop
  // for(let i=0;i<=step;i++){
  //   steps[i].classList.add("active");
  // }
  // currentStep=step;
}

// cartProduct.length=0;
const userId = localStorage.getItem("userId");
let fullName = null;
fetch(`${api_url}/users/${userId}`)
  .then((response) => response.json())
  .then((user) => {
    fullName = user.name;
  });
// preview
function updatePreview() {
  const previewItems = document.getElementById("previewItems"),
    previewAddress = document.getElementById("previewAddress");
  let html = "";
  let total = 0;

  cartProduct.forEach((item) => {
    const price = parseFloat(item.price.replace("$", ""));
    // check falsy value
    const qty = item.quantity || 1;
    total += price * qty;

    html += `
      <div style="display:flex; justify-content:space-between; margin-bottom:.4rem;">
        <span>${item.name} x ${qty}</span>
        <span>$${(price * qty).toFixed(2)}</span>
      </div>
    `;
  });
  previewItems.innerHTML = html || "<p>No items</p>";
  document.getElementById("previewTotal").textContent =
    `$${(total + deliveryFee).toFixed(2)}`;

  // address
  const street = document.getElementById("street").value || "",
    city = document.getElementById("city").value || "";
  previewAddress.textContent = `${fullName}, ${street}, ${city}`;

  // payment
  const activeMethod = document.querySelector(".method.active");
  document.getElementById("previewPayment").textContent = selectedPayment;
}
// payment method

const paymentContainer = document.getElementById("paymentContainer");

function setUpCard() {
  const cardPreviewNumber = document.getElementById("cardPreviewNumber"),
    cardPreviewName = document.getElementById("cardPreviewName"),
    cardPreviewExpires = document.getElementById("cardPreviewExpires"),
    cardNumber = document.getElementById("cardNumber"),
    expiry = document.getElementById("expiry"),
    cardHolder = document.getElementById("cardHolder");

  cardNumber.addEventListener("input", () => {
    cardPreviewNumber.textContent = cardNumber.value || "**** **** **** ****";
  });

  expiry.addEventListener("input", () => {
    cardPreviewExpires.textContent = expiry.value || "MM/YY";
  });

  cardHolder.addEventListener("input", () => {
    cardPreviewName.textContent = cardHolder.value.toUpperCase() || "Your name";
  });
}

// this section will change form base on the type of payment

showCardForm();

function showCardForm() {
  paymentContainer.innerHTML = `
    <!-- card -preview  -->
    <div class="payment-form" id="cardForm">
      <div class="form-group">
        <label>Card Number</label>
        <input id="cardNumber" type="text" placeholder="1234 5678 9101" maxlength="19" />
      </div>
      <div class="small-input">
        <div class="form-group">
          <label>Expiry</label>
          <input id="expiry" type="text" placeholder="MM/YY" maxlength="5" />
        </div>
        <div class="form-group">
          <label>CVV</label>
          <input type="text" placeholder="123" maxlength="4" />
        </div>
      </div>
      <div class="form-group">
        <label>Card Holder</label>
        <input  id="cardHolder" type="text" placeholder="Your name" maxlength="19" />
      </div>
    </div>
    
    
    <div class="card-preview">
      <div class="card-logo">VISA</div>

      <div id="cardPreviewNumber">**** **** **** ****</div>

      <div class="card-bottom">
        <div>
          <span>Card Holder</span>
          <p id="cardPreviewName">Your Name</p>
        </div>

        <div>
          <span>Expires</span>
          <p id="cardPreviewExpires">MM/YY</p>
        </div>
      </div>
    </div>

    
  `;

  setUpCard();
}

function showPaypalForm() {
  paymentContainer.innerHTML = `

    <div class="paypal-panel">

      <h2>
          PayPal
      </h2>

      <p style="margin-bottom:1rem;">
          Fast & Secure Checkout
      </p>

      <div class="inpuT">
        <label>Email</label>
        <input
          style="margin-bottom:1rem;"
          type="email"
          placeholder="PayPal Email"
        >
        <label>Password</label>
        <input
          type="password"
          placeholder="Password"
        >
      </div>


    </div>

  `;
}

function showCashForm() {
  paymentContainer.innerHTML = `

    <div class="cash-panel">

      <div class="money">

          💵 💵 💵

      </div>

      <div class="bike">

          🏍️

      </div>

      <h2>

          Cash On Delivery

      </h2>

      <p>

          Pay directly to the driver
          when your food arrives.

      </p>

    </div>

  `;
}

// payment click
document.querySelectorAll(".method").forEach((m) => {
  m.addEventListener("click", () => {
    document
      .querySelectorAll(".method")
      .forEach((x) => x.classList.remove("active"));

    m.classList.add("active");

    selectedPayment = m.querySelector("span")?.textContent || m.dataset.method;
    if (selectedPayment === "Card") {
      showCardForm();
    } else if (selectedPayment === "PayPal") {
      showPaypalForm();
    } else if (selectedPayment === "Cash") {
      showCashForm();
    }
  });
});

const headmsg = document.getElementById("headmsg"),
  bodymsg = document.getElementById("bodymsg"),
  claritymsg = document.getElementById("claritymsg");
continueBtn = document.getElementById("continueBtn");

// place order success
document.getElementById("placeOrderBtn").addEventListener("click", async () => {
  if (cartProduct.length === 0) {
    unsuccessModal.classList.add("shows");
    headmsg.textContent = "You cart is empty!";
    bodymsg.textContent = "Please select item";
    return;
  }
  // get value from form
  const street = document.getElementById("street").value.trim();

  //calculate total
  const totalText = document.getElementById("total").textContent;
  const total = parseFloat(totalText.replace("$", "")) || 0;

  //buld order object
  const orderRequest = {
    order: {
      userId: Number(userId),
      customerName: fullName,
      address: street,
      paymentMethod: selectedPayment,
      total: total,
    },
    items: cartProduct.map((item) => ({
      productName: item.name,
      quantity: item.quantity || 1,
      price: parseFloat(item.price.replace("$", "")),
    })),
  };
  console.log(orderRequest);

  try {
    await fetch(`${api_url}/users/order`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(orderRequest),
    });
    localStorage.removeItem("cartProduct");
    cartProduct = [];

    const modal = document.getElementById("successModal");
    modal.classList.add("show");
  } catch (error) {
    unsuccessModal.classList.add("shows");
    headmsg.textContent = "Order failed";
    bodymsg.textContent = "Something went wrong. Please try again!";
  }
});

continueBtn.addEventListener("click", () => {
  const street = document.getElementById("street"),
    city = document.getElementById("city"),
    phone = document.getElementById("phone"),
    postalCode = document.getElementById("postalCode");

  if (
    !street.value.trim() ||
    !city.value.trim() ||
    !phone.value.trim() ||
    !postalCode.value.trim()
  ) {
    unsuccessModal.classList.add("shows");
    headmsg.textContent = "Missing information";
    bodymsg.textContent = "Please fill them!";
    return;
  }
});
const unsuccessModal = document.getElementById("unsuccessModal");
const successModal = document.getElementById("successModal");
// success
document.getElementById("successBtn").addEventListener("click", () => {
  successModal.classList.remove("show");

  document.body.classList.add("fade-in");
  setTimeout(() => {
    window.location.href = "../index.html";
  }, 500);
});

// unsuccess-  This show when it error,empty cart

document.getElementById("unsuccessBtn").addEventListener("click", () => {
  unsuccessModal.classList.remove("shows");

  // document.body.classList.add("fade-in");
  // setTimeout(() => {
  //   window.location.href = "../index.html";
  // }, 500);
  gotoStep(1);
});

// 始めましょう
renderCart();
