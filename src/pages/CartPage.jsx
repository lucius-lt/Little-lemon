import React, { useState } from 'react';
import { useCart } from './cart'; // ✅ shared cart context

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity } = useCart(); // from context
  const [tip, setTip] = useState(0);
  const [showCoupon, setShowCoupon] = useState(true);

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = 25;
  const gst = subtotal * 0.05;
  const total = subtotal + deliveryCharge + gst + tip;

  return (
    <div style={styles.container}>
      <div style={styles.mainContent}>
        {/* Left: Cart Section */}
        <div style={styles.cartSection}>
          <h2 style={styles.header}>Total Items ({cart.length})</h2>

          {cart.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#666', fontSize: '16px' }}>
              Your cart is empty 😔
            </p>
          ) : (
            cart.map(item => (
              <div key={item.id} style={styles.cartItem}>
                <img src={item.img} alt={item.name} style={styles.itemImage} />
                <div style={styles.itemDetails}>
                  <h3 style={styles.itemName}>{item.name}</h3>
                  <p style={styles.itemCategory}>{item.type}</p>
                  <div style={styles.quantityControl}>
                    <button
                      style={styles.quantityBtn}
                      onClick={() => removeFromCart(item.id)}
                    >
                      🗑️
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      readOnly
                      style={styles.quantityInput}
                    />
                    <button
                      style={styles.quantityBtn}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div style={styles.itemPrice}>₹ {item.price}</div>
              </div>
            ))
          )}

          {/* Order Summary */}
          {cart.length > 0 && (
            <div style={styles.summarySection}>
              <h2 style={styles.summaryHeader}>Order Summary</h2>
              
              <div style={styles.summaryRow}>
                <span>Subtotal :</span>
                <span>₹{subtotal}</span>
              </div>

              <div style={styles.summaryRow}>
                <span>Delivery Charges :</span>
                <span>₹{deliveryCharge}</span>
              </div>

              <div style={styles.summaryRow}>
                <span>GST (5%) :</span>
                <span>₹{gst.toFixed(2)}</span>
              </div>

              <div style={styles.summaryRow}>
                <span>Add Tip :</span>
                <div style={styles.tipControl}>
                  <button
                    style={styles.tipBtn}
                    onClick={() => setTip(Math.max(0, tip - 10))}
                  >
                    -
                  </button>
                  <span style={styles.tipAmount}>{tip}</span>
                  <button
                    style={styles.tipBtn}
                    onClick={() => setTip(tip + 10)}
                  >
                    +
                  </button>
                </div>
              </div>

              <div style={styles.totalRow}>
                <span style={styles.totalLabel}>Order Total:</span>
                <span style={styles.totalAmount}>₹{Math.round(total)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Right: Sidebar */}
        {cart.length > 0 && (
          <div style={styles.sidebar}>
            {showCoupon && (
              <div style={styles.couponCard}>
                <div style={styles.couponContent}>
                  <h3 style={styles.couponTitle}>Save @ 50% off With Dinner Deal 20</h3>
                  <a href="#" style={styles.couponLink}>View all restaurant coupons</a>
                </div>
                <button style={styles.applyBtn}>Apply</button>
              </div>
            )}

            <button style={styles.placeOrderBtn}>
              Place Order ({cart.length} items)
            </button>

            <div style={styles.policySection}>
              <h3 style={styles.policyTitle}>CANCELLATION POLICY</h3>
              <p style={styles.policyText}>
                Help us reduce food waste by avoiding cancellations after placing your order. 
                A 100% cancellation fee will be applied.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
    padding: '40px',
  },
  mainContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
  },
  cartSection: {
    flex: '1 1 600px',
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  header: { fontSize: '24px', marginBottom: '20px', fontWeight: '600' },
  cartItem: {
    display: 'flex',
    gap: '15px',
    padding: '15px 0',
    borderBottom: '1px solid #eee',
    alignItems: 'center',
  },
  itemImage: {
    width: '120px',
    height: '90px',
    objectFit: 'cover',
    borderRadius: '8px',
  },
  itemDetails: { flex: 1 },
  itemName: { fontSize: '18px', fontWeight: '600', margin: '0 0 5px 0' },
  itemCategory: { color: '#666', fontSize: '14px', margin: '0 0 10px 0' },
  quantityControl: { display: 'flex', gap: '10px', alignItems: 'center' },
  quantityBtn: {
    width: '36px',
    height: '36px',
    border: 'none',
    backgroundColor: '#f0f0f0',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  quantityInput: {
    width: '50px',
    height: '36px',
    textAlign: 'center',
    border: '1px solid #ddd',
    borderRadius: '4px',
    fontSize: '16px',
  },
  itemPrice: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#e74c3c',
  },
  summarySection: { marginTop: '30px', padding: '20px 0' },
  summaryHeader: { fontSize: '22px', fontWeight: '600', marginBottom: '20px' },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    fontSize: '16px',
  },
  tipControl: { display: 'flex', gap: '10px', alignItems: 'center' },
  tipBtn: {
    width: '30px',
    height: '30px',
    border: 'none',
    backgroundColor: '#f0f0f0',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  tipAmount: { minWidth: '40px', textAlign: 'center' },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '15px 0',
    borderTop: '2px solid #333',
    marginTop: '15px',
    fontSize: '18px',
    fontWeight: '700',
  },
  totalLabel: { color: '#e74c3c' },
  totalAmount: { color: '#e74c3c', fontSize: '24px' },
  sidebar: { flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '20px' },
  couponCard: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '15px',
  },
  couponContent: { flex: 1 },
  couponTitle: { fontSize: '16px', fontWeight: '600', margin: '0 0 10px 0' },
  couponLink: { color: '#e74c3c', textDecoration: 'none', fontSize: '14px' },
  applyBtn: {
    padding: '10px 24px',
    backgroundColor: 'white',
    border: '2px solid #e74c3c',
    color: '#e74c3c',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '14px',
  },
  placeOrderBtn: {
    padding: '18px',
    backgroundColor: '#ffd700',
    border: 'none',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  policySection: {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '20px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  policyTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#666',
    marginBottom: '10px',
    letterSpacing: '1px',
  },
  policyText: { fontSize: '14px', color: '#666', lineHeight: '1.6', margin: 0 },
};

export default CartPage;
