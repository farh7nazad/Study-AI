import React, { useState } from 'react';
import { generateStudyMaterial } from '../services/aiService';
import { toast } from 'react-toastify';
import { FiCpu, FiFileText, FiLayers, FiAlertCircle } from 'react-icons/fi';
import ReactMarkdown from 'react-markdown';

export const AITools = () => {
  const [topic, setTopic] = useState('');
  const [promptType, setPromptType] = useState('summary');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast.error('Please enter a topic to study!');
      return;
    }

    setLoading(true);
    setResult('');
    
    try {
      const responseText = await generateStudyMaterial(promptType, topic);
      setResult(responseText);
      toast.success('Material generated completely!');
    } catch (err) {
      toast.error(err.message || 'Error occurred while fetching AI response.');
    } finally {
      setLoading(false);
    }
  };

  const tools = [
    { id: 'summary', name: 'Topic Summary', icon: <FiFileText /> },
    { id: 'flashcards', name: 'Flashcards', icon: <FiLayers /> },
    { id: 'practice', name: 'Practice Qs', icon: <FiAlertCircle /> }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h1 className="gradient-text">AI Study Assistant</h1>
        <p style={{ color: 'var(--text-muted)' }}>Generate study materials instantly using Artificial Intelligence.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) minmax(400px, 2fr)', gap: '2rem', alignItems: 'start' }}>
        
        {/* Input Panel */}
        <form onSubmit={handleGenerate} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '500' }}>What do you want to study?</label>
            <input 
              className="input-field" 
              placeholder="e.g. Binary Search Trees, World War II..." 
              value={topic}
              onChange={e => setTopic(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: '500' }}>Select Tool</label>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              {tools.map(tool => (
                <button 
                  type="button"
                  key={tool.id}
                  onClick={() => setPromptType(tool.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.75rem',
                    padding: '1rem', borderRadius: '8px',
                    border: '1px solid',
                    borderColor: promptType === tool.id ? 'var(--brand-color)' : 'var(--border-subtle)',
                    background: promptType === tool.id ? 'rgba(139, 92, 246, 0.1)' : 'rgba(255,255,255,0.02)',
                    color: 'var(--text-main)',
                    textAlign: 'left',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span style={{ color: promptType === tool.id ? 'var(--brand-color)' : 'var(--text-muted)' }}>
                    {tool.icon}
                  </span>
                  {tool.name}
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            style={{ width: '100%', marginTop: '0.5rem' }}
            disabled={loading}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FiCpu className="spin" /> Generating...
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FiCpu /> Generate Result
              </span>
            )}
          </button>
        </form>

        {/* Output Panel */}
        <div className="glass-panel" style={{ padding: '2rem', minHeight: '400px' }}>
          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--brand-color)' }}>
              <FiCpu size={48} className="spin" style={{ marginBottom: '1rem' }} />
              <h3>Synthesizing Knowledge...</h3>
              <p style={{ color: 'var(--text-muted)' }}>This might take a few seconds.</p>
            </div>
          ) : result ? (
            <div style={{ lineHeight: '1.6' }} className="markdown-body">
               <style dangerouslySetInnerHTML={{__html:`
                 .markdown-body h1, .markdown-body h2, .markdown-body h3 { margin-top: 1rem; margin-bottom: 0.5rem; color: var(--brand-color); }
                 .markdown-body p { margin-bottom: 1rem; color: var(--text-main); }
                 .markdown-body ul, .markdown-body ol { margin-left: 1.5rem; margin-bottom: 1rem; }
                 .markdown-body strong { font-weight: 600; color: #fff; }
               `}} />
               <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)', textAlign: 'center' }}>
              <FiFileText size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
              <h3>No Content Yet</h3>
              <p>Type a topic and click generate to see AI output here.</p>
            </div>
          )}
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html:`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin { animation: spin 2s linear infinite; }
      `}} />
    </div>
  );
};
