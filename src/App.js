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
  // 💡 NEW STATE: To track if the mobile menu is visible
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 💡 NEW HANDLER: To close menu after clicking a link
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  // ✅ If user is not logged in, always redirect to /login
  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  return (
    // 1. Replaced main div inline style with class name for responsiveness
    <div className="app-container">
      {/* NAVBAR */}
      {user && (
        // 2. Replaced nav inline style with class name for responsiveness
        <nav className="navbar">
          {/* 3. Replaced logo inline style with class name */}
          <div className="navbar-logo">
            Little Lemon 🍋
          </div>
          
          {/* Hamburger Button (Visible only on mobile via CSS) */}
          <button
            className="hamburger-btn" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-controls="nav-menu"
          >
            ☰ 
          </button>

          {/* Navigation List - Uses class names for desktop and mobile toggle */}
          <ul
            id="nav-menu"
            // Use template literal to apply 'is-open' class when menu is clicked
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
                // Keep minimal inline style for the button reset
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
        {/* 👇 Login page visible first if not logged in */}
        <Route
          path="/login"
          element={user ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/"
          element={user ? <Home /> : <Navigate to="/login" />}
        />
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

// ❌ The linkStyle object is no longer needed as styles are in CSS
// const linkStyle = { ... };

export default App;