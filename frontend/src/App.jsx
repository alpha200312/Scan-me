import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './chinmay/Home'; 
import Chat from './chinmay/chat'; 

function App() {
  return (
    <Router>
      <Routes>
        {/* This matches http://localhost:5174/ */}
        <Route path="/" element={<Home />} />

        {/* This matches http://localhost:5174/chat/any-id-here */}
        {/* Make sure the path starts with /chat/ */}
        <Route path="/chat/:id" element={<Chat />} />
        
        {/* Optional: if you still want the product page link to work */}
        <Route path="/product/:id" element={<Chat />} /> 
      </Routes>
    </Router>
  );
}

export default App;