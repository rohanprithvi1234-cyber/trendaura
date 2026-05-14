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

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    alert("Added To Wishlist ❤️");

  });

});