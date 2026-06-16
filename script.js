const API =
"http://localhost:5000";

let cart = [];

fetch(`${API}/products`)
.then(res=>res.json())
.then(products=>{

const container =
document.getElementById(
"products"
);

products.forEach(product=>{

container.innerHTML += `
<div class="card">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button
onclick=
"addToCart(
'${product.name}',
${product.price}
)">

Add To Cart

</button>

</div>
`;

});

});

function addToCart(
name,
price
){

cart.push({
name,
price
});

displayCart();

}

function displayCart(){

const cartDiv =
document.getElementById(
"cart"
);

cartDiv.innerHTML="";

cart.forEach(item=>{

cartDiv.innerHTML += `
<div>

${item.name}
- ₹${item.price}

</div>
`;

});

}

function checkout(){

fetch(
`${API}/orders`,
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify(cart)
}
)
.then(()=>{

alert(
"Order Placed"
);

cart=[];

displayCart();

});

}