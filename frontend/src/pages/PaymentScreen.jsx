import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const PaymentScreen = () => {
    const navigate = useNavigate();
    const { savePaymentMethod, cartItems } = useContext(CartContext);
    const [paymentMethod, setPaymentMethod] = useState('Google Pay');

    const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

    const submitHandler = (e) => {
        e.preventDefault();
        savePaymentMethod(paymentMethod);

        console.log(`Selected Payment Method: ${paymentMethod}`);

        if (paymentMethod === 'Cash on Delivery') {
            console.log("Order Placed via COD");
            alert("Order Placed Successfully!");
            navigate('/');
        } else {
            // UPI Redirect Logic
            // Constructing a dummy UPI URL. In a real app, this would be dynamic.
            const upiUrl = `upi://pay?pa=merchant@upi&pn=HospitalGarments&am=${totalPrice}&cu=INR`;
            console.log(`Redirecting to: ${upiUrl}`);
            window.location.href = upiUrl;
        }
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1>Payment Method</h1>
            <form onSubmit={submitHandler}>
                <div className="form-group">
                    <legend>Select Method</legend>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px' }}>
                        {['Google Pay', 'PhonePe', 'Paytm', 'Cash on Delivery'].map((method) => (
                            <label key={method} style={{ display: 'flex', alignItems: 'center', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', cursor: 'pointer' }}>
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    value={method}
                                    checked={paymentMethod === method}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                    style={{ marginRight: '10px' }}
                                />
                                {method}
                            </label>
                        ))}
                    </div>
                </div>
                <button type="submit" className="btn" style={{ marginTop: '20px', background: 'black', color: 'white', padding: '10px 20px', cursor: 'pointer', width: '100%' }}>
                    {paymentMethod === 'Cash on Delivery' ? 'Place Order' : 'Pay via UPI'}
                </button>
            </form>
        </div>
    );
};

export default PaymentScreen;
