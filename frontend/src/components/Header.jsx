import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut } from 'lucide-react';
import { CartContext } from '../context/CartContext';

const Header = () => {
    const navigate = useNavigate();
    const { cartItems } = useContext(CartContext);
    // We'll add auth state later, for now mock
    const userInfo = localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null;

    const logoutHandler = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <header style={headerStyle}>
            <div className="container" style={navContainerStyle}>
                <Link to="/" style={logoStyle}>HospitalGarments</Link>
                <nav>
                    <ul style={navListStyle}>
                        <li style={navItemStyle}>
                            <Link to="/cart" style={linkStyle}>
                                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                    <ShoppingCart size={20} style={{ marginRight: '5px' }} />
                                    Cart
                                    {cartItems.length > 0 && (
                                        <span style={{
                                            position: 'absolute',
                                            top: '-8px',
                                            right: '-8px',
                                            background: 'red',
                                            color: 'white',
                                            borderRadius: '50%',
                                            width: '18px',
                                            height: '18px',
                                            display: 'flex',
                                            justifyContent: 'center',
                                            alignItems: 'center',
                                            fontSize: '10px'
                                        }}>
                                            {cartItems.reduce((a, c) => a + c.qty, 0)}
                                        </span>
                                    )}
                                </div>
                            </Link>
                        </li>
                        {userInfo ? (
                            <>
                                <li style={navItemStyle}>
                                    <span style={{ marginRight: '10px', fontWeight: 'bold' }}>{userInfo.name}</span>
                                </li>
                                {userInfo.isAdmin && (
                                    <li style={navItemStyle}>
                                        <Link to="/admin/productlist" style={linkStyle}>Dashboard</Link>
                                    </li>
                                )}
                                <li style={navItemStyle}>
                                    <button onClick={logoutHandler} style={buttonStyle}>
                                        <LogOut size={18} />
                                    </button>
                                </li>
                            </>
                        ) : (
                            <li style={navItemStyle}>
                                <Link to="/login" style={linkStyle}>
                                    <User size={20} style={{ marginRight: '5px' }} /> Sign In
                                </Link>
                            </li>
                        )}
                    </ul>
                </nav>
            </div>
        </header>
    );
};

// Simple inline styles for speed vs creating a separate css file for every component
const headerStyle = {
    background: '#1e1b4b',
    color: '#fff',
    padding: '1rem 0',
};

const navContainerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
};

const logoStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
};

const navListStyle = {
    display: 'flex',
    alignItems: 'center',
};

const navItemStyle = {
    marginLeft: '20px',
    display: 'flex',
    alignItems: 'center',
};

const linkStyle = {
    display: 'flex',
    alignItems: 'center',
};

const buttonStyle = {
    background: 'transparent',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
}

export default Header;
