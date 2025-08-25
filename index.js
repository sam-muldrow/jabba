require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;

// Database connection
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Test database connection
pool.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
  } else {
    console.log('Connected to PostgreSQL database');
  }
});

// Hello World endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Hello World! Jabba Inventory Management API is running.',
    status: 'active',
    timestamp: new Date().toISOString()
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    database: 'connected',
    timestamp: new Date().toISOString()
  });
});

// INVENTORY CRUD ROUTES

// GET all inventory items
app.get('/api/inventory', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM inventory ORDER BY created_at DESC');
    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (err) {
    console.error('Error fetching inventory:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch inventory items',
      message: err.message
    });
  }
});

// GET single inventory item by ID
app.get('/api/inventory/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM inventory WHERE id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Inventory item not found'
      });
    }
    
    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    console.error('Error fetching inventory item:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch inventory item',
      message: err.message
    });
  }
});

// POST create new inventory item
app.post('/api/inventory', async (req, res) => {
  try {
    const { name, description, quantity, price, sku, category } = req.body;
    
    // Basic validation
    if (!name || quantity === undefined || price === undefined) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: name, quantity, and price are required'
      });
    }
    
    const result = await pool.query(
      'INSERT INTO inventory (name, description, quantity, price, sku, category) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, description, quantity, price, sku, category]
    );
    
    res.status(201).json({
      success: true,
      data: result.rows[0],
      message: 'Inventory item created successfully'
    });
  } catch (err) {
    console.error('Error creating inventory item:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to create inventory item',
      message: err.message
    });
  }
});

// PUT update inventory item
app.put('/api/inventory/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, quantity, price, sku, category } = req.body;
    
    // Check if item exists
    const existingItem = await pool.query('SELECT * FROM inventory WHERE id = $1', [id]);
    if (existingItem.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Inventory item not found'
      });
    }
    
    const result = await pool.query(
      'UPDATE inventory SET name = $1, description = $2, quantity = $3, price = $4, sku = $5, category = $6, updated_at = CURRENT_TIMESTAMP WHERE id = $7 RETURNING *',
      [name, description, quantity, price, sku, category, id]
    );
    
    res.json({
      success: true,
      data: result.rows[0],
      message: 'Inventory item updated successfully'
    });
  } catch (err) {
    console.error('Error updating inventory item:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to update inventory item',
      message: err.message
    });
  }
});

// DELETE inventory item
app.delete('/api/inventory/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if item exists
    const existingItem = await pool.query('SELECT * FROM inventory WHERE id = $1', [id]);
    if (existingItem.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'Inventory item not found'
      });
    }
    
    await pool.query('DELETE FROM inventory WHERE id = $1', [id]);
    
    res.json({
      success: true,
      message: 'Inventory item deleted successfully'
    });
  } catch (err) {
    console.error('Error deleting inventory item:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to delete inventory item',
      message: err.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: err.message
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Jabba Inventory Management API is running on port ${PORT}`);
  console.log(`🌍 Access at: http://localhost:${PORT}`);
  console.log(`📊 API endpoints available at: http://localhost:${PORT}/api/inventory`);
});

module.exports = app;
