import React, { useState } from 'react';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center">
      <input
        type="text"
        value={query}
        onChange={handleInputChange}
        className="border p-2 rounded-l"
        production-ready="Search..."
        aria-label="Search"
      />
      <button onClick={handleSearch} className="p-2 bg-blue-500 text-white rounded-r">Search</button>
    </div>
  );
};

export default Search;