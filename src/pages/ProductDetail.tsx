import React, { useEffect } from 'react';
import { ArrowLeft, Share2, MoreVertical, ShieldCheck, Truck, MessageCircle, ShoppingCart, ChevronRight } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import './ProductDetail.css';

export default function ProductDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleBuy = () => {
    navigate('/checkout');
  };

  return (
    <div className="product-detail-page">
      {/* Image Gallery */}
      <div className="product-image-container">
        <div className="top-nav">
          <button className="icon-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={20} />
          </button>
          <div style={{display: 'flex', gap: '10px'}}>
            <button className="icon-btn">
              <Share2 size={20} />
            </button>
            <button className="icon-btn">
              <MoreVertical size={20} />
            </button>
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&q=80" alt="Product" />
      </div>

      {/* Flash Sale Banner */}
      <div className="flash-sale-banner">
        <span>% Special: 6% off saving Rp512,1RB</span>
        <span>End in 00 : 59 : 55</span>
      </div>

      {/* Product Info */}
      <div className="product-info-section">
        <div className="price-row">
          <div className="current-price">
            Rp8.022.900 
          </div>
          <div className="spaylater-info">Rp2.674.300 x 3 months with SPayLater {'>'}</div>
        </div>
        <div className="product-title-row">
          <span className="star-tag" style={{marginRight: '6px'}}>Star</span>
          TOSHIBA GR RS 696WE SIDE BY SIDE REFRIGERATOR 555 LITER ORIGINAL BRAND
        </div>
      </div>

      {/* Shipping Info */}
      <div className="shipping-section">
        <Truck className="shipping-icon" size={20} />
        <div className="shipping-details">
          <div className="shipping-title">Guaranteed to get by 25 - 27 May</div>
          <div className="shipping-title" style={{marginTop: '8px'}}>Free shipping <span style={{color: '#ee4d2d', border: '1px solid #ee4d2d', fontSize: '10px', padding: '0 4px', borderRadius: '2px'}}>VIP</span></div>
          <div className="shipping-desc">Get up to Rp10.000 if order arrives late</div>
        </div>
        <ChevronRight size={20} color="#757575" />
      </div>

      {/* NEW FEATURE: Zero Risk Checkout (Auto Insurance) */}
      <div className="protection-section">
        <ShieldCheck className="protection-icon" size={24} />
        <div className="protection-details">
          <div className="protection-title">
            Electronics Protection
            <span className="protection-badge">FREE</span>
          </div>
          <div className="protection-desc">Bulky Item {'>'} Rp1M automatically protected by Shopee</div>
        </div>
        <ChevronRight size={20} color="#757575" />
      </div>

      {/* Bottom Action Bar */}
      <div className="bottom-action-bar">
        <button className="action-item">
          <MessageCircle size={20} style={{marginBottom: '4px'}} />
          Chat Now
        </button>
        <button className="action-item cart">
          <ShoppingCart size={20} style={{marginBottom: '4px'}} />
          Add to Cart
        </button>
        <button className="action-buy" onClick={handleBuy}>
          Buy with Voucher
          <span className="buy-price">Rp8.022.900</span>
        </button>
      </div>
    </div>
  );
}
