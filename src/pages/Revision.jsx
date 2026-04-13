import React, { useState } from 'react';
import { Calendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useTasks } from '../hooks/useTasks';
import { useSubjects } from '../hooks/useSubjects';
import { RevisionList } from '../components/RevisionList';
import { format, isSameDay } from 'date-fns';

export const Revision = () => {
  const [date, setDate] = useState(new Date());
  const { tasks } = useTasks();
  const { topics } = useSubjects();

  // Combine tasks that are in 'Revision' status OR topics that might be linked for revision that day
  // To keep it simple, let's pretend topics have arbitrary scheduled days, but realistically
  // we will show tasks that are overdue or marked "Revision" regardless of the calendar day, 
  // OR we filter the list based on the day. For demonstration:
  
  const revisionTasks = tasks.filter(t => t.status === 'Revision');
  const mockRevisionTopics = topics.filter((t, i) => i % 2 === 0); // Arbitrarily pick some topics for demonstration

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header>
        <h1 className="gradient-text">Revision Planner</h1>
        <p style={{ color: 'var(--text-muted)' }}>Optimize your retention via spaced repetition.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '350px 1fr', gap: '2rem', alignItems: 'start' }}>
        <div className="glass-panel" style={{ padding: '1rem' }}>
          <style dangerouslySetInnerHTML={{__html: `
            .react-calendar {
              background: transparent;
              border: none;
              color: var(--text-main);
              width: 100%;
              font-family: inherit;
            }
            .react-calendar__navigation button {
              color: var(--text-main);
            }
            .react-calendar__navigation button:disabled {
              background-color: transparent;
            }
            .react-calendar__month-view__days__day--weekend {
              color: var(--brand-color);
            }
            .react-calendar__tile {
              color: var(--text-main);
              border-radius: 8px;
            }
            .react-calendar__tile:enabled:hover, .react-calendar__tile:enabled:focus {
              background: rgba(139, 92, 246, 0.2);
            }
            .react-calendar__tile--now {
              background: rgba(59, 130, 246, 0.5);
            }
            .react-calendar__tile--active {
              background: var(--brand-gradient) !important;
              color: white;
            }
          `}} />
          <Calendar onChange={setDate} value={date} />
        </div>

        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h3>Scheduled for {format(date, 'MMMM do, yyyy')}</h3>
          <p style={{ color: 'var(--text-muted)' }}>Tasks needing revision:</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {revisionTasks.length > 0 ? revisionTasks.map(t => (
               <div key={t.id} style={{ padding: '1rem', border: '1px solid var(--border-subtle)', borderRadius: '8px' }}>
                 <strong>{t.title}</strong> - <span className="badge badge-warning">{t.subject}</span>
               </div>
            )) : <p>No tasks specifically marked for revision.</p>}
          </div>

          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Recommended Topic Reviews:</p>
          <RevisionList topics={mockRevisionTopics} />
        </div>
      </div>
    </div>
  );
};
