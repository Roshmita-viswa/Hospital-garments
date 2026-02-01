const mongoose = require('mongoose');

const cartSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    cartItems: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
            name: { type: String, required: true },
            image: { type: String, required: true },
            price: { type: Number, required: true },
            countInStock: { type: Number, required: true }, // Added to validate stock on checkout
            qty: { type: Number, required: true, default: 1 },
        }
    ],
    totalPrice: { type: Number, required: true, default: 0.0 }, // auto-calculated
}, {
    timestamps: true,
});

// Calculate total price before saving
cartSchema.pre('save', function (next) {
    this.totalPrice = this.cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    next();
});

const Cart = mongoose.model('Cart', cartSchema);
module.exports = Cart;
