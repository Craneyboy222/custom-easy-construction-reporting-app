import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-100 p-4">
      <ul className="space-y-2">
        <li><NavLink to="/dashboard" activeClassName="font-bold">Dashboard</NavLink></li>
        <li><NavLink to="/reports" activeClassName="font-bold">Reports</NavLink></li>
        <li><NavLink to="/tasks" activeClassName="font-bold">Tasks</NavLink></li>
      </ul>
    </aside>
  );
};

export default Sidebar;
