document.addEventListener("DOMContentLoaded",()=>{
    let productDetails=document.getElementById("productDetails");
    let allProducts=JSON.parse(localStorage.getItem("allproducts"));
    // console.log(allProducts);
    let productId=localStorage.getItem("productId");
    // console.log(productId);
    if(allProducts&&productId){
      let selectedProduct=allProducts.find((v)=>{
        return productId==v.id;
      })
      if(selectedProduct){
        productDetails.innerHTML=`
      <div id="container">
      <main id="product-details">
      <img src="${selectedProduct.thumbnail}">

      <div id="product-details-container">
      <h1>${selectedProduct.title}</h1>
      <p><strong>Brand:</strong>${selectedProduct.brand}</p>
      <p><strong>Category:</strong>${selectedProduct.category}</p>
      <p><strong>Description</strong>${selectedProduct.description}</p>
      <p><strong>Price:₹</strong>${selectedProduct.price*90}</p>
      <div id="buttons-container">
      <button id="add-to-cart">Add to Cart</button>
      <button id="back-to-home" onClick="navigateHome()">Back to Home</button>
      </div>
      </div>
      </main>
      <div id="customer-reviews">
      <h1>Customer Reviews</h1><hr><br>
      <div id="review-container">
      ${selectedProduct.reviews.map(review=>`<div id="review">
        <p>${showRedHearts(review.rating)}${showBlackHearts(5-review.rating)}</p>
        <p>${review.comment}</p>
        <p>By <strong>${review.reviewerName}</strong> on ${review.date}</p><hr>
        </div>`)}
      </div>
      </div>
      </div>
      `;
      document.getElementById("add-to-cart").addEventListener("click",()=>{
        addToCart(selectedProduct);
      })
      }
      else{
        productDetails.innerHTML=`<p>Product Not Found</p>`;
      }
      // console.log(selectedProduct);
    }
    else{
    productDetails.innerHTML=`<p>Product Not Found</p>`;
    }
})

function navigateHome(){
  window.location.href="../Home/Home.html";
}
function showRedHearts(rating){
   let redHearts="";
   for(let i=1;i<=rating;i++){
   redHearts+='❤️';
   }
   return redHearts;
}
function showBlackHearts(rating){
let blackHearts="";
   for(let i=1;i<=rating;i++){
   blackHearts+='🖤';
   }
   return blackHearts;
}

//add to cart functionality

function addToCart(product) {
  let cart=JSON.parse(localStorage.getItem("cart"))||[];
  cart.push(product);
  localStorage.setItem("cart",JSON.stringify(cart));
  alert("Product Add Successfully!!!");
}