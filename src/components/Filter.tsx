import React from 'react';

interface FilterProps {
  options: string[];
  onFilter: (selected: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilter }) => {
  const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilter(e.target.value);
  };

  return (
    <select onChange={handleFilterChange} className="border p-2 rounded" aria-label="Filter options">
      {options.map(option => (
        <option key={option} value={option}>{option}</option>
      ))}
    </select>
  );
};

export default Filter;