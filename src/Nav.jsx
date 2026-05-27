import React, { useState } from 'react';
// React Router se Link import kiya
import { Link } from 'react-router-dom';
// Logo Path (Sahi check kar lena)
import myLogo from './assets/hj.png'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <style>
        {`
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          .navbar {
            width: 100%;
            height: 70px;
            background-color: #111;
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 0 20px;
            position: fixed;
            top: 0;
            left: 0;
            z-index: 1000;
            font-family: sans-serif;
            border-bottom: 1px solid #222;
          }

          .logo-container {
            display: flex;
            align-items: center;
            height: 100%;
            text-decoration: none;
          }

          .logo-img {
            height: 45px;
            width: auto;
            object-fit: contain;
          }

          .nav-links {
            display: flex;
            gap: 25px;
            list-style: none;
          }

          .nav-links a {
            color: white;
            text-decoration: none;
            font-size: 1rem;
            transition: 0.3s;
          }

          .nav-links a:hover {
            color: #646cff;
          }

          .hamburger {
            display: none;
            flex-direction: column;
            cursor: pointer;
            gap: 5px;
            z-index: 1001;
          }

          .hamburger span {
            width: 25px;
            height: 3px;
            background-color: white;
            border-radius: 2px;
            transition: 0.3s;
          }

          @media (max-width: 768px) {
            .hamburger {
              display: flex;
            }

            .nav-links {
              position: absolute;
              top: 0;
              left: -100%; /* Default hidden */
              width: 100%;
              height: 100vh;
              background-color: #111;
              flex-direction: column;
              align-items: center;
              justify-content: center;
              transition: 0.4s ease-in-out;
            }

            /* Jab active class ho tab menu dikhe */
            .nav-links.active {
              left: 0;
            }

            .nav-links li {
              margin: 20px 0;
            }

            .nav-links a {
              font-size: 1.5rem;
            }
          }

          .spacer { height: 70px; }
        `}
      </style>

      <nav className="navbar">
        <Link to="/" className="logo-container">
          <img src={myLogo} alt="Logo" className="logo-img" />
        </Link>

        {/* Dynamic class toggle use kiya yahan string literals se bachne ke liye */}
        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
          <li><Link to="/about" onClick={() => setIsOpen(false)}>About</Link></li>
                    <li><Link to="/skill" onClick={() => setIsOpen(false)}>Skill</Link></li>

          <li><Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link></li>
        </ul>

        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span style={{ transform: isOpen ? 'rotate(45deg) translate(5px, 6px)' : '' }}></span>
          <span style={{ opacity: isOpen ? '0' : '1' }}></span>
          <span style={{ transform: isOpen ? 'rotate(-45deg) translate(5px, -7px)' : '' }}></span>
        </div>
      </nav>

      <div className="spacer"></div>
    </>
  );
};

export default Navbar;