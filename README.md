# Store Ratings Platform

A full-stack store rating platform with three roles: **Admin, Normal User, and Store Owner**.

Users can discover stores and submit ratings from 1 to 5. Store owners can monitor their store's ratings, while admins can manage users, stores, and platform data.

## Screenshots

### Landing Page

![Roxiler Ratings landing page](./screenshots/landing-page.png)

### Normal User — Store Ratings

![Normal user store ratings](./screenshots/user-stores.png)

### Admin Dashboard

![Admin dashboard](./screenshots/admin-dashboard.png)

### Store Owner Dashboard

![Store owner dashboard](./screenshots/store-owner-dashboard.png)

## Features

### Normal User

- Sign up and log in
- Browse registered stores
- Search stores by name or address
- View overall and personal ratings
- Submit ratings from 1 to 5
- Modify submitted ratings
- Change password
- Log out

### Store Owner

- Log in
- View their store's average rating
- View customers who rated their store
- Change password
- Log out

### Administrator

- View total users, stores, and ratings
- Add users and stores
- Create Admin, Normal User, and Store Owner accounts
- Search and filter users
- Search and filter stores
- Sort listing data
- View complete user details
- View store-owner rating information
- Log out

## Requirements Covered

### System Administrator

- Add new stores
- Add new normal users
- Add new admin users
- View dashboard statistics
- View and filter users by name, email, address, and role
- View and filter stores by name, email, and address
- Sort listing data in ascending or descending order
- View complete user details
- View store rating information for store owners
- Log out

### Normal User

- Sign up and log in
- View registered stores
- Search stores by name or address
- View overall and personal ratings
- Submit a rating from 1 to 5
- Update an existing rating
- Sort store listings
- Change password
- Log out

### Store Owner

- Log in
- View their store's average rating
- View customers who rated their store
- Change password
- Log out

### Validation

- Name: 20–60 characters
- Address: maximum 400 characters
- Password: 8–16 characters
- Password must contain at least one uppercase letter
- Password must contain at least one special character
- Email format validation
- Rating must be an integer between 1 and 5
- Validation is performed on both frontend and backend

## Tech Stack

**Frontend**
- React
- Vite
- Tailwind CSS
- Axios
- React Router

**Backend**
- Node.js
- Express.js
- JWT
- bcryptjs

**Database**
- MySQL

## Project Structure

```text
Roxiler/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── schema.sql
│   ├── seed.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── routes/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- MySQL

### 1. Clone the repository

```bash
git clone https://github.com/Onkar2507/roxiler_store_rating.git
cd roxiler_store_rating
```

### Backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` using `backend/.env.example` as a reference.

Set the MySQL connection details and `JWT_SECRET` in the `.env` file.

Create the database and tables:

```bash
mysql -u root -p < schema.sql
```

Seed the database:

```bash
npm run seed
```

Start the backend:

```bash
npm start
```

The backend runs on:

```text
http://localhost:5000
```

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

Open the frontend URL in your browser.

## Demo Accounts

| Role | Email | Password |
|---|---|---|
| Administrator | `admin@roxiler.com` | `Admin@1234` |

A Normal User account can be created from the signup page. Store Owner accounts can be created by an Administrator.

The seeded Administrator account can be used to create and test the other role-based workflows.

## How It Works

```text
React UI
   ↓
Axios API Request
   ↓
Express Route
   ↓
Authentication / Authorization
   ↓
Validation
   ↓
Controller
   ↓
Model
   ↓
MySQL
   ↓
JSON Response
   ↓
React UI
```

JWT is used for authentication and role-based access. Passwords are hashed using bcrypt before being stored in the database.

Authentication, authorization, and validation are handled through reusable middleware. Database operations are separated into models, while controllers handle the API logic.

Filtering and sorting are handled through a shared query builder.

A user can submit one rating for a store. If the same user rates that store again, the existing rating is updated.

## Future Improvements

- Add automated unit and integration tests
- Add pagination for larger datasets
- Add production deployment and CI/CD
