const getAllProducts = async (req, res) => {
    res.status(200).json({ msg: "Try to buy the products" });
};

const getAllProductsTesting = async (req, res) => {
    res.status(200).json({ msg: "Try to test the route you prefer to use..." });
};

module.exports = { getAllProducts, getAllProductsTesting };
