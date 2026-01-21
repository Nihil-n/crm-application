# CRM Database Setup Guide

## Prerequisites
- PostgreSQL 12 or higher
- PostgreSQL client tools (psql)

## Database Setup Instructions

### 1. Create Database and User

```bash
# Connect to PostgreSQL as superuser
psql -U postgres

# Run these commands in psql:
CREATE USER crm_user WITH PASSWORD 'your_password';
CREATE DATABASE crm_database WITH OWNER crm_user;

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE crm_database TO crm_user;

# Exit psql
\q
```

### 2. Initialize Schema

```bash
# Connect to the database with the new user
psql -U crm_user -d crm_database -h localhost

# Run schema.sql
\i schema.sql

# Exit psql
\q
```

### 3. Load Sample Data (Optional)

```bash
psql -U crm_user -d crm_database -h localhost -f seed.sql
```

## Connection Details

- Host: localhost
- Port: 5432
- Database: crm_database
- Username: crm_user
- Password: your_password (change this to your chosen password)

## Database Tables

1. **users** - Store user accounts
2. **customers** - Store customer information
3. **deals** - Store sales deals/opportunities
4. **tasks** - Store tasks and reminders

## Notes

- Update the `.env` file in the backend with your database credentials
- Passwords should be hashed using bcrypt (min 6 characters for users)
- All tables include timestamps for audit trails
- Foreign keys ensure referential integrity
