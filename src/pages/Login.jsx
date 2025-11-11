import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./SupabaseClient"; // ✅ adjust path if needed
import "./Login.css";

export default function LoginCard() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [fullName, setFullName] = useState(""); // ✅ added full name
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // ✅ Handle both SignUp & Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

  if (isSignUp) {
  if (password !== confirmPassword) {
    setMessage("❌ Passwords do not match!");
    return;
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: "http://localhost:3000/verified",
    },
  });

  if (error) {
    setMessage(`❌ ${error.message}`);
  } else {
    setMessage("✅ Signup successful! Redirecting...");
    // ✅ Wait briefly for Supabase to set session
    setTimeout(async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) navigate("/"); // redirect to homepage only if logged in
      else navigate("/login");    // else back to login (if verification required)
    }, 1500);
  }
}
else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) setMessage(`❌ ${error.message}`);
      else {
        setMessage("✅ Logged in successfully!");
        navigate("/"); // redirect to homepage
      }
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">{isSignUp ? "SIGN-UP" : "SIGN-IN"}</h2>
        <p className="login-subtitle">
          {isSignUp
            ? "Create your account to get started!"
            : "Please enter your login and password!"}
        </p>

        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
          )}

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {isSignUp && (
            <div className="input-group">
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Re-enter your password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>
          )}

          {!isSignUp && (
            <a href="#" className="forgot-password">
              Forgot Password ?
            </a>
          )}

          <button type="submit" className="login-btn">
            {isSignUp ? "Sign Up" : "Login"}
          </button>

          {message && <p className="message">{message}</p>}

          <div className="social-login">
            <p>Or continue with</p>
            <div className="social-icons">
              <i className="fab fa-facebook-f"></i>
              <i className="fab fa-twitter"></i>
              <i className="fab fa-google"></i>
            </div>
          </div>

          <p className="signup-link">
            {isSignUp ? (
              <>
                Already have an account?{" "}
                <span onClick={() => setIsSignUp(false)}>Sign In</span>
              </>
            ) : (
              <>
                Don’t have an account?{" "}
                <span onClick={() => setIsSignUp(true)}>Sign Up</span>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
