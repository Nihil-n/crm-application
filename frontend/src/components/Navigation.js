import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import '../styles/Navigation.css';

function Navigation({ onLogout }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <div className="layout">
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>CRM System</h1>
        </div>
        <ul className="navbar-menu">
          <li><Link to="/">Dashboard</Link></li>
          <li><Link to="/customers">Customers</Link></li>
          <li><Link to="/deals">Deals</Link></li>
          <li><Link to="/tasks">Tasks</Link></li>
        </ul>
        <div className="navbar-user">
          <span>{user?.firstName} {user?.lastName}</span>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </div>
      </nav>
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Navigation;
