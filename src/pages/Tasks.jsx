import React, { useState, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useTasks } from '../hooks/useTasks';
import { useSubjects } from '../hooks/useSubjects';
import { TaskCard } from '../components/TaskCard';
import { SearchBar } from '../components/SearchBar';
import { toast } from 'react-toastify';
import { FiPlus, FiFilter } from 'react-icons/fi';

const schema = yup.object().shape({
  title: yup.string().required("Task title is required").min(3),
  subject: yup.string().required("Subject is required"),
  priority: yup.string().required("Priority is required"),
  deadline: yup.date().required("Deadline is required").typeError("Valid date is required")
});

export const Tasks = () => {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const { subjects } = useSubjects();
  const [showForm, setShowForm] = useState(false);
  
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    addTask({ ...data, deadline: data.deadline.toISOString() });
    toast.success("Task created!");
    reset();
    setShowForm(false);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // Tab Filter
      if (activeTab === 'Pending' && task.status !== 'Pending') return false;
      if (activeTab === 'Completed' && task.status !== 'Completed') return false;
      if (activeTab === 'Revision' && task.status !== 'Revision') return false;
      
      // Subject Filter
      if (subjectFilter !== 'All' && task.subject !== subjectFilter) return false;

      // Search Filter
      if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;

      return true;
    });
  }, [tasks, activeTab, searchQuery, subjectFilter]);

  const tabs = ['All', 'Pending', 'Completed', 'Revision'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="gradient-text">Study Tasks</h1>
          <p style={{ color: 'var(--text-muted)' }}>Organize and track your daily to-dos.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          <FiPlus /> New Task
        </button>
      </header>

      {/* Control Bar (Search, Filters, Tabs) */}
      <div className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto', paddingBottom: '4px' }}>
            {tabs.map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: '500',
                  background: activeTab === tab ? 'var(--brand-gradient)' : 'rgba(255,255,255,0.05)',
                  color: activeTab === tab ? 'white' : 'var(--text-muted)'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end' }}>
            <SearchBar onSearch={setSearchQuery} placeholder="Search tasks..." />
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(15, 23, 42, 0.6)', padding: '0 1rem', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
              <FiFilter color="var(--text-muted)" />
              <select 
                value={subjectFilter} 
                onChange={(e) => setSubjectFilter(e.target.value)}
                style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', padding: '0.5rem 0', outline: 'none' }}
              >
                <option value="All">All Subjects</option>
                {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
          <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 1fr) minmax(200px, 1fr)', gap: '1.5rem' }}>
            <div style={{ gridColumn: '1 / -1' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Task Title</label>
              <input {...register("title")} className="input-field" placeholder="e.g. Solve 10 Binary Tree problems" />
              <p style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.title?.message}</p>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Subject</label>
              <select {...register("subject")} className="input-field">
                <option value="">Select a subject...</option>
                {subjects.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
              <p style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.subject?.message}</p>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Priority</label>
              <select {...register("priority")} className="input-field">
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '0.5rem' }}>Deadline</label>
              <input type="date" {...register("deadline")} className="input-field" />
              <p style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.deadline?.message}</p>
            </div>

            <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
              <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="btn-primary">Create Task</button>
            </div>
          </form>
        </div>
      )}

      {/* Task List */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {filteredTasks.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No tasks found.
          </div>
        ) : (
          filteredTasks.map(task => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onStatusChange={(id, status) => updateTask(id, { status })}
              onDelete={deleteTask}
            />
          ))
        )}
      </div>

    </div>
  );
};
