import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, MessageSquare, ShieldCheck, Star } from 'lucide-react';

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div style={{ backgroundColor: '#f8fafc', minHeight: '100vh', padding: '20px' }}>
      {/* Back Button */}
      <button onClick={() => navigate('/')} style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
        <ArrowLeft size={20} /> Back
      </button>

      <div style={{ maxWidth: '600px', margin: '0 auto', backgroundColor: 'white', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <img src="https://images.unsplash.com/photo-1602143399827-7211ec3ad93e?w=800" alt="Product" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
        
        <div style={{ padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h1 style={{ fontSize: '24px', fontWeight: '800' }}>Quantum Smart Bottle</h1>
            <span style={{ fontSize: '20px', fontWeight: '700', color: '#2563eb' }}>$45.00</span>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '10px', color: '#059669', fontSize: '14px', fontWeight: '600' }}>
            <ShieldCheck size={18} /> Verified Manufacturer Data
          </div>

          <p style={{ marginTop: '20px', color: '#64748b', lineHeight: '1.6' }}>
            Aerospace-grade titanium bottle with built-in hydration tracking. Verified 100% BPA-Free and Eco-friendly.
          </p>

          <div style={{ marginTop: '30px', borderTop: '1px solid #f1f5f9', paddingTop: '20px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Nutrition & Specs</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
              <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '10px', fontSize: '13px' }}><b>Capacity:</b> 750ml</div>
              <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '10px', fontSize: '13px' }}><b>BPA:</b> 0%</div>
            </div>
          </div>

          {/* LINK TO CHAT */}
        <div 
  style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
  onClick={() => navigate(`/chat/${id}`)} // This uses the ID of the current product
>
  <div style={{ backgroundColor: '#2563eb', padding: '6px', borderRadius: '8px' }}>
     <ShieldCheck size={20} color="white" />
  </div>
  <span style={{ fontWeight: '800', fontSize: '20px', color: '#0f172a' }}>ScanMe</span>
</div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;