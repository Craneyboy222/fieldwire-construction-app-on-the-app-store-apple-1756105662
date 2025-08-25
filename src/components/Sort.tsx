import React from 'react';

interface SortProps {
  options: string[];
  onSort: (selected: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSort }) => {
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSort(e.target.value);
  };

  return (
    <select onChange={handleSortChange} className="border p-2 rounded" aria-label="Sort options">
      {options.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  );
};

export default Sort;