import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const AppLayout = () => (
  <div>
    <Sidebar />
    <Navbar />
    <div className="main">
      <div className="page fade-up">
        <Outlet />
      </div>
    </div>
  </div>
);

export default AppLayout;
