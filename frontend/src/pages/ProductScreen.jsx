import React, { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import products from '../data/products';
import { CartContext } from '../context/CartContext';

const ProductScreen = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState({});
    const [qty, setQty] = useState(1);

    // Use CartContext
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        // Find product from local data
        const foundProduct = products.find(p => p._id === id);
        if (foundProduct) {
            setProduct(foundProduct);
        }
    }, [id]);

    const addToCartHandler = () => {
        // Use context action
        addToCart(product, Number(qty));
        // Requirement: "Clicking Add to Cart must update cart state immediately" (Done via context)
        // Navigate to cart
        navigate('/cart');
    };

    if (!product.name) return <div>Product Not Found</div>;

    return (
        <div>
            <button className='btn btn-light my-3' onClick={() => navigate(-1)}>Go Back</button>
            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                <div style={{ flex: 1 }}>
                    <img src={product.image} alt={product.name} style={{ width: '100%', maxWidth: '500px' }} />
                </div>
                <div style={{ flex: 1 }}>
                    <h1>{product.name}</h1>
                    <h3 style={{ borderTop: '1px solid #eee', borderBottom: '1px solid #eee', padding: '1rem 0' }}>
                        Price: ${product.price}
                    </h3>
                    <p>{product.description}</p>

                    <div className="card" style={{ marginTop: '20px', padding: '20px', border: '1px solid #ddd' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                            <span>Status:</span>
                            <span>{product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}</span>
                        </div>

                        {product.countInStock > 0 && (
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center' }}>
                                <span>Qty:</span>
                                <select value={qty} onChange={(e) => setQty(e.target.value)} style={{ padding: '5px' }}>
                                    {[...Array(product.countInStock).keys()].slice(0, 10).map((x) => (
                                        <option key={x + 1} value={x + 1}>{x + 1}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <button
                            onClick={addToCartHandler}
                            className="btn"
                            disabled={product.countInStock === 0}
                            style={{
                                width: '100%',
                                padding: '10px',
                                backgroundColor: product.countInStock > 0 ? 'black' : '#ccc',
                                color: 'white',
                                cursor: product.countInStock > 0 ? 'pointer' : 'not-allowed'
                            }}
                        >
                            Add To Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductScreen;
