import { Routes, Route, BrowserRouter, useLocation } from 'react-router-dom';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Productos from './pages/Productos.jsx';
import RegisterModal from './components/RegisterModal.jsx';
import Dashboard from './components/dashboard/Dashboard.jsx';
import PanelUsers from './components/dashboard/PanelUsers.jsx';
import PanelProducts from './components/dashboard/PanelProducts.jsx';
import PanelOrders from './components/dashboard/PanelOrders.jsx';
import PanelCategories from './components/dashboard/PanelCategories.jsx';
import PanelReportes from './components/dashboard/PanelReportes.jsx';
import PanelConfig from './components/dashboard/PanelConfig.jsx';
import PanelProfile from './components/dashboard/PanelProfile.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import CartDrawer from './components/cart/CartDrawer.jsx';
import { useState } from 'react';

function App() {
  const [isCartOpen, setCartOpen] = useState(false);
  const toggleCart = () => setCartOpen(!isCartOpen);

  return (
    <BrowserRouter>
      <MainRoutes isCartOpen={isCartOpen} toggleCart={toggleCart}/>
    </BrowserRouter>
  );
}

function MainRoutes({isCartOpen,toggleCart}) {

  const location = useLocation();
  const rutasSinNavbar = ['/dashboard', '/panel-users','/panel-products','/panel-orders',
                          '/panel-categories','/panel-reportes','/panel-config','/panel-profile'];
  const ocultarNavbar = rutasSinNavbar.includes(location.pathname);

  return (
    <>
      {!ocultarNavbar && <Navbar toggleCart={toggleCart} />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/product-detail/:id" element={<ProductDetail />} />
        <Route path="/register" element={<RegisterModal />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
        <Route path="/panel-users" element={<ProtectedRoute><PanelUsers/></ProtectedRoute>} />
        <Route path="/panel-products" element={<ProtectedRoute><PanelProducts/></ProtectedRoute>} />
        <Route path="/panel-orders" element={<ProtectedRoute><PanelOrders/></ProtectedRoute>} />
        <Route path="/panel-categories" element={<ProtectedRoute><PanelCategories/></ProtectedRoute>} />
        <Route path="/panel-reportes" element={<ProtectedRoute><PanelReportes/></ProtectedRoute>}/>
        <Route path="/panel-config" element={<ProtectedRoute><PanelConfig/></ProtectedRoute>} />
        <Route path="/panel-profile" element={<ProtectedRoute><PanelProfile/></ProtectedRoute>} />
      </Routes>

      <CartDrawer isOpen={isCartOpen} toggleCart={toggleCart}/>
      {!ocultarNavbar && <Footer />}
    </>
  );
}

export default App;
