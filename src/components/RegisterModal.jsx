import React, { useState } from "react";
import { FaTimes, FaLock, FaUser, FaVoicemail, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import '../style/registermodal.css';

function RegisterModal({ isOpen, onClose }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();

  //Estados login =================================
  const [loginValues, setLoginValues] = useState({
    email: '',
    password: ''
  })

  const [loginErrors, setLoginErrors] = useState({
    email: '',
    password: '',
    general: ''
  })


  //Estados register ==============================


  const [registerValues, setRegisterValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [registerErrors, setRegisterErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    general: ''
  });


  if (!isOpen) return null;
  // small validators implemented locally (simple, professional)
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const passwordStrengthHint = (pwd) => {
    if (!pwd) return 'La contraseña es requerida';
    if (pwd.length < 8) return 'Mínimo 8 caracteres';
    if (!/[A-Z]/.test(pwd)) return 'Incluye al menos una mayúscula';
    if (!/[0-9]/.test(pwd)) return 'Incluye al menos un número';
    return '';
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginValues({ ...loginValues, [name]: value });
    // clear general errors while typing
    setLoginErrors((prev) => ({ ...prev, general: '' }));

    // validaciones en cambio
    if (name === 'email') {
      setLoginErrors((prev) => ({ ...prev, email: isValidEmail(value) ? '' : 'Correo inválido' }));
    }

    if (name === 'password') {
      setLoginErrors((prev) => ({ ...prev, password: passwordStrengthHint(value) }));
    }
  };

  const handleLoginBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'email') {
      setLoginErrors((prev) => ({ ...prev, email: value && isValidEmail(value) ? '' : 'Correo inválido' }));
    }
    if (name === 'password') {
      setLoginErrors((prev) => ({ ...prev, password: passwordStrengthHint(value) }));
    }
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    // validaciones finales
    const emailErr = loginValues.email && isValidEmail(loginValues.email) ? '' : 'Correo inválido';
    const pwdErr = passwordStrengthHint(loginValues.password);
    setLoginErrors({ ...loginErrors, email: emailErr, password: pwdErr });
    if (!emailErr && !pwdErr) {
      // buscar en localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const found = users.find(u => u.email === loginValues.email);
      if (!found) {
        setLoginErrors(prev => ({ ...prev, general: 'Usuario no encontrado' }));
        return;
      }
      if (found.password !== loginValues.password) {
        setLoginErrors(prev => ({ ...prev, general: 'Contraseña incorrecta' }));
        return;
      }

      // éxito
      localStorage.setItem( 'auth_user',JSON.stringify({...found,role: found.isAdmin ? "ADMIN" : "USER"}));

      console.log('Login OK', found);
      alert('Bienvenido de nuevo, ' + found.name + '!');
      setLoginValues({ email: '', password: '' });
      onClose();
      if (found.isAdmin) {
        navigate('/dashboard');
      } else {
        navigate('/');
      }
    }
  };

  // register handlers
  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterValues({ ...registerValues, [name]: value });
    // clear general error while typing
    setRegisterErrors((prev) => ({ ...prev, general: '' }));

    if (name === 'email') {
      setRegisterErrors((prev) => ({ ...prev, email: isValidEmail(value) ? '' : 'Correo inválido' }));
    }

    if (name === 'password') {
      setRegisterErrors((prev) => ({ ...prev, password: passwordStrengthHint(value) }));
    }

    if (name === 'confirmPassword') {
      setRegisterErrors((prev) => ({ ...prev, confirmPassword: value === registerValues.password ? '' : 'No coinciden' }));
    }

    if (name === 'name') {
      setRegisterErrors((prev) => ({ ...prev, name: value.trim().length >= 3 ? '' : 'Nombre muy corto' }));
    }
  };

  const handleRegisterBlur = (e) => {
    const { name, value } = e.target;
    if (name === 'email') setRegisterErrors((prev) => ({ ...prev, email: value && isValidEmail(value) ? '' : 'Correo inválido' }));
    if (name === 'password') setRegisterErrors((prev) => ({ ...prev, password: passwordStrengthHint(value) }));
    if (name === 'confirmPassword') setRegisterErrors((prev) => ({ ...prev, confirmPassword: value === registerValues.password ? '' : 'No coinciden' }));
    if (name === 'name') setRegisterErrors((prev) => ({ ...prev, name: value.trim().length >= 3 ? '' : 'Nombre muy corto' }));
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const nameErr = registerValues.name.trim().length >= 3 ? '' : 'Nombre muy corto';
    const emailErr = isValidEmail(registerValues.email) ? '' : 'Correo inválido';
    const pwdErr = passwordStrengthHint(registerValues.password);
    const confirmErr = registerValues.confirmPassword === registerValues.password ? '' : 'No coinciden';
    setRegisterErrors({ ...registerErrors, name: nameErr, email: emailErr, password: pwdErr, confirmPassword: confirmErr });
    if (!nameErr && !emailErr && !pwdErr && !confirmErr) {
      // persistir usuario en localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      if (users.some(u => u.email === registerValues.email)) {
        setRegisterErrors(prev => ({ ...prev, general: 'Ya existe una cuenta con ese correo' }));
        return;
      }
      const newUser = { name: registerValues.name.trim(), email: registerValues.email, password: registerValues.password };
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('auth_user', JSON.stringify(newUser));
      console.log('Register OK', newUser);
      alert('Registro exitoso. Bienvenido, ' + newUser.name + '!');
      setRegisterValues({ name: '', email: '', password: '', confirmPassword: '' });
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>

        <div className="modal-content">
          {!isSignUp ? (
            // Sign In Form
            <form className="modal-form" onSubmit={handleLoginSubmit}>
              <h2>Iniciar Sesión</h2>
              
              <div className="modal-social">
                <a href="#" className="modal-social-icon"><FaFacebook /></a>
                <a href="#" className="modal-social-icon"><FaTwitter /></a>
                <a href="#" className="modal-social-icon"><FaInstagram /></a>
                <a href="#" className="modal-social-icon"><FaLinkedin /></a>
              </div>

              <p className="modal-subtitle">Use su correo y contraseña</p>
              {loginErrors.general && <span className="modal-error-message">{loginErrors.general}</span>}

              <div className={`modal-input-group ${loginErrors.email ? 'error' : ''}`}>
                <FaVoicemail className="modal-input-icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="Correo"
                  required
                  value={loginValues.email}
                  onChange={handleLoginChange}
                  onBlur={handleLoginBlur}
                />
              </div>
              {loginErrors.email && <span className="modal-error-message">{loginErrors.email}</span>}

              <div className={`modal-input-group ${loginErrors.password ? 'error' : ''}`}>
                <FaLock className="modal-input-icon" />
                <input
                  type="password"
                  name="password"
                  placeholder="Contraseña"
                  required
                  value={loginValues.password}
                  onChange={handleLoginChange}
                  onBlur={handleLoginBlur}
                />
              </div>
              {loginErrors.password && <span className="modal-error-message">{loginErrors.password}</span>}

              <a href="#" className="modal-forgot-password">¿Olvidaste tu contraseña?</a>

              <button type="submit" className="modal-button">Iniciar Sesión</button>

              <p className="modal-toggle">
                ¿No tienes cuenta? <button type="button" onClick={() => setIsSignUp(true)} className="modal-toggle-btn">Regístrate aquí</button>
              </p>
            </form>
          ) : (
            // Sign Up Form
            <form className="modal-form" onSubmit={handleRegisterSubmit}>
              <h2>Registrarse</h2>
              
              <div className="modal-social">
                <a href="#" className="modal-social-icon"><FaFacebook /></a>
                <a href="#" className="modal-social-icon"><FaTwitter /></a>
                <a href="#" className="modal-social-icon"><FaInstagram /></a>
                <a href="#" className="modal-social-icon"><FaLinkedin /></a>
              </div>

              <p className="modal-subtitle">Use su correo para registrarse</p>
              {registerErrors.general && <span className="modal-error-message">{registerErrors.general}</span>}

              <div className={`modal-input-group ${registerErrors.name ? 'error' : ''}`}>
                <FaUser className="modal-input-icon" />
                <input
                  type="text"
                  name="name"
                  placeholder="Nombre completo"
                  required
                  value={registerValues.name}
                  onChange={handleRegisterChange}
                  onBlur={handleRegisterBlur}
                />
              </div>
              {registerErrors.name && <span className="modal-error-message">{registerErrors.name}</span>}

              <div className={`modal-input-group ${registerErrors.email ? 'error' : ''}`}>
                <FaVoicemail className="modal-input-icon" />
                <input
                  type="email"
                  name="email"
                  placeholder="Correo"
                  required
                  value={registerValues.email}
                  onChange={handleRegisterChange}
                  onBlur={handleRegisterBlur}
                />
              </div>
              {registerErrors.email && <span className="modal-error-message">{registerErrors.email}</span>}

              <div className={`modal-input-group ${registerErrors.password ? 'error' : ''}`}>
                <FaLock className="modal-input-icon" />
                <input
                  type="password"
                  name="password"
                  placeholder="Contraseña"
                  required
                  value={registerValues.password}
                  onChange={handleRegisterChange}
                  onBlur={handleRegisterBlur}
                />
              </div>
              {registerErrors.password && <span className="modal-error-message">{registerErrors.password}</span>}

              <div className={`modal-input-group ${registerErrors.confirmPassword ? 'error' : ''}`}>
                <FaLock className="modal-input-icon" />
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirmar contraseña"
                  required
                  value={registerValues.confirmPassword}
                  onChange={handleRegisterChange}
                  onBlur={handleRegisterBlur}
                />
              </div>
              {registerErrors.confirmPassword && <span className="modal-error-message">{registerErrors.confirmPassword}</span>}

              <button type="submit" className="modal-button">Registrarse</button>

              <p className="modal-toggle">
                ¿Ya tienes cuenta? <button type="button" onClick={() => setIsSignUp(false)} className="modal-toggle-btn">Inicia sesión aquí</button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default RegisterModal;
