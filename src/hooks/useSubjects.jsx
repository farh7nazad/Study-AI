import { useContext } from 'react';
import { StudyContext } from '../context/StudyContext';

export const useSubjects = () => {
  const context = useContext(StudyContext);
  if (!context) throw new Error("useSubjects must be used within StudyProvider");

  const { subjects, setSubjects, topics, setTopics, uuid } = context;

  // Subjects
  const addSubject = (subjectData) => {
    const newSubject = { ...subjectData, id: uuid() };
    setSubjects((prev) => [...prev, newSubject]);
    return newSubject;
  };

  const updateSubject = (id, updates) => {
    setSubjects((prev) => 
      prev.map(sub => sub.id === id ? { ...sub, ...updates } : sub)
    );
  };

  const deleteSubject = (id) => {
    setSubjects((prev) => prev.filter(sub => sub.id !== id));
    // Also delete associated topics
    setTopics((prev) => prev.filter(topic => topic.subjectId !== id));
  };

  // Topics
  const addTopic = (topicData) => {
    const newTopic = { 
      ...topicData, 
      id: uuid(), 
      status: 'Not Started',
      createdAt: new Date().toISOString() 
    };
    setTopics((prev) => [...prev, newTopic]);
  };

  const updateTopic = (id, updates) => {
    setTopics((prev) => 
      prev.map(topic => topic.id === id ? { ...topic, ...updates } : topic)
    );
  };

  const deleteTopic = (id) => {
    setTopics((prev) => prev.filter(topic => topic.id !== id));
  };

  return { 
    subjects, addSubject, updateSubject, deleteSubject,
    topics, addTopic, updateTopic, deleteTopic 
  };
};
