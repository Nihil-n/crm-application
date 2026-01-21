import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Pages.css';

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    website: '',
    industry: '',
    employeeCount: '',
    annualRevenue: '',
    status: 'active',
    customerType: 'business',
    source: '',
    notes: '',
    tags: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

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
        await axios.put(`/api/customers/${editingId}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } else {
        await axios.post('/api/customers', formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        address: '',
        city: '',
        state: '',
        postalCode: '',
        country: '',
        website: '',
        industry: '',
        employeeCount: '',
        annualRevenue: '',
        status: 'active',
        customerType: 'business',
        source: '',
        notes: '',
        tags: ''
      });
      setEditingId(null);
      setShowForm(false);
      fetchCustomers();
    } catch (error) {
      console.error('Error saving customer:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`/api/customers/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchCustomers();
      } catch (error) {
        console.error('Error deleting customer:', error);
      }
    }
  };

  const handleEdit = (customer) => {
    setFormData({
      firstName: customer.first_name,
      lastName: customer.last_name,
      email: customer.email,
      phone: customer.phone,
      company: customer.company,
      address: customer.address,
      city: customer.city,
      state: customer.state,
      postalCode: customer.postal_code,
      country: customer.country,
      website: customer.website,
      industry: customer.industry,
      employeeCount: customer.employee_count,
      annualRevenue: customer.annual_revenue,
      status: customer.status,
      customerType: customer.customer_type,
      source: customer.source,
      notes: customer.notes,
      tags: customer.tags
    });
    setEditingId(customer.id);
    setShowForm(true);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>👥 Customers</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary">
          {showForm ? 'Cancel' : '+ Add Customer'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="form-container">
          <input
            type="text"
            name="firstName"
            placeholder="First Name *"
            value={formData.firstName}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name *"
            value={formData.lastName}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
          <input
            type="text"
            name="company"
            placeholder="Company"
            value={formData.company}
            onChange={handleChange}
          />
          <input
            type="text"
            name="website"
            placeholder="Website"
            value={formData.website}
            onChange={handleChange}
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
          />
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
          />
          <input
            type="text"
            name="state"
            placeholder="State/Province"
            value={formData.state}
            onChange={handleChange}
          />
          <input
            type="text"
            name="postalCode"
            placeholder="Postal Code"
            value={formData.postalCode}
            onChange={handleChange}
          />
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={formData.country}
            onChange={handleChange}
          />
          <input
            type="text"
            name="industry"
            placeholder="Industry"
            value={formData.industry}
            onChange={handleChange}
          />
          <input
            type="text"
            name="employeeCount"
            placeholder="Employee Count"
            value={formData.employeeCount}
            onChange={handleChange}
          />
          <input
            type="text"
            name="annualRevenue"
            placeholder="Annual Revenue"
            value={formData.annualRevenue}
            onChange={handleChange}
          />
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="lead">Lead</option>
            <option value="prospect">Prospect</option>
            <option value="customer">Customer</option>
          </select>
          <select
            name="customerType"
            value={formData.customerType}
            onChange={handleChange}
          >
            <option value="business">Business</option>
            <option value="individual">Individual</option>
            <option value="enterprise">Enterprise</option>
          </select>
          <select
            name="source"
            value={formData.source}
            onChange={handleChange}
          >
            <option value="">Select Source</option>
            <option value="referral">Referral</option>
            <option value="website">Website</option>
            <option value="email">Email</option>
            <option value="phone">Phone</option>
            <option value="event">Event</option>
            <option value="other">Other</option>
          </select>
          <input
            type="text"
            name="tags"
            placeholder="Tags (comma separated)"
            value={formData.tags}
            onChange={handleChange}
          />
          <textarea
            name="notes"
            placeholder="Notes"
            value={formData.notes}
            onChange={handleChange}
            rows="4"
          ></textarea>
          <button type="submit" className="btn-success">
            {editingId ? '✏️ Update' : '✅ Save'} Customer
          </button>
        </form>
      )}

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td><strong>{customer.first_name} {customer.last_name}</strong></td>
              <td>{customer.email || '-'}</td>
              <td>{customer.company || '-'}</td>
              <td>{customer.phone || '-'}</td>
              <td>
                <span style={{
                  background: customer.status === 'active' ? '#11998e' : '#999',
                  color: 'white',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  fontWeight: '600'
                }}>
                  {customer.status}
                </span>
              </td>
              <td>{customer.customer_type || '-'}</td>
              <td>
                <button onClick={() => handleEdit(customer)} className="btn-small">✏️ Edit</button>
                <button onClick={() => handleDelete(customer.id)} className="btn-small btn-danger">🗑️ Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {customers.length === 0 && (
        <div style={{
          textAlign: 'center',
          padding: '80px 20px',
          color: '#999',
        }}>
          <div style={{fontSize: '80px', marginBottom: '20px'}}>📭</div>
          <h3 style={{color: '#666', fontSize: '22px', marginBottom: '10px'}}>No Customers Yet</h3>
          <p style={{fontSize: '16px', margin: '0 0 20px 0'}}>Start by creating your first customer to build your customer database.</p>
          <button onClick={() => setShowForm(true)} className="btn-primary">
            + Create First Customer
          </button>
        </div>
      )}
    </div>
  );
}

export default Customers;
