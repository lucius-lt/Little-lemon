import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { HashLink as Link } from 'react-router-hash-link';
import { supabase } from './pages/SupabaseClient';
import { CartProvider } from './pages/cart.jsx';
import Home from './pages/home.js';
import Reservation from './pages/reservation.jsx';
import Footer from './pages/footer.jsx';
import OrderOnline from './pages/orderOnline.jsx';
import CartPage from './pages/CartPage.jsx';
import Login from './pages/Login.jsx';
import './App.css';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();

    // Listen for login/logout changes
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <CartProvider>
      <Router>
        <MainApp user={user} />
      </Router>
    </CartProvider>
  );
}

function MainApp({ user }) {
  const navigate = useNavigate();

  // If user logs in, redirect to home
 /* useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);*/

  // If not logged in, show only login page
  if (!user) {
    return <Login />;
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', marginTop: '60px' }}>
      {/* NAVBAR */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '0.75rem 2rem',
        backgroundColor: '#EDEFEE',
        zIndex: '1000',
        position: 'fixed',
        width: '96%',
        top: '0',
        left: '0',
        height: '60px',
        boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
      }}>
        <div style={{
          fontSize: '32px',
          fontWeight: 'bold',
          color: '#495E57'
        }}>
          Little Lemon 🍋
        </div>

        <ul style={{
          display: 'flex',
          listStyle: 'none',
          gap: '30px',
          margin: 0,
          padding: '10px'
        }}>
          <li><Link to="/" style={linkStyle}>Home</Link></li>
          <li><Link smooth to="/#about" style={linkStyle}>About</Link></li>
          <li><Link to="/cart" style={linkStyle}>Cart</Link></li>
          <li><Link to="/orderOnline" style={linkStyle}>Order</Link></li>
          <li><Link to="/reservation" style={linkStyle}>Reservation</Link></li>
          <li><Link to="/login" style={linkStyle}>Login</Link></li>
        </ul>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/orderOnline" element={<OrderOnline />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </div>
  );
}

const linkStyle = {
  color: '#495E57',
  textDecoration: 'none',
  fontSize: '18px',
  fontWeight: '500'
};

export default App;
