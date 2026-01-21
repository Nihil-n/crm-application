# CRM Application - AI Agent Instructions

## Architecture Overview

This is a full-stack CRM (Customer Relationship Management) application with three independent deployable components:

- **Backend**: Node.js/Express REST API (port 5000)
- **Frontend**: React SPA with routing (port 3000)
- **Mobile**: React Native Expo app (separate from web)

**Data flows**: Frontend/Mobile → Express API → PostgreSQL database. All routes require JWT authentication via `Authorization: Bearer <token>` header.

## Key Patterns & Conventions

### Authentication Pattern
- **Where**: [backend/middleware/auth.js](../backend/middleware/auth.js) - JWT verification middleware
- **Pattern**: All protected routes call `auth` middleware which extracts token from header, verifies it with `process.env.JWT_SECRET`, and attaches user object to `req.user`
- **Frontend storage**: Token and user object stored in `localStorage` after login ([frontend/src/App.js](../frontend/src/App.js#L14))
- **Apply to new routes**: Always add `auth` as second parameter to router methods

### User Data Isolation
- All CRUD operations include `WHERE user_id = $X` condition
- This ensures users only access their own customers, deals, and tasks
- Pattern visible in [backend/routes/customers.js](../backend/routes/customers.js#L6-L7)

### Database Configuration
- PostgreSQL via `pool` module ([backend/db.js](../backend/db.js)) from environment variables: `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`, `DB_NAME`
- Schema in [database/schema.sql](../database/schema.sql) - defines 4 tables: users, customers, deals, tasks
- All tables have cascading deletes and proper indexes for `user_id` and `customer_id`

### Frontend Routing & Authentication
- Routes defined in [frontend/src/App.js](../frontend/src/App.js#L28-L37)
- Unauthenticated users redirected to `/login`
- Navigation component ([frontend/src/components/Navigation.js](../frontend/src/components/Navigation.js)) shared by all authenticated pages
- API calls use `axios` with proxy configured to backend (see [frontend/package.json](../frontend/package.json#L22))

### API Response Format
- Success: `{ status: 201, body: result.rows[0] }`
- Errors: `{ status: 400|401|500, body: { error: "message" } }`
- No standard envelope - responses vary by endpoint

## Development Workflows

### Starting the Application
```bash
# Terminal 1: Backend
cd backend
npm install  # First time only
npm run dev  # Uses nodemon for auto-reload on changes

# Terminal 2: Frontend
cd frontend
npm install  # First time only
npm start    # Starts on port 3000, proxies API calls to localhost:5000
```

### Database Setup
1. Create PostgreSQL user/database per [database/README.md](../database/README.md#L7-L20)
2. Create `.env` file in backend from `.env.example`
3. Run: `psql -U crm_user -d crm_database -h localhost -f database/schema.sql`
4. Optional: Load sample data with `database/seed.sql`

### Adding New Features
- **New entity type** (e.g., "Opportunities"): Add route file [backend/routes/opportunities.js](../backend/routes/deals.js) following customers/deals pattern, then import in [backend/server.js](../backend/server.js#L10-L13)
- **Database field changes**: Update [database/schema.sql](../database/schema.sql), then coordinate frontend form changes
- **Frontend page**: Create in [frontend/src/pages/](../frontend/src/pages/) directory, add route in App.js, add nav link

## Project-Specific Implementation Details

### Package Dependencies
- **Backend**: express, pg (PostgreSQL), jsonwebtoken, bcryptjs, dotenv, cors, validator
- **Frontend**: react, react-router-dom, axios
- No build/minification required for development

### Environment Variables Required
- Backend needs: `PORT`, `JWT_SECRET`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT`, `DB_NAME`
- Frontend proxy: `http://localhost:5000` (hardcoded in package.json)

### Common Route Parameter Conventions
- Backend routes use kebab-case paths (`/api/customers`, `/api/deals`)
- Request bodies use camelCase (`firstName`, `lastName`, `email`)
- Database uses snake_case columns (`first_name`, `last_name`)
- Frontend state variables match request body camelCase

### Validation Patterns
- Email validation: [backend/routes/auth.js](../backend/routes/auth.js#L14) uses `validator.isEmail()`
- Password minimum: 6 characters
- No frontend validation library - use basic HTML5 checks or add validation library if expanding

## Important File References

| Purpose | Location |
|---------|----------|
| Main API entry point | [backend/server.js](../backend/server.js) |
| Authentication | [backend/middleware/auth.js](../backend/middleware/auth.js), [backend/routes/auth.js](../backend/routes/auth.js) |
| Data models | [database/schema.sql](../database/schema.sql) |
| Frontend routing | [frontend/src/App.js](../frontend/src/App.js) |
| API integration | [frontend/package.json](../frontend/package.json#L22) (proxy) |

## Mobile App Notes

The [mobile/](../mobile/) directory contains an Expo/React Native app with TypeScript. This is separate from the web stack and connects to the same backend API. Coordinate changes to authentication or API contracts between web and mobile implementations.
