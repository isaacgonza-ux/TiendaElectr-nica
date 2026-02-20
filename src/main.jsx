import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from './components/cart/CartContext.jsx';

// Seed an admin user in localStorage for initial login (only if missing)
const seedAdminUser = () => {
  try {
    const existing = JSON.parse(localStorage.getItem('users') || '[]');
    const adminEmail = 'admin@example.com';
    const already = existing.find(u => u.email === adminEmail);
    if (!already) {
      const admin = { name: 'Admin', email: adminEmail, password: 'Admin1234', isAdmin: true };
      existing.push(admin);
      localStorage.setItem('users', JSON.stringify(existing));
      console.info('Seeded admin user:', adminEmail);
    } else {
      // Ensure existing admin has isAdmin flag
      let changed = false;
      const updated = existing.map(u => {
        if (u.email === adminEmail && !u.isAdmin) {
          changed = true;
          return { ...u, isAdmin: true };
        }
        return u;
      });
      if (changed) {
        localStorage.setItem('users', JSON.stringify(updated));
        console.info('Updated existing admin user with isAdmin flag');
      }
    }
  } catch (err) {
    console.warn('Could not seed admin user', err);
  }
};

seedAdminUser();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
    
      <App />

    </CartProvider>
   
  </StrictMode>
)
