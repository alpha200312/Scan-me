import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, ShieldCheck, CheckCircle2, Cpu, 
  Share2, Sparkles, Fingerprint, Globe, Calendar, 
  AlertCircle, ShieldAlert 
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('specs');
  const [mainImage, setMainImage] = useState(0);

  // OPEN SOURCE PERMISSIVE LINKS (These will definitely load)
  const productImages = [
    "https://images.openfoodfacts.org/images/products/890/105/800/0100/front_en.618.400.jpg", // Maggi Front
    "https://images.openfoodfacts.org/images/products/890/105/800/0100/nutrition_en.138.400.jpg" // Maggi Back (Nutrition)
  ];

  const productData = {
    id: id || "maggi-masala",
    name: "Maggi 2-Minute Masala Noodles",
    brand: "Nestlé",
    price: "₹14.00",
    mrp: "₹15.00",
    description: "Maggi 2-Minute Masala Noodles are an instant noodles brand manufactured by Nestlé. The brand is popular in India and South Africa. Every pack is verified for quality and food safety standards.",
    core: [
      { label: "Verification ID", value: "FD-MAG-2025-IN", icon: <Fingerprint size={14}/> },
      { label: "Auth Status", value: "Verified Authentic", icon: <CheckCircle2 size={14}/> },
      { label: "Batch Number", value: "B-22091-DEL", icon: <AlertCircle size={14}/> },
      { label: "Origin", value: "India / Regional Hub", icon: <Globe size={14}/> },
      { label: "Mfg Date", value: "Jan 05, 2025", icon: <Calendar size={14}/> }
    ],
    specs: [
      { key: "Net Weight", val: "70g" },
      { key: "Total Calories", val: "310 kcal" },
      { key: "Protein", val: "6g" },
      { key: "Allergen Info", val: "Wheat, Soy" },
      { key: "Shelf Life", val: "9 Months" }
    ]
  };

  return (
    <div style={styles.page}>
      {/* --- NAVBAR --- */}
      <nav style={styles.navbar}>
        <div style={styles.navInner}>
          <button onClick={() => navigate(-1)} style={styles.iconBtn}>
            <ArrowLeft size={22} color="#0f172a" /> 
          </button>
          <div style={styles.navBrand}>
            <div style={styles.logoSquare}><ShieldCheck size={16} color="white" /></div>
            <span style={styles.logoText}>SCANME <span style={{color: '#ff6b00'}}>PRO</span></span>
          </div>
          <button style={styles.iconBtn}><Share2 size={20} color="#0f172a" /></button>
        </div>
      </nav>

      <main style={styles.container}>
        <div style={styles.landscapeGrid}>
          
          {/* LEFT: GALLERY */}
          <section style={styles.stickyLeft}>
            <div style={styles.galleryWrapper}>
              <div style={styles.mainImageCard}>
                <img src={productImages[mainImage]} alt="Maggi View" style={styles.mainImg} />
                <div style={styles.scanLine}></div>
              </div>
              
              {/* SQUARE SIDE BY SIDE THUMBNAILS */}
              <div style={styles.thumbnailRow}>
                {productImages.map((img, index) => (
                  <div 
                    key={index} 
                    onClick={() => setMainImage(index)}
                    style={{
                      ...styles.thumbCard,
                      border: mainImage === index ? '2.5px solid #ff6b00' : '1.5px solid #e2e8f0',
                    }}
                  >
                    <img src={img} alt="Thumbnail" style={styles.thumbImg} />
                  </div>
                ))}
              </div>
              <p style={styles.inspectionText}>FRONT / BACK INSPECTION</p>
            </div>
          </section>

          {/* RIGHT: CONTENT */}
          <section style={styles.rightContent}>
            <header style={styles.headerArea}>
              <div style={styles.verifiedBadge}>
                <Sparkles size={12} style={{marginRight: 6}} /> VERIFIED FOOD INTELLIGENCE
              </div>
              <h1 style={styles.title}>{productData.name}</h1>
              <div style={styles.priceRow}>
                <span style={styles.price}>{productData.price}</span>
                <span style={styles.mrp}>{productData.mrp}</span>
                <span style={styles.statusLabel}>MATCHED</span>
              </div>
            </header>

            <div style={styles.tabsContainer}>
              <div style={styles.tabHeader}>
                {['specs', 'details'].map(t => (
                  <button key={t} onClick={() => setActiveTab(t)} style={{
                    ...styles.tabLink,
                    color: activeTab === t ? '#ff6b00' : '#94a3b8',
                    borderBottom: activeTab === t ? '3px solid #ff6b00' : '3px solid transparent'
                  }}>{t.toUpperCase()}</button>
                ))}
              </div>

              <div style={styles.tabBody}>
                {activeTab === 'specs' && (
                  <div style={styles.tableEngine}>
                    <div style={styles.intelTable}>
                      <div style={styles.tableHead}>NUTRITIONAL SPECIFICATIONS</div>
                      {productData.specs.map((s, i) => (
                        <div key={i} style={{...styles.tableRow, backgroundColor: i % 2 === 0 ? '#f8fafc' : '#ffffff'}}>
                          <span style={styles.tableKey}>{s.key}</span>
                          <span style={{...styles.tableVal, color: '#ff6b00', fontWeight: '900'}}>{s.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'details' && (
                   <div style={styles.tableEngine}>
                     <p style={styles.descText}>{productData.description}</p>
                     <div style={styles.intelTable}>
                        <div style={styles.tableHead}>MANUFACTURER IDENTITY DATA</div>
                        {productData.core.map((item, i) => (
                          <div key={i} style={styles.tableRow}>
                            <span style={styles.tableKey}>{item.icon} {item.label}</span>
                            <span style={styles.tableVal}>{item.value} <CheckCircle2 size={12} color="#10b981" /></span>
                          </div>
                        ))}
                     </div>
                   </div>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* --- COMMAND DOCK (LOWERED TO PREVENT OVERLAP) --- */}
      <div style={styles.floatingBar}>
        <div style={styles.barInner}>
           <div style={styles.priceSection}>
              <span style={styles.barLabel}>TOTAL PRICE</span>
              <span style={styles.barValue}>{productData.price}</span>
           </div>
           <button onClick={() => navigate(`/chat/${productData.id}`)} style={styles.aiButton}>
             <Cpu size={18} /> ASK PRODUCT AI
           </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { backgroundColor: '#ffffff', minHeight: '100vh', color: '#0f172a', fontFamily: "'Inter', sans-serif" },
  navbar: { position: 'fixed', top: 0, width: '100%', zIndex: 5000, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', borderBottom: '1px solid #e2e8f0' },
  navInner: { maxWidth: '1200px', margin: '0 auto', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
 iconBtn: { 
  background: '#ffffff', // Pure white background
  border: '1px solid #d1d5db', // Darker, more visible border
  padding: '10px', 
  borderRadius: '12px', 
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 2px 4px rgba(0,0,0,0.05)', // Subtle shadow to make it pop
  transition: 'all 0.2s ease'
},
  navBrand: { display: 'flex', alignItems: 'center', gap: '8px' },
  logoSquare: { background: '#ff6b00', padding: '6px', borderRadius: '8px' },
  logoText: { fontWeight: '900', fontSize: '18px', color: '#0f172a' },

  // ADDED BOTTOM PADDING TO PREVENT BAR OVERLAP
  container: { maxWidth: '1250px', margin: '100px auto 0 auto', padding: '20px 24px', paddingBottom: '200px' },
  landscapeGrid: { display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '60px', alignItems: 'start' },

  stickyLeft: { position: 'sticky', top: '120px' },
  galleryWrapper: { display: 'flex', flexDirection: 'column', gap: '20px' },
  mainImageCard: { position: 'relative', backgroundColor: '#f8fafc', borderRadius: '40px', height: '550px', border: '1px solid #e2e8f0', overflow: 'hidden', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  mainImg: { width: '85%', height: '85%', objectFit: 'contain' },
  
  // CLEANER THUMBNAIL GRID
  thumbnailGrid: { display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px' },
  thumbCard: { height: '70px', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer', background: '#f8fafc', transition: 'all 0.2s' },
  thumbImg: { width: '100%', height: '100%', objectFit: 'cover' },
  
  scanLine: { position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: '#ff6b00', boxShadow: '0 0 15px #ff6b00', animation: 'scan 4s linear infinite' },
  inspectionText: { textAlign: 'center', fontSize: '10px', fontWeight: '900', color: '#ff6b00', letterSpacing: '2px' },

  rightContent: { display: 'flex', flexDirection: 'column' },
  headerArea: { marginBottom: '32px' },
  verifiedBadge: { display: 'inline-flex', background: '#ecfdf5', color: '#059669', padding: '6px 14px', borderRadius: '100px', fontSize: '11px', fontWeight: '800' },
  title: { fontSize: '46px', fontWeight: '950', color: '#0f172a', margin: '16px 0', letterSpacing: '-2px', lineHeight: '1.05' },
  brandSubtitle: { fontSize: '16px', color: '#64748b', fontWeight: '500' },
  priceRow: { display: 'flex', alignItems: 'center', gap: '15px', marginTop: '20px' },
  price: { fontSize: '38px', fontWeight: '900', color: '#0f172a' },
  mrp: { color: '#94a3b8', textDecoration: 'line-through', fontSize: '18px' },
  discountLabel: { color: '#ff6b00', fontSize: '12px', fontWeight: '950', borderLeft: '2px solid #e2e8f0', paddingLeft: '15px', letterSpacing: '1px' },

  tabsContainer: { background: 'white', border: '1px solid #e2e8f0', borderRadius: '32px', overflow: 'hidden', marginTop: '10px' },
  tabHeader: { display: 'flex', gap: '30px', padding: '0 24px', borderBottom: '1px solid #f1f5f9' },
  tabLink: { background: 'none', border: 'none', padding: '24px 0', fontSize: '12px', fontWeight: '900', cursor: 'pointer' },
  tabBody: { padding: '32px' },

  tableEngine: { display: 'flex', flexDirection: 'column', gap: '30px' },
  intelTable: { border: '1px solid #e2e8f0', borderRadius: '16px', overflow: 'hidden' },
  tableHead: { background: '#0f172a', color: '#ffffff', padding: '12px 20px', fontSize: '10px', fontWeight: '900', letterSpacing: '1px' },
  tableRow: { display: 'flex', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #f1f5f9' },
  tableKey: { fontSize: '13px', color: '#64748b', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' },
  tableVal: { fontSize: '13px', fontWeight: '700', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '8px' },
  accuracyNote: { fontSize: '11px', color: '#64748b', fontStyle: 'italic', display: 'flex', alignItems: 'center' },
  descText: { lineHeight: '1.8', color: '#475569', fontSize: '15px' },

  // LOWERED FIXED DOCK
  floatingBar: { position: 'fixed', bottom: '20px', left: 0, right: 0, display: 'flex', justifyContent: 'center', zIndex: 4000 },
  barInner: { width: '90%', maxWidth: '850px', backgroundColor: '#0f172a', padding: '12px 24px', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' },
  priceSection: { display: 'flex', flexDirection: 'column' },
  barLabel: { fontSize: '9px', fontWeight: '900', color: '#94a3b8' },
  barValue: { fontSize: '24px', fontWeight: '900', color: '#ffffff' },
  barDivider: { width: '1px', height: '40px', background: '#334155', margin: '0 10px' },
  aiButton: { background: 'linear-gradient(135deg, #ff6b00, #ea580c)', color: 'white', border: 'none', padding: '16px 36px', borderRadius: '16px', fontWeight: '800', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', boxShadow: '0 10px 20px rgba(255, 107, 0, 0.2)' }
};

export default Home;