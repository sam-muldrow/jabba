# Jabba Inventory Management - Setup Guide

## Prerequisites

1. **Node.js** (v14 or higher)
2. **PostgreSQL** (v12 or higher)
3. **npm** or **yarn**

## Quick Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Setup

#### Create PostgreSQL Database
```bash
# Connect to PostgreSQL as superuser
psql -U postgres

# Create the database
CREATE DATABASE jabba_inventory;

# Exit psql
\q
```

#### Run Database Migration
```bash
# Connect to your new database and run the setup script
psql -U postgres -d jabba_inventory -f database-setup.sql
```

### 3. Environment Configuration

Create a `.env` file in the root directory:
```bash
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=jabba_inventory
DB_USER=postgres
DB_PASSWORD=your_password_here

# Server Configuration
PORT=3000
```

### 4. Start the Application

#### Development Mode (with auto-restart)
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

## API Endpoints

The server will start on `http://localhost:3000`

### Basic Endpoints
- `GET /` - Hello World / Status check
- `GET /health` - Health check endpoint

### Inventory CRUD Operations
- `GET /api/inventory` - Get all inventory items
- `GET /api/inventory/:id` - Get specific inventory item
- `POST /api/inventory` - Create new inventory item
- `PUT /api/inventory/:id` - Update inventory item
- `DELETE /api/inventory/:id` - Delete inventory item

### Sample Inventory Item Structure
```json
{
  "name": "Laptop Computer",
  "description": "High-performance business laptop",
  "quantity": 15,
  "price": 1299.99,
  "sku": "LAP-001",
  "category": "Electronics"
}
```

## Testing the API

### Create an Inventory Item
```bash
curl -X POST http://localhost:3000/api/inventory \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Item",
    "description": "A test inventory item",
    "quantity": 10,
    "price": 29.99,
    "sku": "TEST-001",
    "category": "Test"
  }'
```

### Get All Inventory Items
```bash
curl http://localhost:3000/api/inventory
```

### Get Specific Item
```bash
curl http://localhost:3000/api/inventory/1
```

### Update an Item
```bash
curl -X PUT http://localhost:3000/api/inventory/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Test Item",
    "description": "An updated test inventory item",
    "quantity": 5,
    "price": 39.99,
    "sku": "TEST-001",
    "category": "Test"
  }'
```

### Delete an Item
```bash
curl -X DELETE http://localhost:3000/api/inventory/1
```

## Troubleshooting

### Database Connection Issues
1. Ensure PostgreSQL is running
2. Check your `.env` file credentials
3. Verify the database exists
4. Check firewall/port settings

### Port Already in Use
Change the `PORT` value in your `.env` file to use a different port.

### Missing Dependencies
Run `npm install` to ensure all dependencies are installed.

## Development Notes

- The app includes sample data for testing
- All API responses follow a consistent JSON format
- Error handling is implemented for common scenarios
- The database includes indexes for better performance
- CORS is enabled for cross-origin requests
