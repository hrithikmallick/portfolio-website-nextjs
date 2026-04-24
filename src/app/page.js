'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import Typewriter from '@/components/Typewriter';
import './Home.css';

export default function Home() {
  return (
    <main className="page-wrapper home-page">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <div className="container-custom home-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="greeting"
          >
            <span className="badge">Hello World! 👋</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hero-title"
          >
            I'm <span className="text-gradient">Hrithik Mallick</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hero-subtitle"
          >
            <Typewriter
              text="Backend Developer specializing in Python, Java, and Big Data."
              delay={50}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="hero-description"
          >
            I build robust, scalable architectures and AI-driven RAG applications.
            Passionate about transforming complex data into seamless experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="hero-actions"
          >
            <Link href="/work" className="btn btn-primary">
              View My Work -{'>'}
            </Link>
            <Link href="/about" className="btn btn-secondary">
              About Me
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="social-links"
          >
            <a href="https://github.com/hrithikmallick/" target="_blank" rel="noopener noreferrer" className="social-icon">GitHub</a>
            <a href="https://www.linkedin.com/in/hrithikmallick/" target="_blank" rel="noopener noreferrer" className="social-icon">LinkedIn</a>
            <a href="mailto:hrithikmallick.work@gmail.com" className="social-icon">Email</a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="hero-image-wrapper"
        >
          <div className="image-border">
            <Image
              src="/hrithik_dp.jpeg"
              alt="Hrithik Mallick"
              width={450}
              height={560}
              className="hero-image"
              priority
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="floating-tag tag-1 glass-panel"
          >
            Python & Java
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="floating-tag tag-2 glass-panel"
          >
            Big Data
          </motion.div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="floating-tag tag-3 glass-panel"
          >
            Apache Spark
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
