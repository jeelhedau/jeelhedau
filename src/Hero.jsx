import React from "react";
import { motion } from "framer-motion";

/* ===== Your Image Import from Assets Folder ===== */
import MyPhoto from "./assets/blank.png"; // <-- Yahan apni image ka exact naam likho

const HeroSection = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700;800;900&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Inter', sans-serif;
        }

        body {
          background: #020617;
          overflow-x: hidden;
        }

        .hero-section {
          position: relative;
          width: 100%;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #020617;
          overflow: hidden;
          padding: 40px 20px;
        }

        .blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(120px);
          animation: blobMove 12s infinite ease-in-out;
        }

        .blob1 {
          width: 500px;
          height: 500px;
          background: rgba(37, 99, 235, 0.2);
          top: -10%;
          left: -10%;
        }

        .blob2 {
          width: 600px;
          height: 600px;
          background: rgba(16, 185, 129, 0.15);
          bottom: -10%;
          right: -10%;
          animation-delay: 2s;
        }

        @keyframes blobMove {
          0%, 100% { transform: translate(0,0) scale(1); }
          33% { transform: translate(30px,-50px) scale(1.1); }
          66% { transform: translate(-20px,20px) scale(0.9); }
        }

        .grid-overlay {
          position: absolute;
          inset: 0;
          opacity: 0.15;
          background-image: 
            linear-gradient(#1e293b 1px, transparent 1px),
            linear-gradient(90deg, #1e293b 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .container {
          max-width: 1300px;
          width: 100%;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 50px;
          position: relative;
          z-index: 2;
        }

        .left-content {
          flex: 1;
          min-width: 300px;
        }

        .availability-badge {
          display: inline-block;
          margin-bottom: 25px;
          padding: 10px 20px;
          border-radius: 999px;
          background: rgba(59, 130, 246, 0.1);
          border: 1px solid rgba(59, 130, 246, 0.2);
          backdrop-filter: blur(10px);
          color: #60a5fa;
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .subtitle {
          color: #94a3b8;
          font-size: 24px;
          margin-bottom: 10px;
        }

        .title {
          font-size: clamp(3rem, 8vw, 7rem);
          font-weight: 900;
          color: white;
          line-height: 1.1;
          margin-bottom: 20px;
        }

        .highlight {
          background: linear-gradient(to right, #60a5fa, #34d399);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .description {
          color: #94a3b8;
          font-size: 20px;
          line-height: 1.8;
          max-width: 600px;
          margin-bottom: 40px;
        }

        .description span {
          color: white;
          font-weight: 700;
        }

        .green {
          color: #34d399 !important;
          font-style: italic;
        }

        .buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 20px;
        }

        .btn {
          padding: 16px 32px;
          border: none;
          border-radius: 18px;
          font-size: 16px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-primary {
          background: white;
          color: #020617;
          box-shadow: 0 0 25px rgba(59,130,246,0.3);
        }

        .btn-primary:hover {
          transform: scale(1.05);
          box-shadow: 0 0 35px rgba(59,130,246,0.6);
        }

        .btn-secondary {
          background: rgba(15, 23, 42, 0.6);
          color: white;
          border: 1px solid rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
        }

        .btn-secondary:hover {
          background: rgba(30, 41, 59, 0.8);
          transform: scale(1.05);
        }

        .right-content {
          flex: 1;
          display: flex;
          justify-content: center;
          min-width: 300px;
        }

        .profile-wrapper {
          position: relative;
          width: 320px;
          height: 320px;
        }

        .rotating-border {
          position: absolute;
          inset: -10px;
          background: linear-gradient(to top right, #3b82f6, #10b981);
          border-radius: 50%;
          animation: spinSlow 8s linear infinite;
          opacity: 0.4;
          filter: blur(15px);
        }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .profile-image {
          position: relative;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid #0f172a;
          box-shadow: 
            0 0 30px rgba(59,130,246,0.3),
            0 0 80px rgba(16,185,129,0.2);
        }

        .profile-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .profile-image:hover img {
          transform: scale(1.1);
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(30,64,175,0.3), transparent);
        }

        @media (max-width: 900px) {
          .container {
            flex-direction: column-reverse;
            text-align: center;
          }

          .buttons {
            justify-content: center;
          }

          .profile-wrapper {
            width: 250px;
            height: 250px;
          }
        }
      `}</style>

      <section className="hero-section">
        <div className="blob blob1"></div>
        <div className="blob blob2"></div>
        <div className="grid-overlay"></div>

        <div className="container">
          {/* Left Side */}
          <div className="left-content">
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="availability-badge">
                🚀 Available for New Projects
              </div>

              <h2 className="subtitle">Hello, I am</h2>

              <h1 className="title">
                Jeel <span className="highlight">Hedau</span>
              </h1>

              <p className="description">
                Expert in <span>React, Node.js & UI/UX</span>. Building
                high-performance web applications with a focus on{" "}
                <span className="green">interactive user experiences.</span>
              </p>

              <div className="buttons">
                <button className="btn btn-primary">Explore Projects</button>
                <button className="btn btn-secondary">Download CV</button>
              </div>
            </motion.div>
          </div>

          {/* Right Side */}
          <div className="right-content">
            <motion.div
              className="profile-wrapper"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
            >
              <div className="rotating-border"></div>

              <div className="profile-image">
                {/* ===== Local Asset Image ===== */}
                <img src={MyPhoto} alt="Jeel Hedau" />
                <div className="overlay"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;