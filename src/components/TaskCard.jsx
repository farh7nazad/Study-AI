import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { formatDate, isOverdue } from '../utils/helpers';

export const TaskCard = ({ task, onStatusChange, onDelete }) => {
  const isTaskOverdue = isOverdue(task.deadline) && task.status !== 'Completed';

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'badge-danger';
      case 'Medium': return 'badge-warning';
      case 'Low': return 'badge-info';
      default: return 'badge-success';
    }
  };

  return (
    <motion.div 
      className="glass-panel"
      whileHover={{ y: -4 }}
      style={{
        padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem',
        borderLeft: isTaskOverdue ? '4px solid var(--danger)' : '4px solid transparent'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h4 style={{ margin: '0 0 0.5rem 0' }}>{task.title}</h4>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className={`badge ${getPriorityColor(task.priority)}`}>{task.priority}</span>
            <span className="badge badge-info">{task.subject}</span>
          </div>
        </div>

        <select 
          className="input-field" 
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          style={{ width: 'auto', padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="Revision">Revision</option>
        </select>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: isTaskOverdue ? 'var(--danger)' : 'inherit' }}>
          <FiClock /> {formatDate(task.deadline)}
          {isTaskOverdue && ' (Overdue)'}
        </span>
        
        <button 
          onClick={() => onDelete(task.id)}
          style={{ color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
        >
          <FiAlertCircle /> Remove
        </button>
      </div>
    </motion.div>
  );
};
