console.log("Wishlist JS Working");

let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

let wishlistContainer = document.getElementById("wishlist-items");

wishlist.forEach((item,index)=>{

  let card = document.createElement("div");

  card.classList.add("cart-card");

  card.innerHTML = `

    <div style="display:flex; gap:20px; align-items:center;">

      <img src="${item.image}" width="100">

      <div>

        <h3>${item.name}</h3>

        <p>₹${item.price}</p>

      </div>

    </div>

    <div>

      <button onclick="addToCart(${index})">

        Add To Cart

      </button>

      <button onclick="removeWishlist(${index})">

        Remove

      </button>

    </div>

  `;

  wishlistContainer.appendChild(card);

});

function removeWishlist(index){

  wishlist.splice(index,1);

  localStorage.setItem("wishlist",JSON.stringify(wishlist));

  location.reload();

}

function addToCart(index){

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(wishlist[index]);

  localStorage.setItem("cart",JSON.stringify(cart));

  alert("Added To Cart 😄🔥");

}