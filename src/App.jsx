import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Components Imports
import Navbar from "./Nav.jsx"; 
import Hero from "./Hero.jsx";       
import About from "./About.jsx";   
import Skill from "./Skill.jsx"; // Make sure file name spelling is exactly 'Contect.jsx'

import Contact from "./Contect.jsx"; // Make sure file name spelling is exactly 'Contect.jsx'

function App() {
  return (
    <Router>
      <Navbar />
      
      <Routes>
        {/* Main Home Page */}
        <Route path="/" element={<Hero />} />
        
        {/* About Page */}
        <Route path="/about" element={<About />} />
                <Route path="/skill" element={<Skill />} />

        
        {/* Contact Page */}
        <Route path="/contact" element={<Contact />} />

        {/* Temporary Services Page */}
        <Route path="/services" element={<div style={{ padding: '100px', color: 'white', textAlign: 'center' }}>Services Page</div>} />
        
        {/* 404 Catch-all Route: Agar koi galat URL dale toh Home Page par redirect ya text dikhaye */}
        <Route path="*" element={<Hero />} />
      </Routes>
    </Router>
  );
}

export default App;