import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Pages.css';

function Deals() {
  const [deals, setDeals] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customerId: '',
    title: '',
    value: '',
    status: 'open',
    expectedCloseDate: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchDeals();
    fetchCustomers();
  }, []);

  const fetchDeals = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/deals', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDeals(response.data);
    } catch (error) {
      console.error('Error fetching deals:', error);
    }
  };

  const fetchCustomers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/customers', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCustomers(response.data);
    } catch (error) {
      console.error('Error fetching customers:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      if (editingId) {
        await axios.put(`/api/deals/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('/api/deals', formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setFormData({
        customerId: '',
        title: '',
        value: '',
        status: 'open',
        expectedCloseDate: ''
      });
      setEditingId(null);
      setShowForm(false);
      fetchDeals();
    } catch (error) {
      console.error('Error saving deal:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`/api/deals/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchDeals();
      } catch (error) {
        console.error('Error deleting deal:', error);
      }
    }
  };

  const handleEdit = (deal) => {
    setFormData({
      customerId: deal.customer_id,
      title: deal.title,
      value: deal.value,
      status: deal.status,
      expectedCloseDate: deal.expected_close_date
    });
    setEditingId(deal.id);
    setShowForm(true);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>💼 Deals</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : '+ Add Deal'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="form-container">
          <select
            name="customerId"
            value={formData.customerId}
            onChange={handleChange}
            required
          >
            <option value="">Select Customer</option>
            {customers.map((customer) => (
              <option key={customer.id} value={customer.id}>
                {customer.first_name} {customer.last_name}
              </option>
            ))}
          </select>
          <input
            type="text"
            name="title"
            placeholder="Deal Title"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="value"
            placeholder="Deal Value"
            value={formData.value}
            onChange={handleChange}
            required
          />
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="won">Won</option>
            <option value="lost">Lost</option>
          </select>
          <input
            type="date"
            name="expectedCloseDate"
            value={formData.expectedCloseDate}
            onChange={handleChange}
          />
          <button type="submit" className="btn-success">
            {editingId ? '✏️ Update' : '✅ Save'} Deal
          </button>
        </form>
      )}

      <table className="data-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Customer</th>
            <th>Value</th>
            <th>Status</th>
            <th>Close Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {deals.map((deal) => (
            <tr key={deal.id}>
              <td>{deal.title}</td>
              <td>{deal.first_name} {deal.last_name}</td>
              <td>${deal.value}</td>
              <td>{deal.status}</td>
              <td>{deal.expected_close_date}</td>
              <td>
                <button onClick={() => handleEdit(deal)} className="btn-small">✏️ Edit</button>
                <button onClick={() => handleDelete(deal.id)} className="btn-small btn-danger">🗑️ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Deals;
