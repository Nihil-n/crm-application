import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Dashboard.css';

function Dashboard() {
  const [stats, setStats] = useState({
    totalCustomers: 0,
    totalDeals: 0,
    totalTasks: 0
  });
  const [recentCustomers, setRecentCustomers] = useState([]);
  const [recentDeals, setRecentDeals] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem('token');
        const customersRes = await axios.get('/api/customers', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const dealsRes = await axios.get('/api/deals', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const tasksRes = await axios.get('/api/tasks', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setStats({
          totalCustomers: customersRes.data.length,
          totalDeals: dealsRes.data.length,
          totalTasks: tasksRes.data.length
        });

        setRecentCustomers(customersRes.data.slice(0, 5));
        setRecentDeals(dealsRes.data.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>📊 Dashboard</h2>
        <p>Welcome back! Here's your business overview</p>
      </div>
      
      <div className="stats-container">
        <div className="stat-card customers-card">
          <div className="stat-icon">👥</div>
          <h3>{stats.totalCustomers}</h3>
          <p>Total Customers</p>
          <div className="stat-trend">↑ Your customer base</div>
        </div>

        <div className="stat-card deals-card">
          <div className="stat-icon">💼</div>
          <h3>{stats.totalDeals}</h3>
          <p>Active Deals</p>
          <div className="stat-trend">↑ Pipeline value</div>
        </div>

        <div className="stat-card tasks-card">
          <div className="stat-icon">✅</div>
          <h3>{stats.totalTasks}</h3>
          <p>Pending Tasks</p>
          <div className="stat-trend">↓ To be completed</div>
        </div>
      </div>

      <div className="recent-section">
        <h3>📋 Recent Customers</h3>
        {recentCustomers.length === 0 ? (
          <div className="empty-state">
            <p>No customers yet. Create your first customer to see them here!</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td><strong>{customer.first_name} {customer.last_name}</strong></td>
                  <td>{customer.email || '-'}</td>
                  <td>{customer.company || '-'}</td>
                  <td>
                    <span className={`status-badge ${customer.status}`}>
                      {customer.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div className="recent-section">
        <h3>💼 Recent Deals</h3>
        {recentDeals.length === 0 ? (
          <div className="empty-state">
            <p>No deals yet. Create your first deal to see them here!</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Customer</th>
                <th>Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentDeals.map((deal) => (
                <tr key={deal.id}>
                  <td><strong>{deal.title}</strong></td>
                  <td>{deal.first_name} {deal.last_name}</td>
                  <td className="amount">${deal.value?.toLocaleString() || 0}</td>
                  <td>
                    <span className={`status-badge ${deal.status}`}>
                      {deal.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
