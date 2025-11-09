import React from "react";
import './footer.css';

export default function Footer() {
    const footerLinkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontSize: "16px",
};

    return (
         <footer style={{
        backgroundColor: '#495E57',   // Dark green background
        color: 'white',               // White text
        padding: '40px 50px',         // Space inside footer
        display: 'grid',              // Grid layout
        gridTemplateColumns: 'repeat(4, 1fr)', // 4 equal columns
        gap: '40px'                   // Space between columns
      }}>
        
        {/* First column - Logo */}
        <div>
          <div style={{
            fontSize: '24px',         // Text size
            fontWeight: 'bold',       // Bold text
            color: '#F4CE14',         // Yellow color
            marginBottom: '10px'      // Space below
          }}>
            Little Lemon 🍋
          </div>
        </div>
        
        {/* Second column - Navigation links */}
        <div>
          <h4 style={{
            color: '#F4CE14',         // Yellow color
            marginBottom: '15px'      // Space below heading
          }}>
            Navigation
          </h4>
          {/* List of links */}
          <ul style={{
            listStyle: 'none',        // No bullet points
            padding: 0,               // No padding
            margin: 0                 // No margin
          }}>
            <li style={{ marginBottom: '8px' }}><a href="#home" style={footerLinkStyle}>Home</a></li>
            <li style={{ marginBottom: '8px' }}><a href="#about" style={footerLinkStyle}>About</a></li>
            <li style={{ marginBottom: '8px' }}><a href="#menu" style={footerLinkStyle}>Menu</a></li>
            <li style={{ marginBottom: '8px' }}><a href="#reservations" style={footerLinkStyle}>Reservations</a></li>
          </ul>
        </div>
        
        {/* Third column - Contact information */}
        <div>
          <h4 style={{
            color: '#F4CE14',
            marginBottom: '15px'
          }}>
            Contact
          </h4>
          <p style={{ margin: '0 0 8px 0' }}>123 Lemon Street</p>
          <p style={{ margin: '0 0 8px 0' }}>Chicago, IL 60601</p>
          <p style={{ margin: '0 0 8px 0' }}>📞 (312) 123-4567</p>
          <p style={{ margin: 0 }}>✉️ info@littlelemon.com</p>
        </div>
        
        {/* Fourth column - Social media links */}
        <div>
          <h4 style={{
            color: '#F4CE14',
            marginBottom: '15px'
          }}>
            Follow Us
          </h4>
          <div style={{
            display: 'flex',          // Flexbox layout
            gap: '15px'               // Space between icons
          }}>
            {/* Social media icons (using emoji as placeholders) */}
            <a href="#facebook" style={{ fontSize: '24px', textDecoration: 'none' }}>📘</a>
            <a href="#instagram" style={{ fontSize: '24px', textDecoration: 'none' }}>📷</a>
            <a href="#twitter" style={{ fontSize: '24px', textDecoration: 'none' }}>🐦</a>
          </div>
        </div>
      </footer>
    );
}