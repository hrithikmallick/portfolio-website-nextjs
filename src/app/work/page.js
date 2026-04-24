'use client';

import { motion } from 'framer-motion';
import './Work.css';

export default function Work() {
  const projects = [
    {
      title: 'Simple RAG Application',
      category: 'AI / Python',
      description: 'A Retrieval-Augmented Generation system using Python and LangChain. Integrates vector databases to provide context-aware LLM responses based on private documents.',
      tech: ['Python', 'LangChain', 'Vector DB', 'OpenAI API'],
      links: { github: 'https://github.com/hrithikmallick/', live: '#' }
    },
    {
      title: 'Big Data Processing Pipeline',
      category: 'Data Engineering',
      description: 'Distributed data processing pipeline handling terabytes of information. Built with Apache Spark to aggregate and transform raw data into actionable insights.',
      tech: ['Apache Spark', 'Python', 'Hadoop', 'AWS S3'],
      links: { github: 'https://github.com/hrithikmallick/', live: '#' }
    },
    {
      title: 'Enterprise ERP Core API',
      category: 'Backend / Java',
      description: 'Scalable Spring Boot microservices for an ERP system. Features complex role-based access control, transaction management, and highly optimized database queries.',
      tech: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
      links: { github: 'https://github.com/hrithikmallick/', live: '#' }
    },
    {
      title: 'Real-time Analytics Dashboard',
      category: 'Full Stack',
      description: 'Backend system streaming live metrics to a frontend dashboard. Utilizes WebSockets and efficient caching mechanisms to ensure low latency.',
      tech: ['Python', 'FastAPI', 'Redis', 'React'],
      links: { github: 'https://github.com/hrithikmallick/', live: '#' }
    }
  ];

  return (
    <main className="page-wrapper work-page">
      <div className="container-custom">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <h2 className="section-title">My <span className="text-gradient">Projects</span></h2>
          <div className="section-line"></div>
          <p className="section-subtitle">Showcasing my expertise in Backend Development, Big Data, and AI</p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
              className="project-card glass-panel"
            >
              <div className="project-header">
                <span className="project-icon">#</span>
              </div>
              
              <div className="project-content">
                <span className="project-category text-gradient">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>
              
              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
