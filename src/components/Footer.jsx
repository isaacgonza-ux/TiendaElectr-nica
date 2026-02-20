import React from 'react';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import '../style/footer.css';

function Footer() {
    return (
        <footer className='footer'>
            <div className='footer-container'>
                {/* Sección 1: Info de la empresa */}
                <div className='footer-section'>
                    <div className='footer-logo'>
                        <span className='logo-icon'>⚡</span>
                        <h3>Tecno</h3>
                    </div>
                    <p className='footer-description'>
                        Tu tienda de tecnología confiable con los mejores productos y precios del mercado.
                    </p>
                    <div className='footer-social'>
                        <a href='#' className='social-icon'><FaFacebook /></a>
                        <a href='#' className='social-icon'><FaTwitter /></a>
                        <a href='#' className='social-icon'><FaInstagram /></a>
                        <a href='#' className='social-icon'><FaLinkedin /></a>
                    </div>
                </div>

                {/* Sección 2: Links rápidos */}
                <div className='footer-section'>
                    <h4>Enlaces Rápidos</h4>
                    <ul className='footer-links'>
                        <li><Link to='/'>Inicio</Link></li>
                        <li><Link to='/productos'>Productos</Link></li>
                        <li><a href='#'>Ofertas</a></li>
                        <li><a href='#'>Contacto</a></li>
                    </ul>
                </div>

                {/* Sección 3: Categorías */}
                <div className='footer-section'>
                    <h4>Categorías</h4>
                    <ul className='footer-links'>
                        <li><a href='#'>Laptops</a></li>
                        <li><a href='#'>Auriculares</a></li>
                        <li><a href='#'>Monitores</a></li>
                        <li><a href='#'>Accesorios</a></li>
                    </ul>
                </div>

                {/* Sección 4: Contacto */}
                <div className='footer-section'>
                    <h4>Contacto</h4>
                    <div className='footer-contact'>
                        <p><FaPhone className='contact-icon' /> +1 (555) 123-4567</p>
                        <p><FaEnvelope className='contact-icon' /> info@tecno.com</p>
                        <p><FaMapMarkerAlt className='contact-icon' /> Calle Principal 123, Ciudad</p>
                    </div>
                </div>
            </div>

            {/* Línea divisora */}
            <div className='footer-divider'></div>

            {/* Copyright */}
            <div className='footer-bottom'>
                <p>&copy; 2025 Tecno Store. Todos los derechos reservados.</p>
                <div className='footer-links-bottom'>
                    <a href='#'>Política de Privacidad</a>
                    <a href='#'>Términos y Condiciones</a>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
