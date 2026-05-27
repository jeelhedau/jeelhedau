import React from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "Problem Solving", icon: "🧠" },
  { name: "Critical Thinking", icon: "🎯" },
  { name: "System Design", icon: "🏗️" },
  { name: "UI/UX Design", icon: "🎨" },
  { name: "Team Collaboration", icon: "🤝" },
  { name: "Leadership", icon: "👑" },
  { name: "Public Speaking", icon: "🎤" },
  { name: "Research & Analysis", icon: "🔬" },
  { name: "Project Management", icon: "📋" },
  { name: "Technical Documentation", icon: "📚" },
  { name: "API Integration", icon: "🔗" },
  { name: "Database Design", icon: "🗄️" },
  { name: "Debugging Expert", icon: "🐞" },
  { name: "Performance Optimization", icon: "⚡" },
  { name: "Responsive Design", icon: "📱" },
  { name: "Version Control", icon: "🌿" },
  { name: "AI Prompt Engineering", icon: "🤖" },
  { name: "Innovation Mindset", icon: "💡" },
];

export default function Skills() {
  return (
    <>
      <section className="skills-section" id="skills">
        <motion.div
          initial={{ opacity: 0, y: -80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="title">Developer Superpowers</h2>

          <p className="subtitle">
            More than coding — these are the capabilities that help me
            build impactful digital experiences.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              className="skill-card"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              viewport={{ once: true }}
              whileHover={{
                scale: 1.05,
                y: -10,
              }}
            >
              <div className="icon">{skill.icon}</div>

              <h3>{skill.name}</h3>

              <p>
                Leveraging this capability to create efficient,
                scalable and user-focused solutions.
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="stats-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <div className="stat-card">
            <h2>25+</h2>
            <span>Projects Built</span>
          </div>

          <div className="stat-card">
            <h2>2000+</h2>
            <span>Coding Hours</span>
          </div>

          <div className="stat-card">
            <h2>20+</h2>
            <span>Technologies</span>
          </div>

          <div className="stat-card">
            <h2>12+</h2>
            <span>Certificates</span>
          </div>
        </motion.div>
      </section>

      <style>{`
        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        .skills-section{
          min-height:100vh;
          padding:100px 8%;
          background:
          linear-gradient(
            135deg,
            #0f172a,
            #1e293b,
            #020617
          );
          color:white;
          overflow:hidden;
          position:relative;
        }

        .skills-section::before{
          content:"";
          position:absolute;
          width:450px;
          height:450px;
          border-radius:50%;
          background:#00f7ff25;
          top:-180px;
          right:-120px;
          filter:blur(120px);
        }

        .skills-section::after{
          content:"";
          position:absolute;
          width:350px;
          height:350px;
          border-radius:50%;
          background:#7c3aed25;
          bottom:-120px;
          left:-120px;
          filter:blur(120px);
        }

        .title{
          text-align:center;
          font-size:3.5rem;
          font-weight:700;
          margin-bottom:15px;
        }

        .subtitle{
          text-align:center;
          max-width:700px;
          margin:auto;
          color:#94a3b8;
          margin-bottom:70px;
          line-height:1.8;
        }

        .skills-grid{
          display:grid;
          grid-template-columns:
          repeat(auto-fit,minmax(260px,1fr));
          gap:25px;
        }

        .skill-card{
          background:rgba(255,255,255,0.08);
          border:1px solid rgba(255,255,255,0.12);
          backdrop-filter:blur(15px);
          border-radius:24px;
          padding:30px;
          text-align:center;
          transition:0.3s ease;
          box-shadow:
          0 8px 25px rgba(0,0,0,0.25);
        }

        .skill-card:hover{
          border-color:#00f7ff;
          box-shadow:
          0 0 30px rgba(0,247,255,0.35);
        }

        .icon{
          font-size:3rem;
          margin-bottom:18px;
        }

        .skill-card h3{
          font-size:1.3rem;
          margin-bottom:12px;
          color:white;
        }

        .skill-card p{
          color:#cbd5e1;
          line-height:1.7;
          font-size:0.95rem;
        }

        .stats-container{
          margin-top:80px;
          display:grid;
          grid-template-columns:
          repeat(auto-fit,minmax(200px,1fr));
          gap:20px;
        }

        .stat-card{
          text-align:center;
          padding:30px;
          border-radius:20px;
          background:rgba(255,255,255,0.08);
          border:1px solid rgba(255,255,255,0.1);
          backdrop-filter:blur(10px);
        }

        .stat-card h2{
          font-size:2.5rem;
          background:linear-gradient(
            90deg,
            #00f7ff,
            #7c3aed,
            #ff00c8
          );
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
          margin-bottom:10px;
        }

        .stat-card span{
          color:#cbd5e1;
        }

        @media(max-width:768px){

          .title{
            font-size:2.5rem;
          }

          .subtitle{
            font-size:0.95rem;
          }

          .skills-grid{
            grid-template-columns:1fr;
          }

          .stats-container{
            grid-template-columns:1fr 1fr;
          }
        }

        @media(max-width:500px){

          .stats-container{
            grid-template-columns:1fr;
          }

          .title{
            font-size:2rem;
          }
        }
      `}</style>
    </>
  );
}