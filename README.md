# CRM Application - Complete Guide

## Project Structure

```
crm-application/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── styles/          # CSS files
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   └── package.json
├── backend/                 # Node.js/Express backend
│   ├── routes/             # API routes
│   ├── middleware/         # Auth and other middleware
│   ├── server.js
│   ├── db.js
│   ├── .env.example
│   └── package.json
└── database/               # Database schema and setup
    ├── schema.sql
    ├── seed.sql
    └── README.md
```

## Features

### Authentication
- User registration and login
- JWT token-based authentication
- Password hashing with bcryptjs

### Customer Management
- Add, view, update, and delete customers
- Store contact information
- Company and address details

### Deal Management
- Track sales opportunities
- Set deal values and expected close dates
- Track deal status (open, in-progress, won, lost)

### Task Management
- Create tasks for follow-ups
- Set priorities (low, medium, high)
- Track task status
- Link tasks to customers

### Dashboard
- Overview of total customers, deals, and tasks
- Recent activity display
- Quick statistics

## Installation & Setup

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update database credentials in `.env`

5. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

### Database Setup

See [database/README.md](database/README.md) for detailed database setup instructions.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Customers
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Deals
- `GET /api/deals` - Get all deals
- `POST /api/deals` - Create deal
- `PUT /api/deals/:id` - Update deal
- `DELETE /api/deals/:id` - Delete deal

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## Environment Variables

Backend `.env`:
```
PORT=5000
DB_USER=crm_user
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=crm_database
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

## Technology Stack

### Frontend
- React 18
- React Router v6
- Axios (HTTP client)
- CSS3

### Backend
- Node.js
- Express.js
- PostgreSQL
- JWT (JSON Web Tokens)
- bcryptjs (Password hashing)

### Database
- PostgreSQL 12+

## Default Port Configuration

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Database: localhost:5432

## Testing the Application

1. Register a new account at `/register`
2. Login with your credentials
3. Navigate to Customers page to add customers
4. Create deals linked to customers
5. Add tasks to track follow-ups
6. View dashboard for overview

## Security Notes

- Always use HTTPS in production
- Keep JWT_SECRET secure and use strong values
- Hash passwords using bcrypt (minimum 6 characters)
- Use environment variables for sensitive data
- Implement rate limiting for production
- Add input validation and sanitization
- Use CORS carefully in production

## Future Enhancements

- Email notifications
- File attachments
- Activity log/Timeline
- Reports and analytics
- Mobile app
- Real-time updates with WebSockets
- User roles and permissions
- Sales pipeline visualization

## Troubleshooting

### Database Connection Error
- Check PostgreSQL is running
- Verify credentials in `.env` file
- Ensure database exists and user has permissions

### Backend won't start
- Check if port 5000 is available
- Verify all dependencies are installed
- Check `.env` file is properly configured

### Frontend won't load
- Check backend is running on port 5000
- Clear browser cache
- Check for CORS errors in browser console

## Support

For issues or questions, refer to the individual component README files or check the code comments.
