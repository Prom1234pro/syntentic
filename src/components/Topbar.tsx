import React from 'react';

const Topbar: React.FC = () => {
  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold">Dashboard</h1>
      <div>User Menu</div>
    </div>
  );
};

export default Topbar;
