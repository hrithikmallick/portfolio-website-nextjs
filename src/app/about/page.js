'use client';

import { motion } from 'framer-motion';
import './About.css';

export default function About() {
  const skills = [
    { name: 'Python & Java', level: 90 },
    { name: 'AWS (EC2, Lambda, S3)', level: 85 },
    { name: 'Big Data (Apache Spark)', level: 85 },
    { name: 'Pinecone & Vector DBs', level: 80 },
    { name: 'Next.js API Integration', level: 75 },
    { name: 'RAG Applications', level: 80 }
  ];

  return (
    <main className="page-wrapper about-page">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
          <div className="section-line"></div>
        </motion.div>

        <div className="about-content">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="about-text glass-panel"
          >
            <h3>Backend Engineer & Data Enthusiast</h3>
            <p>
              I am Hrithik Mallick, a passionate backend developer with a strong focus on building scalable server-side applications and processing large datasets. With deep expertise in <strong>Python</strong> and <strong>Java</strong>, I engineer solutions that are not just functional, but highly performant and secure.
            </p>
            <p>
              My journey in tech has led me to specialize in <strong>Big Data</strong> technologies, primarily working with <strong>Apache Spark</strong> to build robust data pipelines. Recently, I've been diving into the world of AI, creating simple but effective <strong>RAG (Retrieval-Augmented Generation)</strong> applications.
            </p>
            <p>
              I believe in writing clean, maintainable code and am always eager to tackle complex architectural challenges.
            </p>

            <div className="stats">
              <div className="stat-item">
                <span className="stat-number text-gradient">2.5</span>
                <span className="stat-text">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number text-gradient">10+</span>
                <span className="stat-text">Enterprise Systems</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="skills-container"
          >
            <h3 className="skills-title">Core Competencies</h3>

            <div className="skills-grid">
              <div className="skill-card glass-panel">
                <span className="skill-icon" style={{ fontSize: '24px' }}>⚙️</span>
                <h4>Backend Dev</h4>
                <p>Python (Django/FastAPI), Java (Spring Boot)</p>
              </div>
              <div className="skill-card glass-panel">
                <span className="skill-icon" style={{ fontSize: '24px' }}>📊</span>
                <h4>Big Data</h4>
                <p>Apache Spark, Hadoop, Distributed Systems</p>
              </div>
              <div className="skill-card glass-panel">
                <span className="skill-icon" style={{ fontSize: '24px' }}>🤖</span>
                <h4>AI / ML</h4>
                <p>RAG Applications, Pinecone, LangChain</p>
              </div>
              <div className="skill-card glass-panel">
                <span className="skill-icon" style={{ fontSize: '24px' }}>☁️</span>
                <h4>Cloud & APIs</h4>
                <p>AWS (EC2, Lambda, S3), Next.js API Integration</p>
              </div>
            </div>

            <div className="progress-bars">
              {skills.map((skill, index) => (
                <div key={index} className="progress-item">
                  <div className="progress-label">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="progress-bg">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                      className="progress-fill"
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
