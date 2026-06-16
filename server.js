const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const productsFile =
path.join(__dirname,"products.json");

const ordersFile =
path.join(__dirname,"orders.json");

const usersFile =
path.join(__dirname,"users.json");

app.get("/products",(req,res)=>{

const products =
JSON.parse(
fs.readFileSync(productsFile)
);

res.json(products);

});

app.post("/products",(req,res)=>{

const products =
JSON.parse(
fs.readFileSync(productsFile)
);

const product = {
id: Date.now(),
name: req.body.name,
price: req.body.price
};

products.push(product);

fs.writeFileSync(
productsFile,
JSON.stringify(products,null,2)
);

res.json(product);

});

app.delete("/products/:id",(req,res)=>{

let products =
JSON.parse(
fs.readFileSync(productsFile)
);

products =
products.filter(
p => p.id != req.params.id
);

fs.writeFileSync(
productsFile,
JSON.stringify(products,null,2)
);

res.json({
message:"Deleted"
});

});

app.post("/orders",(req,res)=>{

const orders =
JSON.parse(
fs.readFileSync(ordersFile)
);

orders.push(req.body);

fs.writeFileSync(
ordersFile,
JSON.stringify(orders,null,2)
);

res.json({
message:"Order Placed"
});

});

app.get("/orders",(req,res)=>{

const orders =
JSON.parse(
fs.readFileSync(ordersFile)
);

res.json(orders);

});

app.listen(5000,()=>{

console.log(
"Server running on port 5000"
);

});