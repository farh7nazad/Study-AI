import React, { createContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

export const StudyContext = createContext(null);

export const StudyProvider = ({ children }) => {
  // Load from LocalStorage if exists
  const loadState = (key, defaultState) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : defaultState;
    } catch {
      return defaultState;
    }
  };

  const [subjects, setSubjects] = useState(() => loadState('subjects', []));
  const [topics, setTopics] = useState(() => loadState('topics', []));
  const [tasks, setTasks] = useState(() => loadState('tasks', []));

  // Save to LocalStorage whenever state changes
  useEffect(() => {
    localStorage.setItem('subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('topics', JSON.stringify(topics));
  }, [topics]);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const value = {
    subjects,
    setSubjects,
    topics,
    setTopics,
    tasks,
    setTasks,
    uuid: uuidv4
  };

  return (
    <StudyContext.Provider value={value}>
      {children}
    </StudyContext.Provider>
  );
};
