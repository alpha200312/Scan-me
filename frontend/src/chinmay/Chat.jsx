import React, { useState, useEffect, useRef } from "react";
import { Send, BadgeCheck, ArrowLeft, ShieldCheck, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Chat = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { sender: "Bot", text: "Hello! I am the ScanMe AI for the **Maggi**. I have access to verified manufacturer data. How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isLandscape, setIsLandscape] = useState(window.innerWidth > 900);
  const messagesEndRef = useRef(null);

  // Detect screen size changes for Landscape view
  useEffect(() => {
    const handleResize = () => setIsLandscape(window.innerWidth > 900);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = () => {
    if (input.trim() === "") return;

    setMessages([...messages, { sender: "You", text: input }]);
    setInput("");
    setIsTyping(true);

    // Simulate Bot Response
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { 
        sender: "Bot", 
        text: "According to the verified specifications, this product is BPA-free and uses medical-grade stainless steel. (Source: Manufacturer Manual v1.2)" 
      }]);
    }, 1500);
  };

  return (
    <div style={isLandscape ? styles.landscapePage : styles.mobilePage}>
      <div style={isLandscape ? styles.desktopContainer : styles.container}>
        
        {/* --- HEADER --- */}
        <header style={styles.header}>
          <button style={styles.backBtn} onClick={() => navigate('/')}>
            <ArrowLeft size={20} />
          </button>
          <div style={styles.headerMain}>
            <div style={styles.productIcon}>💧</div>
            <div>
              <h3 style={styles.productName}>
                ScanMe <BadgeCheck size={16} color="#2563eb" style={{marginLeft: 4}} />
              </h3>
              <p style={styles.verifiedText}>Official Manufacturer Channel</p>
            </div>
          </div>
        </header>

        {/* --- CHAT FEED --- */}
        <div style={styles.chatFeed}>
          {messages.map((msg, index) => (
            <div key={index} style={msg.sender === "You" ? styles.userRow : styles.botRow}>
              <div style={msg.sender === "You" ? styles.userBubble : styles.botBubble}>
                <p style={{ margin: 0, fontSize: "15px" }}>{msg.text}</p>
                {msg.sender === "Bot" && (
                   <div style={styles.sourceLabel}>
                     <ShieldCheck size={12} style={{marginRight: 4}} /> Verified Intelligence
                   </div>
                )}
              </div>
            </div>
          ))}
          {isTyping && (
            <div style={styles.botRow}>
              <div style={styles.botBubble}>AI is thinking...</div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* --- INPUT AREA --- */}
        <div style={styles.inputArea}>
          <div style={styles.inputWrapper}>
            <input 
              style={styles.textInput}
              value={input} 
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Ask about materials, safety..." 
            />
            <button style={styles.sendBtn} onClick={sendMessage}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- UPDATED PROFESSIONAL STYLES ---
const styles = {
  landscapePage: {
    backgroundColor: "#0f172a", // Modern dark background for landscape
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px"
  },
  mobilePage: {
    backgroundColor: "#ffffff",
    height: "100vh"
  },
  desktopContainer: {
    width: "100%",
    maxWidth: "1000px", // Wide landscape view
    height: "85vh",
    backgroundColor: "#f8fafc",
    display: "flex",
    flexDirection: "column",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
  },
  container: {
    width: "100%",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#ffffff"
  },
  header: {
    display: "flex",
    alignItems: "center",
    padding: "16px 24px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
    boxShadow: "0 2px 4px rgba(0,0,0,0.02)"
  },
  backBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    marginRight: "16px",
    color: "#64748b"
  },
  headerMain: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  productIcon: {
    width: "40px",
    height: "40px",
    backgroundColor: "#eff6ff",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px"
  },
  productName: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#1e293b",
    margin: 0,
    display: "flex",
    alignItems: "center"
  },
  verifiedText: {
    fontSize: "12px",
    color: "#059669",
    fontWeight: "600",
    margin: 0
  },
  chatFeed: {
    flex: 1,
    overflowY: "auto",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    backgroundColor: "#f1f5f9"
  },
  userRow: { display: "flex", justifyContent: "flex-end" },
  botRow: { display: "flex", justifyContent: "flex-start" },
  userBubble: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    padding: "12px 18px",
    borderRadius: "20px 20px 4px 20px",
    maxWidth: "70%",
    boxShadow: "0 4px 6px -1px rgba(37, 99, 235, 0.2)"
  },
  botBubble: {
    backgroundColor: "#ffffff",
    color: "#1e293b",
    padding: "12px 18px",
    borderRadius: "20px 20px 20px 4px",
    maxWidth: "70%",
    border: "1px solid #e2e8f0",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
  },
  sourceLabel: {
    display: "flex",
    alignItems: "center",
    marginTop: "8px",
    fontSize: "11px",
    fontWeight: "600",
    color: "#64748b",
    backgroundColor: "#f8fafc",
    padding: "4px 8px",
    borderRadius: "6px"
  },
  inputArea: {
    padding: "20px 24px",
    backgroundColor: "#ffffff",
    borderTop: "1px solid #e2e8f0"
  },
  inputWrapper: {
    maxWidth: "800px",
    margin: "0 auto",
    display: "flex",
    gap: "12px"
  },
  textInput: {
    flex: 1,
    padding: "12px 20px",
    borderRadius: "30px",
    border: "1px solid #cbd5e1",
    fontSize: "15px",
    outline: "none",
    backgroundColor: "#f8fafc"
  },
  sendBtn: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "50%",
    width: "45px",
    height: "45px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 4px 6px rgba(37, 99, 235, 0.3)"
  }
};

export default Chat;