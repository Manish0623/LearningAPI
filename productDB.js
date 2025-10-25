
require("dotenv").config();

const { Trophy } = require('lucide-react');
const connectDB = require('./db/connect');


const ProductJson = require("./products.json")

const Product = require('./models/product');

const start =async () =>{
    try{
await connectDB(process.env.MONGODB_URL);
await Product.create(ProductJson);
console.log("SuccessFul future need to be secured");
await Product.create();
    }catch(error){
        console.log(error);
    }
}

start();