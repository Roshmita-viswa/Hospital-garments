import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const OrderScreen = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                const { data } = await axios.get(`/api/orders/${id}`, config);
                setOrder(data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchOrder();
    }, [id, userInfo]);

    const payHandler = () => {
        // Construct deep link
        const merchantVPA = 'merchant@upi';
        const shopName = 'HospitalGarments';
        const upiLink = `upi://pay?pa=${merchantVPA}&pn=${shopName}&am=${order.totalPrice}&cu=INR&tn=Order_${order._id}`;

        // In mobile, this opens the app selector. In desktop, it might do nothing or ask to open an app.
        window.location.href = upiLink;

        // Simulate payment success interaction
        const confirmPayment = window.confirm("Did you complete the payment in your UPI app?");
        if (confirmPayment) {
            markAsPaid();
        }
    };

    const markAsPaid = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            // Simulate payment result
            const paymentResult = {
                id: 'pay_' + Math.random().toString(36).substr(2, 9),
                status: 'COMPLETED',
                update_time: Date.now(),
                email_address: userInfo.email,
            };
            await axios.put(`/api/orders/${id}/pay`, paymentResult, config);
            window.location.reload();
        } catch (error) {
            console.error(error);
        }
    };

    if (!order) return <div>Loading...</div>;

    return (
        <div>
            <h1>Order {order._id}</h1>
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                <div>
                    <div className="card" style={{ marginBottom: '20px' }}>
                        <h2>Shipping</h2>
                        <p><strong>Name:</strong> {order.user.name}</p>
                        <p><strong>Address:</strong> {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>
                        <p><strong>Phone:</strong> {order.shippingAddress.phone}</p>
                        {order.isDelivered ? <div style={{ color: 'green' }}>Delivered</div> : <div style={{ color: 'red' }}>Not Delivered</div>}
                    </div>
                    <div className="card" style={{ marginBottom: '20px' }}>
                        <h2>Payment Method</h2>
                        <p>{order.paymentMethod}</p>
                        {order.isPaid ? <div style={{ color: 'green' }}>Paid at {order.paidAt}</div> : <div style={{ color: 'red' }}>Not Paid</div>}
                    </div>
                    <div className="card">
                        <h2>Order Items</h2>
                        {order.orderItems.map((item, index) => (
                            <div key={index} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>
                                {item.name} ({item.qty} x ${item.price})
                            </div>
                        ))}
                    </div>
                </div>
                <div className="card">
                    <h2>Order Summary</h2>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>Items</span>
                        <span>${order.itemsPrice ? order.itemsPrice : (order.totalPrice).toFixed(2)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                        <span>Total</span>
                        <span>${order.totalPrice.toFixed(2)}</span>
                    </div>
                    {!order.isPaid && (
                        <button className="btn btn-block" style={{ marginTop: '20px', background: '#eab308' }} onClick={payHandler}>
                            Pay via UPI
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default OrderScreen;
