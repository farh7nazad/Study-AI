import React from 'react';
import { format } from 'date-fns';

export const RevisionList = ({ topics }) => {
  if (!topics || topics.length === 0) {
    return (
      <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)' }}>
        No revision assignments scheduled today. Relax!
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {topics.map((topic) => (
        <div 
          key={topic.id} 
          style={{ 
            padding: '1rem', 
            borderRadius: '8px', 
            background: 'var(--bg-primary)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <div>
            <h4 style={{ margin: '0 0 0.25rem 0' }}>{topic.name}</h4>
            <span className="badge badge-warning" style={{ fontSize: '0.7rem' }}>Difficulty: {topic.difficulty}</span>
          </div>
          <button className="btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>
            Revise Now
          </button>
        </div>
      ))}
    </div>
  );
};
