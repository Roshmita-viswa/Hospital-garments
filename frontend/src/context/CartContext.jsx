import React, { createContext, useReducer, useEffect } from 'react';

export const CartContext = createContext();

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'CART_ADD_ITEM':
            const item = action.payload;
            const existItem = state.cartItems.find((x) => x._id === item._id);

            if (existItem) {
                return {
                    ...state,
                    cartItems: state.cartItems.map((x) =>
                        x._id === existItem._id ? item : x
                    ),
                };
            } else {
                return {
                    ...state,
                    cartItems: [...state.cartItems, item],
                };
            }

        case 'CART_REMOVE_ITEM':
            return {
                ...state,
                cartItems: state.cartItems.filter((x) => x._id !== action.payload),
            };

        case 'CART_SAVE_SHIPPING_ADDRESS':
            return {
                ...state,
                shippingAddress: action.payload,
            }

        case 'CART_SAVE_PAYMENT_METHOD':
            return {
                ...state,
                paymentMethod: action.payload,
            }

        case 'CART_CLEAR':
            return {
                ...state,
                cartItems: []
            }

        default:
            return state;
    }
};

const initialState = {
    cartItems: localStorage.getItem('cartItems')
        ? JSON.parse(localStorage.getItem('cartItems'))
        : [],
    shippingAddress: localStorage.getItem('shippingAddress')
        ? JSON.parse(localStorage.getItem('shippingAddress'))
        : {},
    paymentMethod: 'PayPal', // Default
};

export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, initialState);

    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(state.cartItems));
    }, [state.cartItems]);

    useEffect(() => {
        localStorage.setItem('shippingAddress', JSON.stringify(state.shippingAddress));
    }, [state.shippingAddress]);

    // Actions
    const addToCart = (product, qty) => {
        console.log(`Adding to cart: ${product.name} Qty: ${qty}`);
        dispatch({
            type: 'CART_ADD_ITEM',
            payload: { ...product, qty },
        });
    };

    const removeFromCart = (id) => {
        console.log(`Removing from cart ID: ${id}`);
        dispatch({
            type: 'CART_REMOVE_ITEM',
            payload: id,
        });
    };

    const saveShippingAddress = (data) => {
        console.log('Saving shipping address:', data);
        dispatch({
            type: 'CART_SAVE_SHIPPING_ADDRESS',
            payload: data
        })
    }

    const savePaymentMethod = (data) => {
        console.log('Saving payment method:', data);
        dispatch({
            type: 'CART_SAVE_PAYMENT_METHOD',
            payload: data
        })
    }

    const clearCart = () => {
        console.log('Clearing cart');
        dispatch({ type: 'CART_CLEAR' });
    }

    return (
        <CartContext.Provider
            value={{
                cartItems: state.cartItems,
                shippingAddress: state.shippingAddress,
                paymentMethod: state.paymentMethod,
                addToCart,
                removeFromCart,
                saveShippingAddress,
                savePaymentMethod,
                clearCart
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
