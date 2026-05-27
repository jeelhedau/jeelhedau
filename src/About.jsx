import React from "react";
import { motion } from "framer-motion";

const AboutSection = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.7,
        ease: "easeOut",
      },
    }),
  };

  const aboutCards = [
    {
      title: "Passion",
      icon: "🔥",
      color: "#3b82f6",
      text: "Building creative digital solutions with clean code & modern UI.",
    },
    {
      title: "Education",
      icon: "🎓",
      color: "#10b981",
      text: "BCA & M.Sc IT student focused on advanced development & innovation.",
    },
    {
      title: "Experience",
      icon: "💼",
      color: "#8b5cf6",
      text: "Internship & real-world project development with practical execution.",
    },
    {
      title: "Vision",
      icon: "🚀",
      color: "#f59e0b",
      text: "Creating impactful software products that solve real problems.",
    },
  ];

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
          font-family: 'Poppins', sans-serif;
        }

        body {
          background: #020617;
        }

        .about-section {
          min-height: 100vh;
          padding: 100px 20px;
          background: linear-gradient(135deg, #020617, #0f172a);
          color: white;
          overflow: hidden;
        }

        .container {
          max-width: 1400px;
          margin: auto;
        }

        .heading {
          text-align: center;
          margin-bottom: 30px;
        }

        .heading h2 {
          font-size: clamp(2.8rem, 5vw, 4.8rem);
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: 1px;
        }

        .heading span {
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .underline {
          width: 110px;
          height: 4px;
          margin: auto;
          border-radius: 20px;
          background: linear-gradient(90deg, #3b82f6, #8b5cf6);
        }

        .intro {
          text-align: center;
          max-width: 850px;
          margin: 0 auto 70px;
          color: #cbd5e1;
          font-size: 1.1rem;
          line-height: 1.9;
        }

        /* FLEX CARDS IN SINGLE LINE */
        .cards-wrapper {
          display: flex;
          justify-content: center;
          flex-wrap: nowrap;
          gap: 22px;
          margin-top: 30px;
          overflow-x: auto;
          padding-bottom: 20px;
          scrollbar-width: none;
        }

        .cards-wrapper::-webkit-scrollbar {
          display: none;
        }

        .card {
          min-width: 280px;
          max-width: 300px;
          flex: 1;
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid rgba(255,255,255,0.08);
          backdrop-filter: blur(16px);
          border-radius: 24px;
          padding: 28px;
          position: relative;
          overflow: hidden;
          transition: all 0.4s ease;
        }

        .card::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,0.08),
            transparent
          );
          transition: 0.6s;
        }

        .card:hover::before {
          left: 100%;
        }

        .card:hover {
          transform: translateY(-12px);
          box-shadow: 0 18px 35px rgba(59,130,246,0.15);
          border-color: rgba(59,130,246,0.35);
        }

        .icon-box {
          width: 62px;
          height: 62px;
          border-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.8rem;
          margin-bottom: 18px;
          transition: all 0.4s ease;
        }

        .card:hover .icon-box {
          transform: scale(1.12) rotate(6deg);
        }

        .card h3 {
          font-size: 1.35rem;
          margin-bottom: 12px;
          font-weight: 700;
        }

        .card p {
          color: #cbd5e1;
          line-height: 1.7;
          font-size: 0.96rem;
        }

        /* Personal Highlight Box */
        .highlight-box {
          margin-top: 80px;
          padding: 45px;
          text-align: center;
          border-radius: 30px;
          background: linear-gradient(
            135deg,
            rgba(59,130,246,0.12),
            rgba(139,92,246,0.12)
          );
          border: 1px solid rgba(255,255,255,0.08);
        }

        .highlight-box h3 {
          font-size: 2rem;
          margin-bottom: 15px;
        }

        .highlight-box p {
          max-width: 800px;
          margin: auto;
          color: #cbd5e1;
          line-height: 1.9;
          font-size: 1.05rem;
        }

        @media (max-width: 1100px) {
          .cards-wrapper {
            justify-content: flex-start;
            padding-left: 10px;
          }
        }

        @media (max-width: 768px) {
          .about-section {
            padding: 80px 15px;
          }

          .intro {
            font-size: 1rem;
          }

          .card {
            min-width: 260px;
          }

          .highlight-box {
            padding: 28px;
          }

          .highlight-box h3 {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <section className="about-section">
        <div className="container">

          {/* Heading */}
          <motion.div
            className="heading"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h2>
              About <span>Me</span>
            </h2>
            <div className="underline"></div>
          </motion.div>

          {/* Intro */}
          <motion.p
            className="intro"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={1}
            viewport={{ once: true }}
          >
            I am a passionate developer who combines creativity with technology
            to craft meaningful digital experiences. My goal is to build
            impactful, modern, and user-focused solutions.
          </motion.p>

          {/* FLEX CARDS */}
          <div className="cards-wrapper">
            {aboutCards.map((card, index) => (
              <motion.div
                key={index}
                className="card"
                custom={index}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                whileHover={{ scale: 1.03 }}
              >
                <div
                  className="icon-box"
                  style={{
                    background: `${card.color}20`,
                    color: card.color,
                  }}
                >
                  {card.icon}
                </div>

                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Highlight */}
          <motion.div
            className="highlight-box"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            custom={4}
            viewport={{ once: true }}
          >
            <h3>Turning Vision Into Reality</h3>
            <p>
              Beyond coding, I focus on innovation, strategy, and execution.
              Every project I build reflects my commitment to excellence,
              problem-solving, and creating solutions that truly make a
              difference.
            </p>
          </motion.div>

        </div>
      </section>
    </>
  );
};

export default AboutSection;