import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const CartScreen = () => {
    const navigate = useNavigate();
    const { cartItems, removeFromCart, addToCart, clearCart } = useContext(CartContext);

    const checkoutHandler = () => {
        // Requirement: "Display error message if cart is empty during checkout"
        if (cartItems.length === 0) {
            alert("Your cart is empty!");
            return;
        }
        console.log("Proceeding to checkout");
        navigate('/shipping');
    };

    const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);

    return (
        <div>
            <h1>Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <div>Your cart is empty <Link to="/">Go Back</Link></div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
                    <div>
                        {cartItems.map(item => (
                            <div key={item._id} className="card" style={{ display: 'flex', alignItems: 'center', marginBottom: '10px', justifyContent: 'space-between', padding: '10px', border: '1px solid #eee' }}>
                                <img src={item.image} alt={item.name} style={{ width: '80px', borderRadius: '5px' }} />
                                <Link to={`/product/${item._id}`}>{item.name}</Link>
                                <span>${item.price}</span>
                                <select
                                    value={item.qty}
                                    onChange={(e) => addToCart(item, Number(e.target.value))}
                                >
                                    {[...Array(item.countInStock).keys()].slice(0, 10).map((x) => (
                                        <option key={x + 1} value={x + 1}>{x + 1}</option>
                                    ))}
                                </select>
                                <button onClick={() => removeFromCart(item._id)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                                    <Trash2 color="red" size={20} />
                                </button>
                            </div>
                        ))}
                    </div>
                    <div className="card" style={{ padding: '20px', border: '1px solid #ddd', height: 'fit-content' }}>
                        <h2>Subtotal ({cartItems.reduce((acc, item) => acc + item.qty, 0)}) items</h2>
                        <h3>${totalPrice.toFixed(2)}</h3>
                        <button
                            className="btn btn-block"
                            disabled={cartItems.length === 0}
                            onClick={checkoutHandler}
                            style={{
                                width: '100%',
                                padding: '10px',
                                backgroundColor: 'black',
                                color: 'white',
                                marginTop: '10px',
                                cursor: 'pointer'
                            }}
                        >
                            Proceed To Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartScreen;
