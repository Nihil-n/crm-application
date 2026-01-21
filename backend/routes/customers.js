const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

// Get all customers
router.get('/', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM customers WHERE user_id = $1 ORDER BY created_at DESC', [req.user.id]);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get customer by ID
router.get('/:id', auth, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM customers WHERE id = $1 AND user_id = $2', [req.params.id, req.user.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create customer
router.post('/', auth, async (req, res) => {
  try {
    const { firstName, lastName, email, phone, company, address, city, state, postalCode, country, website, industry, employeeCount, annualRevenue, status, customerType, source, notes, tags } = req.body;
    const result = await pool.query(
      'INSERT INTO customers (user_id, first_name, last_name, email, phone, company, address, city, state, postal_code, country, website, industry, employee_count, annual_revenue, status, customer_type, source, notes, tags) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20) RETURNING *',
      [req.user.id, firstName, lastName, email, phone, company, address, city, state, postalCode, country, website, industry, employeeCount, annualRevenue, status || 'active', customerType, source, notes, tags]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update customer
router.put('/:id', auth, async (req, res) => {
  try {
    const { firstName, lastName, email, phone, company, address, city, state, postalCode, country, website, industry, employeeCount, annualRevenue, status, customerType, source, notes, tags } = req.body;
    const result = await pool.query(
      'UPDATE customers SET first_name = $1, last_name = $2, email = $3, phone = $4, company = $5, address = $6, city = $7, state = $8, postal_code = $9, country = $10, website = $11, industry = $12, employee_count = $13, annual_revenue = $14, status = $15, customer_type = $16, source = $17, notes = $18, tags = $19, updated_at = CURRENT_TIMESTAMP WHERE id = $20 AND user_id = $21 RETURNING *',
      [firstName, lastName, email, phone, company, address, city, state, postalCode, country, website, industry, employeeCount, annualRevenue, status, customerType, source, notes, tags, req.params.id, req.user.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete customer
router.delete('/:id', auth, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM customers WHERE id = $1 AND user_id = $2 RETURNING *', [req.params.id, req.user.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
