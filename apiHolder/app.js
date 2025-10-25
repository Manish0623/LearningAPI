

require("dotenv").config();
const express = require('express');
const app = express();
const PORT = 4000;

const connectDB = require('../db/connect');
const products_routes = require('../router/products');

app.use(express.json());

app.get('/', (req, res) => {
    res.send("Server is running on the port I guess....");
});

app.use("/api/products", products_routes);

const start = async () => {
    try {
        await connectDB(process.env.MONGODB_URL);
        app.listen(PORT, () => {
            console.log(`Server is running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.log(error);
    }
};

start();

