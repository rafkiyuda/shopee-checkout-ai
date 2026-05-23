import React, { useEffect } from 'react';
import { ArrowLeft, MapPin, ShieldCheck, ChevronRight, Store } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handlePlaceOrder = () => {
    // Navigate to claim page to demonstrate the post-purchase AI claim process
    navigate('/claim');
  };

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={24} color="#ee4d2d" />
        </button>
        <h1>Checkout</h1>
      </div>

      <div className="address-section">
        <div className="address-title">
          <MapPin size={16} color="#ee4d2d" /> Delivery Address
        </div>
        <div className="address-details">
          <strong>Rafki Yuda (+62 812-3456-7890)</strong><br />
          Jl. Jendral Sudirman No. 1, Jakarta Selatan, DKI Jakarta, 12190
        </div>
      </div>

      <div className="product-summary">
        <div className="shop-name">
          <Store size={16} /> BM GROSIR ELEKTRONIK
        </div>
        <div className="product-item">
          <img src="https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500&q=80" alt="Toshiba Fridge" />
          <div className="product-item-details">
            <div className="product-item-title text-truncate-2">
              TOSHIBA GR RS 696WE SIDE BY SIDE REFRIGERATOR 555 LITER ORIGINAL BRAND
            </div>
            <div className="product-item-price">
              Rp8.022.900 <span className="quantity">x1</span>
            </div>
          </div>
        </div>
      </div>

      {/* NEW FEATURE: ZERO RISK CHECKOUT AUTO-INSURANCE */}
      <div className="insurance-section">
        <div className="insurance-icon">
          <ShieldCheck size={24} />
        </div>
        <div className="insurance-info">
          <div className="insurance-title">
            Protected by Shopee
            <span style={{backgroundColor: '#059669', color: 'white', padding: '2px 6px', borderRadius: '10px', fontSize: '10px'}}>Auto-Applied</span>
          </div>
          <div className="insurance-desc">
            Your bulky item ({'>'} Rp1M) is automatically insured. Zero Risk Checkout guarantees seamless refund/replacement if damaged during transit.
          </div>
          <div style={{marginTop: '8px', fontSize: '12px', display: 'flex', justifyContent: 'space-between'}}>
            <span style={{color: '#666'}}>Electronics Protection Premium</span>
            <div>
              <span className="insurance-price">Rp40.114</span> <span className="insurance-free">Free</span>
            </div>
          </div>
        </div>
      </div>

      <div className="payment-section">
        <div className="payment-row">
          <span>Merchandise Subtotal</span>
          <span>Rp8.022.900</span>
        </div>
        <div className="payment-row">
          <span>Shipping Subtotal</span>
          <span>Rp150.000</span>
        </div>
        <div className="payment-row">
          <span>Shipping Discount</span>
          <span style={{color: '#ee4d2d'}}>-Rp150.000</span>
        </div>
        <div className="payment-row">
          <span>Electronics Protection</span>
          <span style={{color: '#059669'}}>Free (Auto)</span>
        </div>
        <div className="payment-row total">
          <span>Total Payment</span>
          <span style={{color: '#ee4d2d'}}>Rp8.022.900</span>
        </div>
      </div>

      <div className="checkout-bottom-bar">
        <div className="total-payment">
          <span className="total-label">Total Payment</span>
          <span className="total-amount">Rp8.022.900</span>
        </div>
        <button className="place-order-btn" onClick={handlePlaceOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
}
