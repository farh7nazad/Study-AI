import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useSubjects } from '../hooks/useSubjects';
import { SubjectCard } from '../components/SubjectCard';
import { getRandomColor, COLORS } from '../utils/helpers';
import { toast } from 'react-toastify';
import { FiPlus, FiX, FiBook, FiHash } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const subjectSchema = yup.object().shape({
  name: yup.string().required("Subject name is required").min(2, "Min 2 characters"),
  description: yup.string().max(200)
});

const topicSchema = yup.object().shape({
  name: yup.string().required("Topic name is required").min(2),
  difficulty: yup.string().required(),
  notes: yup.string().max(500)
});

export const Subjects = () => {
  const { subjects, addSubject, deleteSubject, topics, addTopic, updateTopic, deleteTopic } = useSubjects();
  const [showSubjectForm, setShowSubjectForm] = useState(false);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [showTopicForm, setShowTopicForm] = useState(false);
  const [pickedColor, setPickedColor] = useState(COLORS[0]);

  const { register: regSubject, handleSubmit: handleSubjectSubmit, reset: resetSubject, formState: { errors: subjectErrors } } = useForm({ resolver: yupResolver(subjectSchema) });
  const { register: regTopic, handleSubmit: handleTopicSubmit, reset: resetTopic, formState: { errors: topicErrors } } = useForm({ resolver: yupResolver(topicSchema) });

  const onAddSubject = (data) => {
    addSubject({ ...data, color: pickedColor });
    toast.success(`Subject "${data.name}" added!`);
    resetSubject();
    setShowSubjectForm(false);
    setPickedColor(COLORS[0]);
  };

  const onAddTopic = (data) => {
    addTopic({ ...data, subjectId: selectedSubject.id });
    toast.success(`Topic "${data.name}" added!`);
    resetTopic();
    setShowTopicForm(false);
  };

  const subjectTopics = selectedSubject ? topics.filter(t => t.subjectId === selectedSubject.id) : [];

  const statusOptions = ['Not Started', 'In Progress', 'Completed', 'Needs Revision'];
  const statusColors = { 'Not Started': 'badge-info', 'In Progress': 'badge-warning', 'Completed': 'badge-success', 'Needs Revision': 'badge-danger' };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Subjects Portfolio</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your courses and learning tracks.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowSubjectForm(!showSubjectForm)}>
          <FiPlus /> Add Subject
        </button>
      </header>

      {/* Add Subject Form */}
      <AnimatePresence>
        {showSubjectForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="glass-panel" style={{ padding: '1.5rem', overflow: 'hidden' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h3><FiBook /> &nbsp;New Subject</h3>
              <button onClick={() => setShowSubjectForm(false)} style={{ color: 'var(--text-muted)' }}><FiX /></button>
            </div>
            <form onSubmit={handleSubjectSubmit(onAddSubject)} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Subject Name *</label>
                <input {...regSubject("name")} className="input-field" placeholder="e.g. Data Structures" />
                {subjectErrors.name && <p style={{ color: 'var(--danger)', fontSize: '0.8rem', marginTop: '0.25rem' }}>{subjectErrors.name.message}</p>}
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Color Label</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.25rem' }}>
                  {COLORS.map(color => (
                    <button
                      key={color} type="button" onClick={() => setPickedColor(color)}
                      style={{ width: '28px', height: '28px', borderRadius: '50%', background: color, border: pickedColor === color ? '3px solid white' : '3px solid transparent', cursor: 'pointer', transition: 'transform 0.2s', transform: pickedColor === color ? 'scale(1.2)' : 'scale(1)' }}
                    />
                  ))}
                </div>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>Description</label>
                <textarea {...regSubject("description")} className="input-field" rows="2" placeholder="Short description about this subject..." />
              </div>
              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                <button type="button" className="btn-secondary" onClick={() => setShowSubjectForm(false)}>Cancel</button>
                <button type="submit" className="btn-primary">Save Subject</button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Two-pane layout when subject selected */}
      <div style={{ display: 'grid', gridTemplateColumns: selectedSubject ? '1fr 1fr' : '1fr', gap: '1.5rem' }}>
        {/* Subjects Grid */}
        <div>
          {subjects.length === 0 ? (
            <div className="glass-panel" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>
              <FiBook size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
              <h3>No subjects yet!</h3>
              <p>Click "Add Subject" to begin your learning journey.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
              {subjects.map(sub => (
                <div key={sub.id} onClick={() => setSelectedSubject(sub === selectedSubject ? null : sub)} style={{ cursor: 'pointer' }}>
                  <div style={{ outline: selectedSubject?.id === sub.id ? `2px solid ${sub.color}` : 'none', borderRadius: '16px' }}>
                    <SubjectCard subject={sub} topicCount={topics.filter(t => t.subjectId === sub.id).length} onDelete={(id) => { deleteSubject(id); if (selectedSubject?.id === id) setSelectedSubject(null); }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Topics Panel */}
        <AnimatePresence>
          {selectedSubject && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: selectedSubject.color }} />
                    {selectedSubject.name} — Topics
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{subjectTopics.length} topics</p>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }} onClick={() => setShowTopicForm(!showTopicForm)}>
                    <FiPlus /> Topic
                  </button>
                  <button onClick={() => setSelectedSubject(null)} style={{ color: 'var(--text-muted)', padding: '0.5rem' }}><FiX /></button>
                </div>
              </div>

              {/* Topic Form */}
              <AnimatePresence>
                {showTopicForm && (
                  <motion.form
                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                    onSubmit={handleTopicSubmit(onAddTopic)}
                    style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', overflow: 'hidden', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px' }}
                  >
                    <input {...regTopic("name")} className="input-field" placeholder="Topic name *" style={{ fontSize: '0.875rem' }} />
                    {topicErrors.name && <p style={{ color: 'var(--danger)', fontSize: '0.75rem' }}>{topicErrors.name.message}</p>}
                    <select {...regTopic("difficulty")} className="input-field" style={{ fontSize: '0.875rem' }}>
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                    <textarea {...regTopic("notes")} className="input-field" rows="2" placeholder="Study notes (optional)..." style={{ fontSize: '0.875rem' }} />
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <button type="button" className="btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }} onClick={() => setShowTopicForm(false)}>Cancel</button>
                      <button type="submit" className="btn-primary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}>Add Topic</button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Topics List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', overflowY: 'auto', maxHeight: '400px' }}>
                {subjectTopics.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>No topics yet. Add one above!</p>
                ) : (
                  subjectTopics.map(topic => (
                    <motion.div key={topic.id} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                      style={{ padding: '0.875rem', background: 'rgba(0,0,0,0.2)', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem' }}
                    >
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                          <FiHash size={14} color="var(--brand-color)" />
                          <span style={{ fontWeight: '500' }}>{topic.name}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                          <span className={`badge ${topic.difficulty === 'Hard' ? 'badge-danger' : topic.difficulty === 'Medium' ? 'badge-warning' : 'badge-success'}`} style={{ fontSize: '0.65rem' }}>{topic.difficulty}</span>
                          <select
                            value={topic.status} onChange={e => updateTopic(topic.id, { status: e.target.value })}
                            className={`badge ${statusColors[topic.status]}`}
                            style={{ background: 'transparent', border: 'none', cursor: 'pointer', fontSize: '0.65rem', outline: 'none', appearance: 'none', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}
                          >
                            {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                          </select>
                        </div>
                        {topic.notes && <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{topic.notes}</p>}
                      </div>
                      <button onClick={() => deleteTopic(topic.id)} style={{ color: 'var(--danger)', fontSize: '0.8rem', flexShrink: 0 }}>✕</button>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};
