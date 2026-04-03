import React from "react";
import { Link } from "react-router-dom";


function Sidebar() {
  return (
    <div className="w-64 h-screen bg-gray-800 text-white p-5">
      <h2 className="text-1xl  mb-6">Platform</h2>
      <ul className="space-y-4">
        <li>
          <Link to="/dashboard" className="hover:text-blue-400 cursor-pointer">
            Dashboard
          </Link>
        </li>
        <li>
          <Link to="/calls" className="hover:text-blue-400 cursor-pointer">
            Calls
          </Link>
        </li>
        <li>
          <Link to="/enginner" className="hover:text-blue-400 cursor-pointer">
            Enginner
          </Link>
        </li>
      
        <li>
          <Link to="/products" className="hover:text-blue-400 cursor-pointer">
            Products
          </Link>
        </li>
      
        <li>
          <Link to="/customers" className="hover:text-blue-400 cursor-pointer">
            Customers
          </Link>
        </li>
        <li>
          <Link to="/reviews" className="hover:text-blue-400 cursor-pointer">
            Reviews
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;