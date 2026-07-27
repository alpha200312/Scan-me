import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MessageSquare, 
  ShieldCheck, 
  CheckCircle2, 
  Cpu, 
  Layers, 
  Info,
  ExternalLink,
  Share2,
  Sparkles
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('specs');
  const [isHovered, setIsHovered] = useState(false);

  const product = {
    id: "quantum-bottle-v2",
    name: "Quantum Ultra-Hydrate Smart Bottle",
    brand: "ScanMe Labs",
    price: "$45.00",
    mrp: "$60.00",
    image: "https://images.unsplash.com/photo-1602143399827-7211ec3ad93e?auto=format&fit=crop&q=80&w=800",
    description: "The next generation of hydration. This smart bottle utilizes aerospace-grade titanium and a verified bio-sensor to track water purity in real-time.",
    specs: [
      { label: "Material", value: "Bio-Titanium" },
      { label: "BPA Content", value: "0% Verified" },
      { label: "Battery", value: "30 Days" },
      { label: "Weight", value: "240g" }
    ]
  };

  return (
    <div style={styles.page}>
      {/* --- PREMIUM GLASS NAVBAR --- */}
      <nav style={styles.navbar}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          <ArrowLeft size={22} color="#94a3b8" />
        </button>
        <div style={styles.navBrand}>
          <div style={styles.logoSquare}><ShieldCheck size={16} color="white" /></div>
          <span style={styles.logoText}>SCANME <span style={{color: '#3b82f6'}}>PRO</span></span>
        </div>
        <button style={styles.backBtn}><Share2 size={20} color="#94a3b8" /></button>
      </nav>

      <main style={styles.container}>
        
        {/* --- INTERACTIVE HERO SECTION --- */}
        <section style={styles.heroSection}>
          <div style={styles.imageWrapper}>
            <div style={styles.imageGlow}></div>
            <img src={product.image} alt={product.name} style={styles.productImg} />
            <div style={styles.scanLine}></div> {/* Visual effect */}
          </div>

          <div style={styles.mainMeta}>
            <div style={styles.badge}>
              <Sparkles size={12} color="#3b82f6" /> 
              <span>VERIFIED INTELLIGENCE</span>
            </div>
            <h1 style={styles.title}>{product.name}</h1>
            <p style={styles.brand}>{product.brand} • v2.4 Enterprise</p>
            
            <div style={styles.priceContainer}>
              <span style={styles.price}>{product.price}</span>
              <span style={styles.mrp}>{product.mrp}</span>
              <span style={styles.discount}>25% OFF</span>
            </div>
          </div>
        </section>

        {/* --- INTERACTIVE TABS --- */}
        <section style={styles.tabSection}>
          <div style={styles.tabHeader}>
            {['specs', 'details', 'auth'].map((tab) => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  ...styles.tabLink,
                  color: activeTab === tab ? '#3b82f6' : '#94a3b8',
                  borderBottom: activeTab === tab ? '2px solid #3b82f6' : '2px solid transparent'
                }}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </div>

          <div style={styles.tabContent}>
            {activeTab === 'specs' && (
              <div style={styles.grid}>
                {product.specs.map((s, i) => (
                  <div key={i} style={styles.specCard}>
                    <span style={styles.specLabel}>{s.label}</span>
                    <span style={styles.specValue}>{s.value}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'details' && (
              <p style={styles.descriptionText}>{product.description}</p>
            )}
            {activeTab === 'auth' && (
              <div style={styles.authCard}>
                <CheckCircle2 color="#10b981" size={24} />
                <div style={{marginLeft: '12px'}}>
                  <p style={{fontWeight: '700', margin: 0}}>Manufacturer Verified</p>
                  <p style={{fontSize: '12px', color: '#94a3b8', margin: 0}}>ID: SM-8829-QX-2025</p>
                </div>
              </div>
            )}
          </div>
        </section>

        <footer style={styles.footer}>
          <div style={styles.footerLine}></div>
          <p>© 2025 ScanMe Labs • Product Intelligence Protocol</p>
        </footer>
      </main>

      {/* --- THE FLOATING AI ACTION BAR --- */}
      <div style={styles.floatingBar}>
        <div style={styles.floatingContent}>
          <div style={{display: 'flex', flexDirection: 'column'}}>
            <span style={styles.floatPrice}>{product.price}</span>
            <span style={styles.floatTax}>Inc. all taxes</span>
          </div>
          
          <button 
            style={{
              ...styles.aiButton,
              transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
              boxShadow: isHovered ? '0 10px 20px rgba(59, 130, 246, 0.4)' : '0 4px 12px rgba(0,0,0,0.5)'
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => navigate(`/chat/${product.id}`)}
          >
            <div style={styles.aiIcon}><Cpu size={18} color="white" /></div>
            CONSULT PRODUCT AI
          </button>
        </div>
      </div>
    </div>
  );
};

// --- MODERN THEME STYLES ---
const styles = {
  page: {
    backgroundColor: '#0f172a', // Midnight Navy/Black
    color: '#f8fafc',
    minHeight: '100vh',
    fontFamily: "'Inter', sans-serif",
    paddingBottom: '120px'
  },
  navbar: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 24px',
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid rgba(255,255,255,0.05)'
  },
  backBtn: { background: 'none', border: 'none', cursor: 'pointer' },
  logoSquare: { backgroundColor: '#3b82f6', padding: '6px', borderRadius: '8px' },
  navBrand: { display: 'flex', alignItems: 'center', gap: '10px' },
  logoText: { fontWeight: '900', fontSize: '18px', letterSpacing: '1px' },
  
  container: { maxWidth: '600px', margin: '0 auto' },
  
  heroSection: { padding: '24px', textAlign: 'center' },
  imageWrapper: { 
    position: 'relative', 
    backgroundColor: '#1e293b', 
    borderRadius: '32px', 
    padding: '40px',
    marginBottom: '24px',
    border: '1px solid rgba(255,255,255,0.05)',
    overflow: 'hidden'
  },
  imageGlow: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '200px',
    height: '200px',
    backgroundColor: '#3b82f6',
    filter: 'blur(100px)',
    opacity: 0.2
  },
  productImg: { width: '100%', maxHeight: '300px', objectFit: 'contain', zIndex: 2, position: 'relative' },
  scanLine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '2px',
    background: 'linear-gradient(to right, transparent, #3b82f6, transparent)',
    animation: 'scan 3s linear infinite',
    zIndex: 3
  },

  mainMeta: { textAlign: 'left' },
  badge: { 
    display: 'inline-flex', 
    alignItems: 'center', 
    gap: '6px', 
    backgroundColor: 'rgba(59, 130, 246, 0.1)', 
    padding: '4px 12px', 
    borderRadius: '20px', 
    fontSize: '10px', 
    fontWeight: '800', 
    color: '#3b82f6',
    border: '1px solid rgba(59, 130, 246, 0.2)'
  },
  title: { fontSize: '28px', fontWeight: '900', margin: '12px 0 4px 0', letterSpacing: '-0.5px' },
  brand: { color: '#94a3b8', fontSize: '14px', fontWeight: '500' },
  
  priceContainer: { display: 'flex', alignItems: 'baseline', gap: '12px', marginTop: '16px' },
  price: { fontSize: '32px', fontWeight: '900', color: '#fff' },
  mrp: { fontSize: '16px', color: '#64748b', textDecoration: 'line-through' },
  discount: { color: '#10b981', fontWeight: '800', fontSize: '12px' },

  tabSection: { padding: '24px' },
  tabHeader: { display: 'flex', gap: '24px', borderBottom: '1px solid #1e293b', marginBottom: '20px' },
  tabLink: { 
    background: 'none', 
    border: 'none', 
    paddingBottom: '12px', 
    fontSize: '12px', 
    fontWeight: '800', 
    cursor: 'pointer',
    transition: 'all 0.3s' 
  },
  
  grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  specCard: { backgroundColor: '#1e293b', padding: '16px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.03)' },
  specLabel: { display: 'block', fontSize: '10px', color: '#94a3b8', fontWeight: '700', marginBottom: '4px' },
  specValue: { fontSize: '15px', fontWeight: '800' },
  
  descriptionText: { color: '#94a3b8', lineHeight: '1.7', fontSize: '14px' },
  authCard: { 
    display: 'flex', 
    alignItems: 'center', 
    padding: '20px', 
    backgroundColor: '#0f172a', 
    borderRadius: '16px', 
    border: '1px solid #10b981' 
  },

  footer: { padding: '40px 24px', textAlign: 'center' },
  footerLine: { height: '1px', backgroundColor: '#1e293b', marginBottom: '20px' },

  floatingBar: {
    position: 'fixed',
    bottom: '24px',
    left: '24px',
    right: '24px',
    zIndex: 200
  },
  floatingContent: {
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    backdropFilter: 'blur(20px)',
    padding: '16px 24px',
    borderRadius: '24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    border: '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.4)'
  },
  floatPrice: { fontSize: '20px', fontWeight: '900' },
  floatTax: { fontSize: '10px', color: '#94a3b8' },
  
  aiButton: {
    backgroundColor: '#3b82f6',
    color: '#fff',
    border: 'none',
    padding: '14px 24px',
    borderRadius: '16px',
    fontWeight: '800',
    fontSize: '13px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  aiIcon: { backgroundColor: 'rgba(255,255,255,0.2)', padding: '4px', borderRadius: '6px', display: 'flex' }
};

// Add this to your Global CSS or index.css for the scan animation
// @keyframes scan {
//   0% { top: 0% }
//   100% { top: 100% }
// }

export default Home;