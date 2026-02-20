import React, { useState } from 'react';
import { FaBars, FaTimes, FaShoppingCart, FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import '../style/navbar.css';
import RegisterModal from './RegisterModal';
import { useCart } from './cart/CartContext';

function Navbar({toggleCart}) {
    const [isOpen, setIsOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const {cartItems} = useCart();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    const openModal = () => {
        setIsModalOpen(true);
        closeMenu();
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    return (
        <>
        <header className='navbar-tech'>
            <div className='navbar-tech-container'>
                {/* Logo */}
                <Link to="/" className='navbar-tech-logo'>
                    <span className='logo-icon'>⚡</span>
                    Tecno
                </Link>

                {/* Search Bar */}
                <div className='navbar-search'>
                    <input type="text" placeholder="Buscar productos..." />
                    <button><FaSearch /></button>
                </div>

                {/* Desktop Menu */}
                <nav className={`navbar-tech-menu ${isOpen ? 'active' : ''}`}>
                    <Link to="/" className='navbar-tech-link' onClick={closeMenu}>Inicio</Link>
                    <Link to="/productos" className='navbar-tech-link' onClick={closeMenu}>Productos</Link>
                    <Link to="/services" className='navbar-tech-link' onClick={closeMenu}>Ofertas</Link>
                    <button onClick={openModal} className='navbar-tech-link navbar-auth-btn'>Ingresa o Registrate</button>
                </nav>

                {/* Cart Icon */}
               
                <div 
                    className='navbar-cart' 
                    onClick={toggleCart} 
                    style={{ cursor: 'pointer' }}
                >
                    <FaShoppingCart className='cart-icon' />
                    <span className='cart-count'>{cartItems.length}</span>
                </div>

                {/* Hamburger */}
                <button className={`navbar-hamburger ${isOpen ? 'active' : ''}`} onClick={toggleMenu}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>
            </div>
        </header>
        <RegisterModal isOpen={isModalOpen} onClose={closeModal} />
        </>
    );
}

export default Navbar;