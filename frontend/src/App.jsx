import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './chinmay/Home'; 
import Chat from './chinmay/chat'; 

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. If someone just goes to the main URL, show the product page with a default ID */}
        <Route path="/" element={<Home />} />

        {/* 2. This is the main link for the QR Code (The 3D Product Page) */}
        <Route path="/product/:id" element={<Home />} />

        {/* 3. This is the AI Chat page */}
        <Route path="/chat/:id" element={<Chat />} />

        {/* 4. Redirect any broken links back to home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;