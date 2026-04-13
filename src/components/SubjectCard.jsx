import React from 'react';
import { motion } from 'framer-motion';
import { FiTrash2, FiLayers } from 'react-icons/fi';

export const SubjectCard = ({ subject, topicCount = 0, onDelete }) => {
  return (
    <motion.div
      className="glass-panel"
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.2 }}
      style={{
        padding: '1.5rem',
        position: 'relative',
        overflow: 'hidden',
        borderTop: `4px solid ${subject.color}`
      }}
    >
      {/* Decorative glow blob */}
      <div style={{
        position: 'absolute', top: '-30%', right: '-10%',
        width: '120px', height: '120px',
        borderRadius: '50%', background: subject.color,
        opacity: 0.07, filter: 'blur(24px)', pointerEvents: 'none'
      }} />

      <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{subject.name}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.25rem', lineHeight: '1.5' }}>
        {subject.description || 'No description provided.'}
      </p>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          <FiLayers size={14} style={{ color: subject.color }} />
          <span>{topicCount} topic{topicCount !== 1 ? 's' : ''}</span>
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); onDelete(subject.id); }}
          style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem', padding: '0.25rem 0.5rem', borderRadius: '4px', transition: 'background 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <FiTrash2 size={14} /> Delete
        </button>
      </div>
    </motion.div>
  );
};
