import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import products from '../data/products';
import { CartContext } from '../context/CartContext';

const HomeScreen = () => {
    // We can use local data directly, no need for async fetch or useState if data is static.
    // However, if we want to simulate an API later, we can keep the structure.
    // For now, I'll just use the imported products directly.

    const { addToCart } = React.useContext(CartContext);

    return (
        <div>
            <h1>Latest Products</h1>
            <div style={gridStyle}>
                {products.map((product) => (
                    <div key={product._id} className="card" style={cardStyle}>
                        <Link to={`/product/${product._id}`}>
                            <img src={product.image} alt={product.name} style={imageStyle} />
                        </Link>
                        <div style={{ padding: '1rem' }}>
                            <Link to={`/product/${product._id}`}>
                                <h3>{product.name}</h3>
                            </Link>
                            <h3>${product.price}</h3>
                            <button
                                className="btn"
                                disabled={product.countInStock === 0}
                                onClick={() => addToCart(product, 1)}
                                style={{
                                    marginTop: '10px',
                                    width: '100%',
                                    padding: '8px',
                                    backgroundColor: product.countInStock > 0 ? 'black' : '#ccc',
                                    color: 'white',
                                    cursor: product.countInStock > 0 ? 'pointer' : 'not-allowed',
                                    border: 'none',
                                    borderRadius: '4px'
                                }}
                            >
                                {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px',
    marginTop: '20px',
};

const cardStyle = {
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    border: '1px solid #ddd',
    borderRadius: '8px',
};

const imageStyle = {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
};

export default HomeScreen;
