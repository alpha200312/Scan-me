// Top of Chat.jsx
import React, { useState, useEffect, useRef } from "react"; // Added useState here
import { useNavigate } from "react-router-dom"; 
import { Send, BadgeCheck, MapPin, Sparkles, BookOpen, ShieldAlert, ArrowLeft } from "lucide-react";

const Chat = () => {
  const navigate = useNavigate(); 

  const [messages, setMessages] = useState([
    {
      sender: "Bot",
      text: "Hello! I am ScanMe's verified product assistant. I am connected to the manufacturer database. How can I help?",
      source: "System Welcome"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto-scroll to the bottom of the chat when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Pre-set questions the user can click
  const quickQuestions = [
    { text: "🌱 Is it eco-friendly?", icon: <Sparkles size={14} />, query: "What materials is this bottle made of, and is it recyclable?" },
    { text: "📖 What Nutrition dose it Includes: ", icon: <BookOpen size={14} />, query: "This is a very Nutritionaland and a Healthy Product " },
    { text: "📍 Where can I buy it?", icon: <MapPin size={14} />, query: "Is this product currently in stock at any stores near me?" }
  ];

  // Logic to handle user sending a message
  const handleSend = (textToSend) => {
    const userText = textToSend || input;
    if (userText.trim() === "") return;

    // 1. Add User's Message
    setMessages((prev) => [...prev, { sender: "You", text: userText }]);
    setInput("");
    setIsTyping(true);

    // 2. Simulate AI "RAG" thinking process
    setTimeout(() => {
      let botResponse = "";
      let sourceDoc = "";

      // Simple mock answers based on what user asked
      if (userText.toLowerCase().includes("clean") || userText.toLowerCase().includes("wash")) {
        botResponse = "According to Section 4 of the official manual: Hand-wash only with warm, soapy water. Do not put in the dishwasher or microwave. Avoid bleach or chlorine-based cleaners.";
        sourceDoc = "User Care Manual v2.1 (PDF)";
      } else if (userText.toLowerCase().includes("material") || userText.toLowerCase().includes("eco")) {
        botResponse = "This product is verified 100% BPA-Free. It is constructed from premium-grade 18/8 food-grade stainless steel and utilizes non-toxic, eco-friendly coatings.";
        sourceDoc = "Material Safety Data Sheet (MSDS)";
      } else if (userText.toLowerCase().includes("buy") || userText.toLowerCase().includes("stock") || userText.toLowerCase().includes("near")) {
        botResponse = "Checking real-time stock...\n\n🟢 **Target (Downtown)**: 12 units left (0.8 miles away)\n🟡 **Whole Foods**: Low Stock - 2 units left (1.5 miles away)\n🔴 **Walmart**: Out of Stock.";
        sourceDoc = "Live Seller Inventory API";
      } else {
        botResponse = "I have scanned the verified manufacturer documentation. This product is rated for liquids up to 100°C, is double-wall vacuum insulated, and carries a lifetime warranty against defects.";
        sourceDoc = "Product Spec Sheet (2025)";
      }

      setIsTyping(false);
      setMessages((prev) => [...prev, { sender: "Bot", text: botResponse, source: sourceDoc }]);
    }, 1500); // 1.5-second delay to feel natural
  };

  return (
    <div style={styles.container}>
     {/* Header bar */}
<div style={styles.header}>
  {/* Change the onClick below */}
  <button style={styles.backBtn} onClick={() => navigate(-1)}>
    <ArrowLeft size={20} />
  </button>
        <div style={styles.headerMain}>
          <div style={styles.productIcon}>🔍</div>
          <div>
            <h3 style={styles.productName}>
             ScanMe 2.0 <BadgeCheck size={16} color="#059669" style={{ marginLeft: 4 }} />
            </h3>
            <p style={styles.verifiedText}>Verified Manufacturer Intelligence</p>
          </div>
        </div>
      </div>

      {/* Main Chat Feed */}
      <div style={styles.chatFeed}>
        {messages.map((msg, index) => (
          <div key={index} style={msg.sender === "You" ? styles.userRow : styles.botRow}>
            <div style={msg.sender === "You" ? styles.userBubble : styles.botBubble}>
              <p style={{ margin: 0, whiteSpace: "pre-wrap" }}>{msg.text}</p>
              
              {/* Show Source Tag if it's the Bot responding */}
              {msg.source && msg.sender === "Bot" && (
                <div style={styles.sourceTag}>
                  <ShieldAlert size={11} style={{ marginRight: 4 }} />
                  Source: {msg.source}
                </div>
              )}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div style={styles.botRow}>
            <div style={{ ...styles.botBubble, display: "flex", gap: "4px", padding: "12px 16px" }}>
              <span className="dot" style={styles.typingDot}>●</span>
              <span className="dot" style={{ ...styles.typingDot, animationDelay: "0.2s" }}>●</span>
              <span className="dot" style={{ ...styles.typingDot, animationDelay: "0.4s" }}>●</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Action Chips */}
      <div style={styles.chipsContainer}>
        {quickQuestions.map((q, i) => (
          <button key={i} style={styles.chip} onClick={() => handleSend(q.query)}>
            {q.icon}
            <span style={{ marginLeft: 4 }}>{q.text}</span>
          </button>
        ))}
      </div>

      {/* Input text box area */}
      <div style={styles.inputArea}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Ask a question about this product..."
          style={styles.textInput}
        />
        <button style={styles.sendBtn} onClick={() => handleSend()}>
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

// Inline Styling object (no Tailwind needed, works out-of-the-box)
const styles = {
  container: {
    maxWidth: "450px",
    margin: "0 auto",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f8fafc",
    borderLeft: "1px solid #e2e8f0",
    borderRight: "1px solid #e2e8f0",
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
  },
  header: {
    display: "flex",
    alignItems: "center",
    padding: "16px",
    backgroundColor: "#ffffff",
    borderBottom: "1px solid #e2e8f0",
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)"
  },
  backBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "4px",
    marginRight: "12px",
    color: "#64748b"
  },
  headerMain: {
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  productIcon: {
    fontSize: "24px",
    width: "44px",
    height: "44px",
    backgroundColor: "#ecfdf5",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "inset 0 0 0 1px #d1fae5"
  },
  productName: {
    fontSize: "16px",
    fontWeight: "700",
    color: "#0f172a",
    margin: 0,
    display: "flex",
    alignItems: "center"
  },
  verifiedText: {
    fontSize: "12px",
    color: "#059669",
    fontWeight: "500",
    margin: 0,
    marginTop: "2px"
  },
  chatFeed: {
    flex: 1,
    overflowY: "auto",
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  userRow: {
    display: "flex",
    justifyContent: "flex-end"
  },
  botRow: {
    display: "flex",
    justifyContent: "flex-start"
  },
  userBubble: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    padding: "12px 16px",
    borderRadius: "18px 18px 4px 18px",
    maxWidth: "80%",
    fontSize: "14px",
    lineHeight: "1.5"
  },
  botBubble: {
    backgroundColor: "#ffffff",
    color: "#1e293b",
    padding: "12px 16px",
    borderRadius: "18px 18px 18px 4px",
    maxWidth: "80%",
    fontSize: "14px",
    lineHeight: "1.5",
    border: "1px solid #e2e8f0",
    boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.02)"
  },
  sourceTag: {
    display: "inline-flex",
    alignItems: "center",
    backgroundColor: "#f1f5f9",
    color: "#475569",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "11px",
    marginTop: "8px",
    fontWeight: "500",
    border: "1px solid #e2e8f0"
  },
  chipsContainer: {
    display: "flex",
    gap: "8px",
    padding: "8px 16px",
    overflowX: "auto",
    backgroundColor: "#f8fafc",
    whiteSpace: "nowrap"
  },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    backgroundColor: "#ffffff",
    border: "1px solid #cbd5e1",
    borderRadius: "20px",
    padding: "8px 14px",
    fontSize: "13px",
    color: "#334155",
    cursor: "pointer",
    fontWeight: "500",
    transition: "all 0.2s ease"
  },
  inputArea: {
    padding: "16px",
    backgroundColor: "#ffffff",
    borderTop: "1px solid #e2e8f0",
    display: "flex",
    gap: "12px",
    alignItems: "center"
  },
  textInput: {
    flex: 1,
    padding: "12px 16px",
    borderRadius: "24px",
    border: "1px solid #cbd5e1",
    fontSize: "14px",
    outline: "none",
    transition: "border-color 0.2s ease"
  },
  sendBtn: {
    backgroundColor: "#2563eb",
    color: "#ffffff",
    border: "none",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "background-color 0.2s ease"
  },
  typingDot: {
    fontSize: "10px",
    color: "#94a3b8"
  }
};

export default Chat;