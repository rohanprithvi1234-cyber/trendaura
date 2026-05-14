let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

let cartContainer = document.getElementById("cart-items");

cartContainer.innerHTML = "";

let total = 0;

cartItems.forEach((item,index)=>{

  total += item.price * item.quantity;

  let card = document.createElement("div");

  card.classList.add("cart-card");

  card.innerHTML = `

    <div style="display:flex; gap:20px; align-items:center;">

      <img src="${item.image}" width="100">

      <div>

        <h3>${item.name}</h3>

        <p>₹${item.price}</p>

        <div>

          <button onclick="decreaseQuantity(${index})">-</button>

          <span style="margin:10px;">
            ${item.quantity}
          </span>

          <button onclick="increaseQuantity(${index})">+</button>

        </div>

      </div>

    </div>

    <button onclick="removeItem(${index})">

      Remove

    </button>

  `;

  cartContainer.appendChild(card);
  let checkoutBtn = document.createElement("button");

checkoutBtn.textContent = "Proceed To Checkout";

checkoutBtn.style.marginTop = "20px";

checkoutBtn.style.padding = "15px";

checkoutBtn.style.background = "green";

checkoutBtn.style.color = "white";

checkoutBtn.style.border = "none";

checkoutBtn.style.cursor = "pointer";

checkoutBtn.onclick = ()=>{

  window.location.href = "checkout.html";

};

cartContainer.appendChild(checkoutBtn);

});

let totalText = document.createElement("h2");

totalText.textContent = "Total: ₹" + total;

cartContainer.appendChild(totalText);

function removeItem(index){

  cartItems.splice(index,1);

  localStorage.setItem("cart", JSON.stringify(cartItems));

  location.reload();

}

function increaseQuantity(index){

  cartItems[index].quantity++;

  localStorage.setItem("cart", JSON.stringify(cartItems));

  location.reload();

}

function decreaseQuantity(index){

  if(cartItems[index].quantity > 1){

    cartItems[index].quantity--;

  }

  localStorage.setItem("cart", JSON.stringify(cartItems));

  location.reload();

}