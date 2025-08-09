import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation: React.FC = () => {
  return (
    <nav className="bg-gray-700 text-white px-4 py-2">
      <div className="container mx-auto">
        <ul className="flex space-x-4">
          <li><NavLink to="/dashboard" activeClassName="font-bold">Dashboard</NavLink></li>
          <li><NavLink to="/reports" activeClassName="font-bold">Reports</NavLink></li>
          <li><NavLink to="/tasks" activeClassName="font-bold">Tasks</NavLink></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
