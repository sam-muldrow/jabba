-- Jabba Inventory Management Database Setup
-- Run this script to create the necessary database and table

-- Create database (run this as postgres superuser)
-- CREATE DATABASE jabba_inventory;

-- Connect to the jabba_inventory database and run the following:

-- Create inventory table
CREATE TABLE IF NOT EXISTS inventory (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    quantity INTEGER NOT NULL DEFAULT 0,
    price DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    sku VARCHAR(100) UNIQUE,
    category VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_inventory_name ON inventory(name);
CREATE INDEX IF NOT EXISTS idx_inventory_sku ON inventory(sku);
CREATE INDEX IF NOT EXISTS idx_inventory_category ON inventory(category);
CREATE INDEX IF NOT EXISTS idx_inventory_created_at ON inventory(created_at);

-- Insert some sample data for testing
INSERT INTO inventory (name, description, quantity, price, sku, category) VALUES
('Laptop Computer', 'High-performance business laptop', 15, 1299.99, 'LAP-001', 'Electronics'),
('Office Chair', 'Ergonomic office chair with lumbar support', 8, 299.99, 'CHR-001', 'Furniture'),
('Wireless Mouse', 'Bluetooth wireless mouse', 50, 49.99, 'MOU-001', 'Electronics'),
('Standing Desk', 'Height-adjustable standing desk', 5, 599.99, 'DSK-001', 'Furniture'),
('Coffee Beans', 'Premium organic coffee beans - 1lb bag', 100, 24.99, 'COF-001', 'Food & Beverage'),
('Notebook', 'Spiral-bound notebook, 200 pages', 75, 8.99, 'NOT-001', 'Office Supplies'),
('Smartphone', 'Latest model smartphone', 12, 899.99, 'PHN-001', 'Electronics'),
('Water Bottle', 'Stainless steel insulated water bottle', 30, 34.99, 'BOT-001', 'Accessories')
ON CONFLICT (sku) DO NOTHING;

-- Display table structure
\d inventory;

-- Show sample data
SELECT * FROM inventory ORDER BY created_at DESC LIMIT 5;
