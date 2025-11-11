import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
} from "react-router-dom";
import { HashLink as Link } from "react-router-hash-link";
import { supabase } from "./pages/SupabaseClient";
import { CartProvider } from "./pages/cart.jsx";
import Home from "./pages/home.js";
import Reservation from "./pages/reservation.jsx";
import Footer from "./pages/footer.jsx";
import OrderOnline from "./pages/orderOnline.jsx";
import CartPage from "./pages/CartPage.jsx";
import Login from "./pages/Login.jsx";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Check Supabase session when app starts
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };
    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user || null);
      }
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  // ✅ Show loading state until session check is done
  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        Loading...
      </div>
    );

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
  // State for the mobile menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Handler to close the menu on link click
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  // 🔒 AUTHENTICATION LOGIC (Already correct)
  // If user is not logged in, always redirect to /login
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  return (
    // 1. Using class name from App.css for responsiveness
    <div className="app-container"> 
      
      {/* NAVBAR */}
      {user && (
        // 2. Using class name from App.css for navbar styling
        <nav className="navbar"> 
          
          {/* 3. Using class name from App.css for logo styling */}
          <div className="navbar-logo">
            Little Lemon 🍋
          </div>
          
          {/* Hamburger Button */}
          <button
            className="hamburger-btn" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="nav-menu"
          >
            ☰ 
          </button>

          {/* Navigation List - Toggles 'is-open' class for mobile menu */}
          <ul
            id="nav-menu"
            className={`nav-list ${isMenuOpen ? "is-open" : ""}`}
          >
            <li>
              <Link to="/" className="nav-link" onClick={handleLinkClick}>
                Home
              </Link>
            </li>
            <li>
              <Link
                smooth
                to="/#about"
                className="nav-link"
                onClick={handleLinkClick}
              >
                About
              </Link>
            </li>
            <li>
              <Link to="/cart" className="nav-link" onClick={handleLinkClick}>
                Cart
              </Link>
            </li>
            <li>
              <Link
                to="/orderOnline"
                className="nav-link"
                onClick={handleLinkClick}
              >
                Order
              </Link>
            </li>
            <li>
              <Link
                to="/reservation"
                className="nav-link"
                onClick={handleLinkClick}
              >
                Reservation
              </Link>
            </li>
            <li>
              <button
                onClick={async () => {
                  await supabase.auth.signOut();
                  navigate("/login");
                  handleLinkClick(); // Close menu after logout
                }}
                className="nav-link"
                // Minimal inline style kept for button reset
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                Logout
              </button>
            </li>
          </ul>
        </nav>
      )}

      {/* ROUTES */}
      <Routes>
        {/* If user is logged in, show home; otherwise, redirect to Login */}
        <Route
          path="/"
          element={user ? <Home /> : <Navigate to="/login" />}
        />
        
        {/* If user is not logged in, show Login; otherwise, redirect to Home */}
        <Route
          path="/login"
          element={user ? <Navigate to="/" /> : <Login />}
        />
        
        {/* Protected Routes */}
        <Route
          path="/cart"
          element={user ? <CartPage /> : <Navigate to="/login" />}
        />
        <Route
          path="/reservation"
          element={user ? <Reservation /> : <Navigate to="/login" />}
        />
        <Route
          path="/orderOnline"
          element={user ? <OrderOnline /> : <Navigate to="/login" />}
        />
      </Routes>

      {user && <Footer />}
    </div>
  );
}

// ❌ The linkStyle object is removed as styles are in CSS
// const linkStyle = { ... };

export default App;