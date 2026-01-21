const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

// Get all deals
router.get('/', auth, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT d.*, c.first_name, c.last_name FROM deals d JOIN customers c ON d.customer_id = c.id WHERE d.user_id = $1 ORDER BY d.created_at DESC',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create deal
router.post('/', auth, async (req, res) => {
  try {
    const { customerId, title, value, status, expectedCloseDate } = req.body;
    const result = await pool.query(
      'INSERT INTO deals (user_id, customer_id, title, value, status, expected_close_date) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [req.user.id, customerId, title, value, status || 'open', expectedCloseDate]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update deal
router.put('/:id', auth, async (req, res) => {
  try {
    const { title, value, status, expectedCloseDate } = req.body;
    const result = await pool.query(
      'UPDATE deals SET title = $1, value = $2, status = $3, expected_close_date = $4, updated_at = CURRENT_TIMESTAMP WHERE id = $5 AND user_id = $6 RETURNING *',
      [title, value, status, expectedCloseDate, req.params.id, req.user.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Deal not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete deal
router.delete('/:id', auth, async (req, res) => {
  try {
    const result = await pool.query('DELETE FROM deals WHERE id = $1 AND user_id = $2 RETURNING *', [req.params.id, req.user.id]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Deal not found' });
    }
    res.json({ message: 'Deal deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
