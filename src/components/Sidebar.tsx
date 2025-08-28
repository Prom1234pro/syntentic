import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <div className="bg-gray-900 text-white w-64 h-screen p-4 flex flex-col">
      <h2 className="text-xl font-bold mb-6">Chatbot Admin</h2>
      <nav className="flex flex-col gap-2">
        <Link to="/dashboard" className="hover:bg-gray-700 p-2 rounded">Dashboard</Link>
        <Link to="/bots" className="hover:bg-gray-700 p-2 rounded">Bots</Link>
        <Link to="/documents" className="hover:bg-gray-700 p-2 rounded">Documents</Link>
        <Link to="/conversations" className="hover:bg-gray-700 p-2 rounded">Conversations</Link>
        <Link to="/analytics" className="hover:bg-gray-700 p-2 rounded">Analytics</Link>
        <Link to="/settings" className="hover:bg-gray-700 p-2 rounded">Settings</Link>
      </nav>
    </div>
  );
};

export default Sidebar;
