document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
})
 let cart=JSON.parse(localStorage.getItem("cart"))||[];
function displayCart(){
    let cartContent=document.getElementById("cartContent");
    let totalPrice=document.getElementById("totalPrice");
    let totalBill=0;
    if(cart.length===0){
        cartContent.innerHTML=`<h1>Cart is empty...<br>Start Shopping!!!</h1>`;
    }
    cart.map((product,i)=>{
        totalBill+=Math.floor((product.price)*90);
        let newProduct=document.createElement("div");
        newProduct.setAttribute("class","prod-info");
        newProduct.innerHTML=`
        <div>
        <img src="${product.thumbnail}">
        </div>
        <div>
        <h1>${product.title}</h1>
        <p><strong>Brand:</strong>${product.brand}</p>
        <p><strong>Category:</strong>${product.category}</p>
        <p><strong>Description</strong>${product.description}</p>
        <p><strong>Price:₹</strong>${product.price*90}</p>
        </div>
        <div>
        <button onclick="removeProductFromCart(${i})">Remove</button>
        </div>
        `;
        cartContent.appendChild(newProduct);
    })

    totalPrice.textContent=`Total Price :₹${totalBill}`;
}

function removeProductFromCart(index){
  cartContent.innerHTML = "";
  cart.splice(index,1);
  localStorage.setItem("cart",JSON.stringify(cart));
  displayCart();
}