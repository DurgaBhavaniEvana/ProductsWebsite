let product=[];

function fetchProducts(){
    fetch("https://dummyjson.com/products").then(res=>res.json()).then(data=>{
        product=data.products;
        localStorage.setItem("allproducts",JSON.stringify(product));
        displayProduct(product);
    })
}
fetchProducts();

function displayProduct(prod){
  let output="";
  prod.map(val=>{
    output+=`<main>
    <div id="image">
    <img src="${val.thumbnail}">
    </div>
    <div id="img_details">
    <h3 id="title">${val.title}</h3>
    <div id="ratingPrice">
    <span id="rating"><strong>Rating:</strong>${val.rating}</span>
    <span><strong>Price:₹</strong>${val.price*90}</span>
    </div>
    <div id="stockDetails">
    <span><strong>InStock:</strong>${val.stock}</span>
    <button onClick="details(${val.id})">Details</button>
    </div>
    </div>
    </main>`
  })
  let productContainerElement=document.getElementById("productContainer");
productContainerElement.innerHTML=output;
}

document.getElementById("searchbar").addEventListener("input",function searchItem(event){
    let searchItem=event.target.value;
    let filteredProduct=product.filter((v)=>{
    return (v.title.toLowerCase().includes(searchItem) || v.category.toLowerCase().includes(searchItem));
    });
    // if(filteredProduct.length==0)
    // productContainerElement.innerHTML=`<h1>Product Not Found</h1>`;
    // else
    displayProduct(filteredProduct);
});

function details(productId){
  localStorage.setItem("productId",productId);
  window.location.href="../ViewDetails/viewDetails.html";
}