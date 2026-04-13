import { useMemo } from 'react';
import { useTasks } from './useTasks';
import { useSubjects } from './useSubjects';

export const useProgress = () => {
  const { tasks } = useTasks();
  const { topics, subjects } = useSubjects();

  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = tasks.filter(t => t.status === 'Pending').length;
    const revision = tasks.filter(t => t.status === 'Revision').length;
    
    return {
      total,
      completed,
      pending,
      revision,
      completionPercentage: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }, [tasks]);

  const subjectProgress = useMemo(() => {
    return subjects.map(subject => {
      const subjectTopics = topics.filter(t => t.subjectId === subject.id);
      const totalTopics = subjectTopics.length;
      const completedTopics = subjectTopics.filter(t => t.status === 'Completed').length;
      
      return {
        name: subject.name,
        color: subject.color,
        total: totalTopics,
        completed: completedTopics,
        percentage: totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0
      };
    });
  }, [subjects, topics]);

  return { taskStats, subjectProgress };
};
