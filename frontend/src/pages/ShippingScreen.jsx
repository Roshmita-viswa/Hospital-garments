import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const ShippingScreen = () => {
    const navigate = useNavigate();
    const { shippingAddress, saveShippingAddress } = useContext(CartContext);

    const [address, setAddress] = useState(shippingAddress.address || '');
    const [city, setCity] = useState(shippingAddress.city || '');
    const [postalCode, setPostalCode] = useState(shippingAddress.postalCode || '');
    const [country, setCountry] = useState(shippingAddress.country || '');
    const [phone, setPhone] = useState(shippingAddress.phone || '');

    const submitHandler = (e) => {
        e.preventDefault();
        const data = { address, city, postalCode, country, phone };
        saveShippingAddress(data);
        console.log("Address saved:", data);
        navigate('/payment');
    };

    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h1>Shipping</h1>
            <form onSubmit={submitHandler}>
                <div className="form-group">
                    <label>Name</label>
                    <input type="text" placeholder="Enter Name" required style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </div>
                <div className="form-group">
                    <label>Address</label>
                    <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </div>
                <div className="form-group">
                    <label>City</label>
                    <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </div>
                <div className="form-group">
                    <label>Postal Code</label>
                    <input type="text" required value={postalCode} onChange={(e) => setPostalCode(e.target.value)} style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </div>
                <div className="form-group">
                    <label>Country</label>
                    <input type="text" required value={country} onChange={(e) => setCountry(e.target.value)} style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </div>
                <div className="form-group">
                    <label>Phone Number</label>
                    <input type="text" required value={phone} onChange={(e) => setPhone(e.target.value)} style={{ width: '100%', padding: '10px', marginBottom: '10px' }} />
                </div>
                <button type="submit" className="btn" style={{ background: 'black', color: 'white', padding: '10px 20px', cursor: 'pointer' }}>Continue</button>
            </form>
        </div>
    );
};

export default ShippingScreen;
