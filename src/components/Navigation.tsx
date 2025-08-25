import React from 'react';
import { Link } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-700 text-white p-4">
      <ul className="flex space-x-4">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        <li><Link to="/projects" className="hover:underline">Projects</Link></li>
        <li><Link to="/tasks" className="hover:underline">Tasks</Link></li>
        <li><Link to="/reports" className="hover:underline">Reports</Link></li>
      </ul>
    </nav>
  );
};

export default Navigation;
