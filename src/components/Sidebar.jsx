import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiHome, FiBook, FiCheckSquare,
  FiCalendar, FiCpu, FiZap
} from 'react-icons/fi';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: <FiHome size={18} /> },
  { path: '/subjects', label: 'Subjects', icon: <FiBook size={18} /> },
  { path: '/tasks', label: 'Tasks', icon: <FiCheckSquare size={18} /> },
  { path: '/revision', label: 'Revision Planner', icon: <FiCalendar size={18} /> },
  { path: '/ai-tools', label: 'AI Assistant', icon: <FiCpu size={18} /> },
];

export const Sidebar = () => {
  return (
    <aside style={styles.sidebar} className="glass-panel">
      {/* Logo */}
      <div style={styles.logoContainer}>
        <div style={styles.logoIcon}>
          <FiZap size={20} color="white" />
        </div>
        <div>
          <h2 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0 }}>
            <span className="gradient-text">Study AI</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem', margin: 0 }}>Smart Companion</p>
        </div>
      </div>

      {/* Nav */}
      <nav style={styles.nav}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', paddingLeft: '0.75rem' }}>Navigation</p>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            style={({ isActive }) => ({
              ...styles.navLink,
              ...(isActive ? styles.activeLink : {})
            })}
          >
            <span style={{ display: 'flex', alignItems: 'center' }}>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer tip */}
      <div style={{ marginTop: 'auto', padding: '1rem', borderRadius: '12px', background: 'linear-gradient(135deg, rgba(139,92,246,0.15), rgba(59,130,246,0.08))', border: '1px solid rgba(139,92,246,0.2)' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
          💡 <strong style={{ color: 'var(--text-main)' }}>Pro Tip:</strong> Use the AI Assistant to generate flashcards for any topic instantly.
        </p>
      </div>
    </aside>
  );
};

const styles = {
  sidebar: {
    width: '250px',
    minWidth: '250px',
    height: 'calc(100vh - 32px)',
    position: 'sticky',
    top: '16px',
    display: 'flex',
    flexDirection: 'column',
    padding: '1.25rem',
    margin: '16px 0 16px 16px',
    overflowY: 'auto',
    gap: '1.5rem'
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.5rem 0'
  },
  logoIcon: {
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    background: 'var(--brand-gradient)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'var(--shadow-glow)'
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem'
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.875rem',
    padding: '0.75rem 0.875rem',
    borderRadius: '10px',
    color: 'var(--text-muted)',
    transition: 'all 0.2s ease',
    fontWeight: '500',
    fontSize: '0.9rem'
  },
  activeLink: {
    backgroundColor: 'rgba(139, 92, 246, 0.12)',
    color: '#c4b5fd',
    fontWeight: '600'
  }
};
