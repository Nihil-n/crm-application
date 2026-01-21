-- Sample data for testing

-- Insert sample users
INSERT INTO users (email, password, first_name, last_name) VALUES
('john@example.com', '$2a$10$... (hashed password)', 'John', 'Doe'),
('jane@example.com', '$2a$10$... (hashed password)', 'Jane', 'Smith');

-- Insert sample customers
INSERT INTO customers (user_id, first_name, last_name, email, phone, company, address) VALUES
(1, 'Alice', 'Johnson', 'alice@company.com', '555-1234', 'Tech Corp', '123 Main St'),
(1, 'Bob', 'Williams', 'bob@company.com', '555-5678', 'Finance Inc', '456 Oak Ave'),
(2, 'Charlie', 'Brown', 'charlie@company.com', '555-9012', 'Retail Co', '789 Pine Rd');

-- Insert sample deals
INSERT INTO deals (user_id, customer_id, title, value, status, expected_close_date) VALUES
(1, 1, 'Enterprise License Deal', 50000.00, 'in-progress', '2024-03-15'),
(1, 2, 'Quarterly Service Agreement', 25000.00, 'open', '2024-04-01'),
(2, 3, 'Annual Contract Renewal', 15000.00, 'won', '2024-02-20');

-- Insert sample tasks
INSERT INTO tasks (user_id, customer_id, title, description, due_date, priority, status) VALUES
(1, 1, 'Prepare proposal', 'Create detailed proposal for client', '2024-03-01', 'high', 'in-progress'),
(1, 2, 'Schedule meeting', 'Follow up meeting with finance team', '2024-02-28', 'medium', 'pending'),
(2, 3, 'Send contract', 'Send updated contract for renewal', '2024-02-15', 'high', 'completed');
