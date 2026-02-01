import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const PlaceOrderScreen = () => {
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));
    const cartItems = JSON.parse(localStorage.getItem('cartItems')) || []; // Wait, I stored cart in DB...
    // I need to fetch cart from DB again or store it in state?
    // In CartScreen I didn't save to localStorage because I used DB.
    // So here I must fetch Cart from DB again to place order.

    const [cart, setCart] = useState(null);
    const shippingAddress = JSON.parse(localStorage.getItem('shippingAddress'));
    const paymentMethod = localStorage.getItem('paymentMethod');

    useEffect(() => {
        if (!userInfo) navigate('/login');
        const fetchCart = async () => {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.get('/api/cart', config);
            setCart(data);
        };
        fetchCart();
    }, [userInfo, navigate]);

    const placeOrderHandler = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.post('/api/orders', {
                orderItems: cart.cartItems,
                shippingAddress,
                paymentMethod,
                itemsPrice: cart.totalPrice,
                shippingPrice: 0, // Simplified
                taxPrice: 0,
                totalPrice: cart.totalPrice,
            }, config);
            navigate(`/order/${data.order._id}`);
        } catch (error) {
            alert(error.response?.data?.message || error.message);
        }
    };

    if (!cart) return <div>Loading...</div>;

    return (
        <div>
            <h1>Place Order</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                <div>
                    <div className="card" style={{ marginBottom: '20px' }}>
                        <h2>Shipping</h2>
                        <p>{shippingAddress.address}, {shippingAddress.city}, {shippingAddress.postalCode}, {shippingAddress.country}</p>
                        <p>Phone: {shippingAddress.phone}</p>
                    </div>
                    <div className="card" style={{ marginBottom: '20px' }}>
                        <h2>Payment Method</h2>
                        <p>{paymentMethod}</p>
                    </div>
                    <div className="card">
                        <h2>Order Items</h2>
                        {cart.cartItems.map((item, index) => (
                            <div key={index} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
                                <Link to={`/product/${item.product}`}>{item.name}</Link> ({item.qty} x ${item.price})
                            </div>
                        ))}
                    </div>
                </div>
                <div className="card">
                    <h2>Order Summary</h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Items</span>
                        <span>${cart.totalPrice}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', marginTop: '10px' }}>
                        <span>Total</span>
                        <span>${cart.totalPrice}</span>
                    </div>
                    <button className="btn btn-block" style={{ marginTop: '20px' }} onClick={placeOrderHandler}>
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrderScreen;
