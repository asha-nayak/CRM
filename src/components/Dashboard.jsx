import React from 'react';
import Sidebar from './Sidebar'; 



function Dashboard() {
  return (
    <div className="flex">
      
      <div className="flex-1 p-6 bg-gray-100">
        <h1 className="text-2xl font-bold mb-4">Welcome to the Dashboard</h1>
        <p>This is your main content area. You can show charts, tables, etc. here.</p>
         
      </div>
    </div>
  );
}

export default Dashboard;