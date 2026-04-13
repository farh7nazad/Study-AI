import React from 'react';
import { useProgress } from '../hooks/useProgress';
import { ProgressChart } from '../components/ProgressChart';
import { useTasks } from '../hooks/useTasks';
import { useSubjects } from '../hooks/useSubjects';
import { TaskCard } from '../components/TaskCard';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiCheckCircle, FiClock, FiRefreshCw, FiBook, FiTarget } from 'react-icons/fi';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export const Dashboard = () => {
  const { taskStats, subjectProgress } = useProgress();
  const { tasks, updateTask, deleteTask } = useTasks();
  const { subjects, topics } = useSubjects();

  const recentTasks = [...tasks].reverse().slice(0, 4);
  const completionPct = taskStats.completionPercentage;

  const statCards = [
    { label: 'Total Tasks', value: taskStats.total, color: '#3b82f6', icon: <FiTarget size={22} /> },
    { label: 'Completed', value: taskStats.completed, color: '#10b981', icon: <FiCheckCircle size={22} /> },
    { label: 'Pending', value: taskStats.pending, color: '#f59e0b', icon: <FiClock size={22} /> },
    { label: 'Revision', value: taskStats.revision, color: '#ef4444', icon: <FiRefreshCw size={22} /> },
    { label: 'Subjects', value: subjects.length, color: '#8b5cf6', icon: <FiBook size={22} /> },
    { label: 'Topics', value: topics.length, color: '#06b6d4', icon: <FiTrendingUp size={22} /> },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
    >
      {/* Header */}
      <motion.header variants={itemVariants}>
        <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Overview Dashboard</h1>
        <p style={{ color: 'var(--text-muted)' }}>Welcome back! Track your study progress below.</p>
      </motion.header>

      {/* Completion Banner */}
      <motion.div variants={itemVariants} className="glass-panel" style={{
        padding: '1.5rem', background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(59, 130, 246, 0.15))',
        border: '1px solid rgba(139, 92, 246, 0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem'
      }}>
        <div>
          <h2 style={{ marginBottom: '0.25rem' }}>Overall Completion</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{taskStats.completed} of {taskStats.total} tasks completed</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '3rem', fontWeight: '700', background: 'var(--brand-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            {completionPct}%
          </div>
          <div style={{ width: '200px', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '999px', marginTop: '0.5rem', overflow: 'hidden' }}>
            <div style={{ width: `${completionPct}%`, height: '100%', background: 'var(--brand-gradient)', borderRadius: '999px', transition: 'width 0.8s ease' }} />
          </div>
        </div>
      </motion.div>

      {/* KPI Stats Grid */}
      <motion.div variants={itemVariants} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
        {statCards.map((stat, idx) => (
          <motion.div
            key={idx}
            className="glass-panel"
            whileHover={{ y: -4, scale: 1.02 }}
            style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1rem' }}
          >
            <div style={{ padding: '0.75rem', borderRadius: '12px', background: `${stat.color}20`, color: stat.color, display: 'flex' }}>
              {stat.icon}
            </div>
            <div>
              <div style={{ fontSize: '2rem', fontWeight: '700', color: stat.color, lineHeight: 1 }}>{stat.value}</div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts & Recent Tasks */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1.2fr) minmax(300px, 0.8fr)', gap: '1.5rem', alignItems: 'start' }}>
        <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '1.5rem' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>Subject Mastery</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>Topic completion rate per subject</p>
          <ProgressChart data={subjectProgress} />
        </motion.div>

        <motion.div variants={itemVariants} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <h3>Recent Tasks</h3>
          {recentTasks.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', padding: '2rem', textAlign: 'center' }}>
              <FiTarget size={32} style={{ opacity: 0.4, marginBottom: '0.5rem' }} />
              <p>No tasks yet. Go to Tasks to create some!</p>
            </div>
          ) : (
            recentTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onStatusChange={(id, status) => updateTask(id, { status })}
                onDelete={deleteTask}
              />
            ))
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};
