const Order = require('../models/Order');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res) => {
    const {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
        res.status(400);
        throw new Error('No order items');
    } else {
        const order = new Order({
            orderItems,
            user: req.user._id,
            shippingAddress,
            paymentMethod,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
            status: 'Pending Payment'
        });

        const createdOrder = await order.save();

        // Generate UPI Link
        // Format: upi://pay?pa=merchant@upi&pn=ShopName&am=TOTAL&cu=INR
        // Replace merchant@upi with a dummy one or env variable
        const merchantVPA = 'merchant@upi';
        const shopName = 'HospitalGarments';
        const upiLink = `upi://pay?pa=${merchantVPA}&pn=${shopName}&am=${totalPrice}&cu=INR&tn=Order_${createdOrder._id}`;

        res.status(201).json({ order: createdOrder, upiLink });
    }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res) => {
    const order = await Order.findById(req.params.id).populate(
        'user',
        'name email'
    );

    if (order) {
        res.json(order);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

// @desc    Update order to paid
// @route   PUT /api/orders/:id/pay
// @access  Private
const updateOrderToPaid = async (req, res) => {
    const order = await Order.findById(req.params.id);

    if (order) {
        order.isPaid = true;
        order.paidAt = Date.now();
        order.status = 'Payment Initiated'; // Or Completed depending on flow. Request says "Payment Initiated".
        // "After payment -> mark order as 'Payment Initiated'"

        // In a real app we would store payment result from gateway/webhook
        order.paymentResult = {
            id: req.body.id || 'simulated_id',
            status: req.body.status || 'success',
            update_time: req.body.update_time || Date.now(),
            email_address: req.body.email_address || req.user.email,
        };

        const updatedOrder = await order.save();
        res.json(updatedOrder);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res) => {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
};

// @desc    Get all orders
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res) => {
    const orders = await Order.find({}).populate('user', 'id name');
    res.json(orders);
};

module.exports = {
    addOrderItems,
    getOrderById,
    updateOrderToPaid,
    getMyOrders,
    getOrders,
};
