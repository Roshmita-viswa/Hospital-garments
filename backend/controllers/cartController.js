const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get logged in user cart
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
        cart = await Cart.create({ user: req.user._id, cartItems: [] });
    }
    res.json(cart);
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
    const { productId, qty } = req.body;
    const product = await Product.findById(productId);

    if (!product) {
        res.status(404).json({ message: 'Product not found' });
        return;
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
        cart = await Cart.create({ user: req.user._id, cartItems: [] });
    }

    const itemIndex = cart.cartItems.findIndex((item) => item.product.toString() === productId);

    if (itemIndex > -1) {
        // Product exists in cart, update quantity
        cart.cartItems[itemIndex].qty += Number(qty);
    } else {
        // Product does not exist in cart, add new item
        cart.cartItems.push({
            product: product._id,
            name: product.name,
            image: product.image,
            price: product.price,
            countInStock: product.countInStock,
            qty: Number(qty),
        });
    }

    await cart.save();
    res.json(cart);
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:id (item id) - or just PUT /api/cart with productId
// @access  Private
const updateCartItem = async (req, res) => {
    const { productId, qty } = req.body; // New absolute quantity

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
        res.status(404).json({ message: 'Cart not found' });
        return;
    }

    const itemIndex = cart.cartItems.findIndex((item) => item.product.toString() === productId);

    if (itemIndex > -1) {
        if (qty <= 0) {
            cart.cartItems.splice(itemIndex, 1);
        } else {
            cart.cartItems[itemIndex].qty = qty;
        }
        await cart.save();
        res.json(cart);
    } else {
        res.status(404).json({ message: 'Item not found in cart' });
    }
}


// @desc    Remove item from cart completely
// @route   DELETE /api/cart/:id (product id)
// @access  Private
const removeFromCart = async (req, res) => {
    const productId = req.params.id;
    let cart = await Cart.findOne({ user: req.user._id });

    if (cart) {
        cart.cartItems = cart.cartItems.filter((item) => item.product.toString() !== productId);
        await cart.save();
        res.json(cart);
    } else {
        res.status(404).json({ message: 'Cart not found' });
    }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart };
