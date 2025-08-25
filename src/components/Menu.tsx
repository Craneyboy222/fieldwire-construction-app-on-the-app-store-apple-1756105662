import React from 'react';
import { Link } from 'react-router-dom';

interface MenuItem {
  label: string;
  path: string;
}

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  return (
    <nav aria-label="Main Navigation" className="flex flex-col">
      {items.map((item) => (
        <Link
          key={item.path}
          to={item.path}
          className="p-3 hover:bg-gray-100 text-gray-700"
          role="menuitem"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
};

export default Menu;
