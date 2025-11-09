import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "./SupabaseClient";
import "./Login.css";

export default function LoginCard() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate(); // 👈 for navigation

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSignUp) {
      if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) alert(error.message);
      else {
        alert("Signup successful! Redirecting...");
        navigate("/"); // 👈 Redirect to homepage
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) alert(error.message);
      else {
        alert("Logged in successfully!");
        navigate("/"); // 👈 Redirect to homepage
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
