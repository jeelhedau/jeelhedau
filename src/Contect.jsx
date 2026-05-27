import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your message has been sent.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <>
      <style>
        {`
          .contact-page {
            min-height: calc(100vh - 70px);
            background: linear-gradient(135deg, #0f0c20 0%, #15102a 50%, #060409 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 40px 20px;
            font-family: 'Segoe UI', Roboto, sans-serif;
            color: #fff;
            overflow: hidden;
            position: relative;
          }

          /* Ambient Background Glows */
          .contact-page::before, .contact-page::after {
            content: '';
            position: absolute;
            width: 300px;
            height: 300px;
            border-radius: 50%;
            background: rgba(100, 108, 255, 0.15);
            filter: blur(80px);
            z-index: 0;
          }
          .contact-page::before { top: 10%; left: 10%; background: rgba(100, 108, 255, 0.2); }
          .contact-page::after { bottom: 10%; right: 10%; background: rgba(255, 0, 128, 0.15); }

          /* Main Container */
          .contact-container {
            position: relative;
            z-index: 1;
            width: 100%;
            max-width: 1000px;
            background: rgba(255, 255, 255, 0.03);
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 24px;
            display: grid;
            grid-template-columns: 45% 55%;
            overflow: hidden;
            box-shadow: 0 20px 50px rgba(0,0,0,0.4);
          }

          /* Left Side: Info Panel */
          .contact-info-panel {
            background: linear-gradient(180deg, rgba(100, 108, 255, 0.15) 0%, rgba(0,0,0,0) 100%);
            padding: 45px;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            border-right: 1px solid rgba(255, 255, 255, 0.05);
          }

          .info-header h2 {
            font-size: 2.2rem;
            font-weight: 700;
            background: linear-gradient(45deg, #fff, #a5a9ff);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 15px;
          }

          .info-header p {
            color: #b3b3b3;
            font-size: 0.95rem;
            line-height: 1.6;
          }

          .info-details {
            margin: 40px 0;
          }

          .info-item {
            display: flex;
            align-items: center;
            gap: 15px;
            margin-bottom: 25px;
          }

          .info-icon {
            width: 45px;
            height: 45px;
            background: rgba(100, 108, 255, 0.1);
            border: 1px solid rgba(100, 108, 255, 0.2);
            border-radius: 12px;
            display: flex;
            justify-content: center;
            align-items: center;
            color: #646cff;
            font-size: 1.2rem;
          }

          .info-text p {
            font-size: 0.85rem;
            color: #888;
            margin-bottom: 2px;
          }

          .info-text h4 {
            font-size: 0.95rem;
            color: #eee;
            font-weight: 500;
          }

          .social-links {
            display: flex;
            gap: 15px;
          }

          .social-icon {
            color: #aaa;
            text-decoration: none;
            font-size: 0.9rem;
            transition: 0.3s;
            padding: 8px 16px;
            background: rgba(255,255,255,0.02);
            border: 1px solid rgba(255,255,255,0.05);
            border-radius: 8px;
          }

          .social-icon:hover {
            color: #646cff;
            background: rgba(100, 108, 255, 0.1);
            border-color: rgba(100, 108, 255, 0.3);
            transform: translateY(-3px);
          }

          /* Right Side: Form Panel */
          .contact-form-panel {
            padding: 45px;
          }

          .form-group {
            position: relative;
            margin-bottom: 30px;
          }

          .form-input {
            width: 100%;
            padding: 16px;
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 12px;
            outline: none;
            color: #fff;
            font-size: 1rem;
            transition: 0.3s;
            box-sizing: border-box;
          }

          .form-input:focus {
            border-color: #646cff;
            background: rgba(100, 108, 255, 0.02);
            box-shadow: 0 0 15px rgba(100, 108, 255, 0.15);
          }

          /* Floating Label Effect */
          .form-label {
            position: absolute;
            left: 16px;
            top: 50%;
            transform: translateY(-50%);
            color: #777;
            pointer-events: none;
            transition: 0.3s ease-all;
            font-size: 1rem;
          }

          .form-input:focus ~ .form-label,
          .form-input:not(:placeholder-shown) ~ .form-label {
            top: 0;
            font-size: 0.8rem;
            color: #646cff;
            background: #120e24;
            padding: 2px 8px;
            border-radius: 4px;
            transform: translateY(-50%) scale(0.9);
          }

          /* Textarea handling */
          textarea.form-input {
            min-height: 150px;
            resize: vertical;
          }
          
          textarea.form-input ~ .form-label {
            top: 25px;
          }

          /* Submit Button */
          .submit-btn {
            width: 100%;
            padding: 16px;
            background: #646cff;
            color: #fff;
            border: none;
            border-radius: 12px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: 0.3s;
            box-shadow: 0 5px 15px rgba(100, 108, 255, 0.3);
          }

          .submit-btn:hover {
            background: #535bf2;
            box-shadow: 0 8px 25px rgba(100, 108, 255, 0.5);
            transform: translateY(-2px);
          }

          /* Responsive Design */
          @media (max-width: 768px) {
            .contact-container {
              grid-template-columns: 100%;
            }
            .contact-info-panel {
              border-right: none;
              border-bottom: 1px solid rgba(255, 255, 255, 0.05);
              padding: 30px;
            }
            .contact-form-panel {
              padding: 30px;
            }
          }
        `}
      </style>

      <div className="contact-page">
        <div className="contact-container">
          
          {/* Left Panel: Information */}
          <div className="contact-info-panel">
            <div className="info-header">
              <h2>Let's Connect</h2>
              <p>Koi idea hai ya koi project discuss karna hai? Drop a mail-message, I'll reply within 24 hours!</p>
            </div>

            <div className="info-details">
              <div className="info-item">
                <div className="info-icon">✉</div>
                <div className="info-text">
                  <p>Email Me</p>
                  <h4>jeelhedau@gmail.com</h4>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📍</div>
                <div className="info-text">
                  <p>Location</p>
                  <h4>Bhuj</h4>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a href="#" className="social-icon">GitHub</a>
              <a href="#" className="social-icon">LinkedIn</a>
              <a href="#" className="social-icon">Twitter</a>
            </div>
          </div>

          {/* Right Panel: Form */}
          <div className="contact-form-panel">
            <form onSubmit={handleSubmit} autoComplete="off">
              
              <div className="form-group">
                <input 
                  type="text" 
                  name="name"
                  className="form-input" 
                  placeholder=" " 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
                <label className="form-label">Your Name</label>
              </div>

              <div className="form-group">
                <input 
                  type="email" 
                  name="email"
                  className="form-input" 
                  placeholder=" " 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
                <label className="form-label">Email Address</label>
              </div>

              <div className="form-group">
                <textarea 
                  name="message"
                  className="form-input" 
                  placeholder=" " 
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
                <label className="form-label">Tell me about your project</label>
              </div>

              <button type="submit" className="submit-btn">
                Send Message →
              </button>

            </form>
          </div>

        </div>
      </div>
    </>
  );
};

export default Contact;