import React, { useState, useEffect } from 'react';
import { FiSearch } from 'react-icons/fi';
import { useDebounce } from '../hooks/useDebounce';

export const SearchBar = ({ onSearch, placeholder = 'Search...' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    onSearch(debouncedSearchTerm);
  }, [debouncedSearchTerm, onSearch]);

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '400px' }}>
      <FiSearch 
        style={{ 
          position: 'absolute', left: '1rem', top: '50%', 
          transform: 'translateY(-50%)', color: 'var(--text-muted)' 
        }} 
      />
      <input
        type="text"
        className="input-field"
        placeholder={placeholder}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ paddingLeft: '2.5rem' }}
      />
    </div>
  );
};
