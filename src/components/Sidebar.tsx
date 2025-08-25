import React from 'react';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-200 p-4">
      <nav>
        <ul>
          <li><a href="#" className="block py-2 px-4 hover:bg-gray-300">Dashboard</a></li>
          <li><a href="#" className="block py-2 px-4 hover:bg-gray-300">Settings</a></li>
          <li><a href="#" className="block py-2 px-4 hover:bg-gray-300">Profile</a></li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
