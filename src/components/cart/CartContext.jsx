import { createContext, useContext, useState, useEffect, useMemo } from 'react';

const CartContext = createContext();


export const CartProvider = ({children}) =>{
    const [cartItems, setCartItems] = useState([]);

    useEffect(()=> {
        const stored = localStorage.getItem('cart');
        if(stored) setCartItems(JSON.parse(stored));
    },[]);

    useEffect(()=>{
        localStorage.setItem('cart',JSON.stringify(cartItems));
    },[cartItems]);


    const addCart = (product) => {
        const parsePrice = (val) => {
            if(typeof val === 'number') return val;
            if(!val) return 0;

            const cleaned = String(val).replace(/[^0-9]/g,'');
           return parseInt(cleaned, 10)|| 0;
        };
        const cleanPrice =  parsePrice(product.price);

        setCartItems((prevCart) => {
            const  existingItem = prevCart.find(item => item.id === product.id);

            if(existingItem){
                return prevCart.map(item => item.id === product.id ?
                    {...item, quantity: item.quantity + 1}: item
                );
            }else{
                return [...prevCart,{...product, price: cleanPrice, quantity:1 }];
            }
        });

    };


    const removeFromCart = (id) => {
        setCartItems((prev)=> prev.filter((item)=> item.id !== id));
    }


    const updateQuantity = (id, quantity) => {
        const q = Number(quantity) || 1;
        setCartItems((prev) => 
        prev.map((item) => (item.id === id ? {...item, quantity: q}: item))
    );
    };


    const total = useMemo(() => {
        return cartItems.reduce((acc, item) => acc + (Number(item.price)||0)* (item.quantity || 0),0);
    }, [cartItems]);


    const clearCart = () =>{
        setCartItems([]);
    };

    return(
        <CartContext.Provider value={{ cartItems, addCart, removeFromCart, updateQuantity,total, clearCart}}>
            {children}
        </CartContext.Provider>
    );


    
};

export const useCart = () => useContext(CartContext);