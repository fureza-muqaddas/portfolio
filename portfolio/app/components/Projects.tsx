'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

interface Project {
  num: string; title: string; description: string; tags: string[]; live?: string; github?: string; featured?: boolean;
}

const PROJECTS: Project[] = [
  { num: '01', title: 'InsightIQ', description: 'Full-stack AI data analysis app powered by LLaMA via Groq. Upload any dataset, ask questions in plain English, get instant visualizations and summaries.', tags: ['LLaMA', 'Groq', 'Python', 'React', 'Render'], live: 'https://insightiq-1-69fa.onrender.com', github: 'https://github.com/fureza-muqaddas', featured: true },
  { num: '02', title: 'FinSentinel', description: 'Financial media sentiment analysis — Claude Haiku browser dashboard and Flask/FinBERT server. Scores news sentiment from -1.0 to +1.0 with trend visualization.', tags: ['Claude Haiku', 'FinBERT', 'VADER', 'NewsAPI', 'Chart.js'], github: 'https://github.com/fureza-muqaddas', featured: true },
  { num: '03', title: 'Student Performance Predictor', description: 'End-to-end ML pipeline predicting student outcomes. Feature engineering, model selection, and deployed inference API.', tags: ['scikit-learn', 'Python', 'Pandas', 'Flask'], github: 'https://github.com/fureza-muqaddas' },
  { num: '04', title: 'Book Recommender System', description: 'Collaborative filtering and content-based hybrid recommender. Deployed with clean UI for real-time suggestions.', tags: ['Python', 'NLP', 'Cosine Similarity', 'Streamlit'], github: 'https://github.com/fureza-muqaddas' },
  { 
  num: '05', 
  title: 'AB Wildfire Predictor', 
  description: 'Wildfire ignition risk prediction model using Alberta historical fire data and CWFIS FWI weather indices (2006–2021). XGBoost classifier with geospatial feature engineering.', 
  tags: ['XGBoost', 'Alberta Open Data', 'CWFIS', 'Python', 'Geospatial'],
  github: 'https://github.com/fureza-muqaddas/ALBERTA-Wildfire-Occurrence-Prediction-Model.git',
  featured: true
},
  { num: '06', title: 'Edmonton Air Quality Analysis', description: 'Coming soon — smoke and particulate analysis tied to wildfire events. Time-series modeling with station-level granularity.', tags: ['Time Series', 'ARIMA', 'Open Data YEG', 'Plotly'] },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay: index * 0.07 }}
      style={{ background: 'rgba(15,17,21,0.6)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '2rem', position: 'relative', overflow: 'hidden' }}
      whileHover={{ borderColor: 'rgba(200,245,66,0.25)', boxShadow: '0 0 40px rgba(200,245,66,0.06)' }}>
      {project.featured && <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg,transparent,rgba(200,245,66,0.5),transparent)' }} />}
      <span style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '0.15em', opacity: 0.7 }}>{project.num}</span>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginTop: '0.75rem', marginBottom: '0.875rem' }}>
        <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.2 }}>{project.title}</h3>
        <div style={{ display: 'flex', gap: '10px', marginLeft: '12px', flexShrink: 0 }}>
          {project.github && <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')} onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}><ExternalLink size={16} /></a>}
          {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }} onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')} onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}><ArrowUpRight size={16} /></a>}
        </div>
      </div>
      <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.8rem', color: 'rgba(240,240,238,0.45)', lineHeight: 1.75, marginBottom: '1.25rem' }}>{project.description}</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {project.tags.map(tag => <span key={tag} style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.65rem', color: 'rgba(200,245,66,0.6)', background: 'rgba(200,245,66,0.06)', border: '1px solid rgba(200,245,66,0.12)', borderRadius: '4px', padding: '3px 8px' }}>{tag}</span>)}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });
  return (
    <section style={{ background: 'var(--bg)', padding: '8rem 0 6rem', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: '8vw', right: '8vw', height: '1px', background: 'linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)' }} />
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 6vw' }}>
        <motion.div ref={headerRef} initial={{ opacity: 0, y: 24 }} animate={headerInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} style={{ marginBottom: '4rem' }}>
          <p style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.7rem', letterSpacing: '0.18em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>Selected Work</p>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 'clamp(2rem,4vw,3.5rem)', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.05 }}>Projects</h2>
        </motion.div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '1.25rem' }}>
          {PROJECTS.map((project, i) => <ProjectCard key={project.num} project={project} index={i} />)}
        </div>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }} style={{ fontFamily: "'DM Mono',monospace", fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '4rem', letterSpacing: '0.05em' }}>
          github.com/fureza-muqaddas · Edmonton, AB · Open to junior data science roles
        </motion.p>
      </div>
    </section>
  );
}
