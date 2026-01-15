"use client";

import { createContext, useContext, useReducer, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { 
  addToCartDB, 
  updateCartItemDB, 
  removeFromCartDB, 
  clearCartDB,
  getUserCart 
} from '@/actions/server/cart';

const CartContext = createContext();

// Cart reducer to manage cart state
const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.items.find(item => item._id === action.payload._id);
      
      if (existingItem) {
        return {
          ...state,
          items: state.items.map(item =>
            item._id === action.payload._id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        return {
          ...state,
          items: [...state.items, { ...action.payload, quantity: 1 }],
        };
      }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        items: state.items.filter(item => item._id !== action.payload),
      };

    case 'UPDATE_QUANTITY':
      return {
        ...state,
        items: state.items.map(item =>
          item._id === action.payload.id
            ? { ...item, quantity: Math.max(0, action.payload.quantity) }
            : item
        ).filter(item => item.quantity > 0),
      };

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
      };

    case 'LOAD_CART':
      return {
        ...state,
        items: action.payload || [],
      };

    default:
      return state;
  }
};

// Initial cart state
const initialState = {
  items: [],
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const { data: session, status } = useSession();

  // Load cart from localStorage or database on mount
  useEffect(() => {
    const loadCart = async () => {
      if (status === 'authenticated' && session?.user?.email) {
        // User is logged in - load from database
        try {
          const dbCart = await getUserCart(session.user.email);
          dispatch({ type: 'LOAD_CART', payload: dbCart.items });
        } catch (error) {
          console.error('Error loading cart from database:', error);
        }
      } else {
        // User not logged in - load from localStorage
        const savedCart = localStorage.getItem('heroKidzCart');
        if (savedCart) {
          try {
            const parsedCart = JSON.parse(savedCart);
            dispatch({ type: 'LOAD_CART', payload: parsedCart });
          } catch (error) {
            console.error('Error loading cart from localStorage:', error);
          }
        }
      }
    };

    loadCart();
  }, [status, session]);

  // Save cart to localStorage when not logged in
  useEffect(() => {
    if (status === 'unauthenticated') {
      localStorage.setItem('heroKidzCart', JSON.stringify(state.items));
    }
  }, [state.items, status]);

  // Cart actions
  const addToCart = async (product) => {
    // Update local state immediately for better UX
    dispatch({ type: 'ADD_TO_CART', payload: product });
    
    // If user is logged in, also save to database
    if (status === 'authenticated' && session?.user?.email) {
      try {
        await addToCartDB(session.user.email, product);
      } catch (error) {
        console.error('Error adding to cart in database:', error);
      }
    }
  };

  const removeFromCart = async (productId) => {
    // Update local state immediately
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
    
    // If user is logged in, also update database
    if (status === 'authenticated' && session?.user?.email) {
      try {
        await removeFromCartDB(session.user.email, productId);
      } catch (error) {
        console.error('Error removing from cart in database:', error);
      }
    }
  };

  const updateQuantity = async (productId, quantity) => {
    // Update local state immediately
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
    
    // If user is logged in, also update database
    if (status === 'authenticated' && session?.user?.email) {
      try {
        await updateCartItemDB(session.user.email, productId, quantity);
      } catch (error) {
        console.error('Error updating cart in database:', error);
      }
    }
  };

  const clearCart = async () => {
    // Update local state immediately
    dispatch({ type: 'CLEAR_CART' });
    
    // If user is logged in, also clear database
    if (status === 'authenticated' && session?.user?.email) {
      try {
        await clearCartDB(session.user.email);
      } catch (error) {
        console.error('Error clearing cart in database:', error);
      }
    }
  };

  // Calculate cart totals
  const getCartTotal = () => {
    return state.items.reduce((total, item) => {
      const discountedPrice = item.discount 
        ? item.price - (item.price * item.discount) / 100 
        : item.price;
      return total + (discountedPrice * item.quantity);
    }, 0);
  };

  const getCartItemsCount = () => {
    return state.items.reduce((total, item) => total + item.quantity, 0);
  };

  const isInCart = (productId) => {
    return state.items.some(item => item._id === productId);
  };

  const getItemQuantity = (productId) => {
    const item = state.items.find(item => item._id === productId);
    return item ? item.quantity : 0;
  };

  const value = {
    items: state.items,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartItemsCount,
    isInCart,
    getItemQuantity,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};