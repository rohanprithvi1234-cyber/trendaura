let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

let cartCount = document.getElementById("cart-count");

cartCount.textContent = cartItems.length;

let buttons = document.querySelectorAll(".add-cart");

buttons.forEach((button)=>{

  button.addEventListener("click",()=>{
    console.log("Button clicked");

    let productName = button.dataset.product;

    let productPrice = button.dataset.price;
     let productImage = button.dataset.image;

    let product = {

      name: productName,
      price: productPrice,
      image: productImage,
      quantity:1

      

    };

    cartItems.push(product);

    localStorage.setItem("cart", JSON.stringify(cartItems));

    cartCount.textContent = cartItems.length;

  });

});
let themeBtn = document.getElementById("theme-toggle");

window.addEventListener("DOMContentLoaded",()=>{

  let themeBtn = document.getElementById("theme-toggle");

  themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){

      localStorage.setItem("theme","dark");

      themeBtn.textContent = "☀️";

    }

    else{

      localStorage.setItem("theme","light");

      themeBtn.textContent = "🌙";

    }

  });

  if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark-mode");

    themeBtn.textContent = "☀️";

  }

});
let wishlistButtons = document.querySelectorAll(".wishlist-btn");

wishlistButtons.forEach((button)=>{

  button.addEventListener("click",()=>{

    let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    let product = {

      name: button.dataset.product,

      price: button.dataset.price,

      image: button.dataset.image

    };

    wishlist.push(product);

    localStorage.setItem("wishlist",JSON.stringify(wishlist));

    alert("Added To Wishlist ❤️");

  });

});
window.onload = function(){

  let wishlistButtons = document.querySelectorAll(".wishlist-btn");

  wishlistButtons.forEach((button)=>{

    button.onclick = function(){

      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

      let product = {

        name: button.dataset.product,

        price: button.dataset.price,

        image: button.dataset.image

      };

      wishlist.push(product);

      localStorage.setItem("wishlist", JSON.stringify(wishlist));

      alert("Added To Wishlist ❤️");

    };

  });

};
window.onload = function(){

  let wishlistButtons = document.querySelectorAll(".wishlist-btn");

  wishlistButtons.forEach((button)=>{

    button.onclick = function(){

      let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

      let product = {

        name: button.dataset.product,

        price: button.dataset.price,

        image: button.dataset.image

      };

      wishlist.push(product);

      localStorage.setItem("wishlist", JSON.stringify(wishlist));

      alert("Added To Wishlist ❤️");

    };

  });

};let testButtons = document.querySelectorAll(".wishlist-btn");

console.log(testButtons);
function filterProducts(category){

  let cards = document.querySelectorAll(".card");

  cards.forEach((card)=>{

    if(category === "all"){

      card.style.display = "block";

    }

    else if(card.dataset.category === category){

      card.style.display = "block";

    }

    else{

      card.style.display = "none";

    }

  });

}
window.addEventListener("load",()=>{

  let loader = document.getElementById("loader");

  loader.style.display = "none";

});
let topBtn = document.getElementById("topBtn");

window.onscroll = function(){

  if(document.documentElement.scrollTop > 200){

    topBtn.style.display = "block";

  }

  else{

    topBtn.style.display = "none";

  }

};

topBtn.onclick = function(){

  window.scrollTo({

    top:0,

    behavior:"smooth"

  });

};
let time = 3600;

let timer = document.getElementById("timer");

setInterval(()=>{

  let hours = Math.floor(time / 3600);

  let minutes = Math.floor((time % 3600) / 60);

  let seconds = time % 60;

  timer.textContent =

    `${hours}:${minutes}:${seconds}`;

  if(time > 0){

    time--;

  }

},1000);