import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Edit, Trash2, Plus } from 'lucide-react';

const ProductListScreen = () => {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();
    const userInfo = JSON.parse(localStorage.getItem('userInfo'));

    const fetchProducts = async () => {
        try {
            const { data } = await axios.get('/api/products');
            setProducts(data);
        } catch (error) { console.error(error); }
    };

    useEffect(() => {
        if (!userInfo || !userInfo.isAdmin) {
            navigate('/login');
        } else {
            fetchProducts();
        }
    }, [userInfo, navigate]);

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
                await axios.delete(`/api/products/${id}`, config);
                fetchProducts();
            } catch (error) { alert(error.message); }
        }
    };

    const createProductHandler = async () => {
        try {
            const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
            const { data } = await axios.post('/api/products', {}, config);
            navigate(`/admin/product/${data._id}/edit`);
        } catch (error) { alert(error.message); }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Products</h1>
                <button className="btn" onClick={createProductHandler}>
                    <Plus size={16} style={{ marginRight: '5px' }} /> Create Product
                </button>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                <thead>
                    <tr style={{ textAlign: 'left', background: '#eee' }}>
                        <th style={{ padding: '10px' }}>ID</th>
                        <th style={{ padding: '10px' }}>NAME</th>
                        <th style={{ padding: '10px' }}>PRICE</th>
                        <th style={{ padding: '10px' }}>CATEGORY</th>
                        <th style={{ padding: '10px' }}></th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(product => (
                        <tr key={product._id} style={{ borderBottom: '1px solid #ddd' }}>
                            <td style={{ padding: '10px' }}>{product._id}</td>
                            <td style={{ padding: '10px' }}>{product.name}</td>
                            <td style={{ padding: '10px' }}>${product.price}</td>
                            <td style={{ padding: '10px' }}>{product.category}</td>
                            <td style={{ padding: '10px' }}>
                                <Link to={`/admin/product/${product._id}/edit`}>
                                    <button style={{ marginRight: '10px' }}><Edit size={16} /></button>
                                </Link>
                                <button onClick={() => deleteHandler(product._id)} style={{ color: 'red' }}>
                                    <Trash2 size={16} />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductListScreen;
