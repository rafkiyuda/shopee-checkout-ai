import React, { useState, useEffect } from 'react';
import { ArrowLeft, Box, Camera, CheckCircle, RotateCcw, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './ClaimPage.css';

export default function ClaimPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'status' | 'scanning' | 'result'>('status');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleStartClaim = () => {
    setStep('scanning');
    // Simulate AI scanning process
    setTimeout(() => {
      setStep('result');
    }, 3000);
  };

  return (
    <div className="claim-page">
      <div className="claim-header">
        <button className="back-btn" onClick={() => navigate('/')}>
          <ArrowLeft size={24} color="#ee4d2d" />
        </button>
        <h1>Order Status</h1>
      </div>

      <div className="order-status">
        <Box size={48} className="status-icon" />
        <div className="status-title">Order Delivered</div>
        <div className="status-desc">Your bulky item has arrived. Please check the condition.</div>
      </div>

      <div className="claim-section">
        <div style={{display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', fontWeight: '500'}}>
          <AlertTriangle size={18} color="#ee4d2d" /> Is your item damaged?
        </div>

        {step === 'status' && (
          <>
            <p style={{fontSize: '14px', color: '#666', marginBottom: '20px'}}>
              Don't worry! Your order is protected by <strong>Zero Risk Checkout</strong>. You can process an instant claim using our AI-enabled damage verification.
            </p>
            <button className="claim-btn" onClick={handleStartClaim}>
              Report Damage (AI Verification)
            </button>
          </>
        )}

        {step === 'scanning' && (
          <div className="ai-scan-container">
            <img src="https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500&q=80" alt="Damaged fridge" />
            <div className="scan-line"></div>
            <div className="scan-overlay">
              <div className="scanning-text">
                <Camera size={16} /> Scanning Damage...
              </div>
            </div>
          </div>
        )}

        {step === 'result' && (
          <>
            <div className="ai-scan-container" style={{height: '150px'}}>
              <img src="https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500&q=80" alt="Damaged fridge" />
              <div className="scan-overlay" style={{borderColor: '#22c55e'}}>
                <div className="scanning-text" style={{backgroundColor: 'rgba(22, 163, 74, 0.9)'}}>
                  <CheckCircle size={16} /> Dent Detected (98% Match)
                </div>
              </div>
            </div>
            
            <div className="result-card">
              <div className="result-header">
                <CheckCircle size={20} /> AI Validation Successful
              </div>
              <div className="result-desc">
                Structural damage confirmed. Under Zero Risk Checkout, your claim is instantly approved without manual review.
              </div>
              <button className="auto-refund-btn" onClick={() => alert('Refund process initiated successfully!')}>
                <RotateCcw size={18} /> Process Automatic Refund
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
