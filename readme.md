# Personal Finance Tracker API

A backend REST API built with Node.js, Express.js, and PostgreSQL for tracking personal expenses.

## Description

Users can create an account and manage their expenses in different categories. The API supports user authentication, expense management, category-based expense tracking, pagination, and sorting.

## Features

- User Registration
- User Login
- JWT Authentication
- Cookie-Based Authentication
- Create New Expenses
- View Expenses
- Update Existing Expenses
- Delete Expenses
- Expense Categories
- Total Expense Calculation
- Category-wise Expense Summary
- Pagination
- Sorting

## Tech Stack

<p>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white" />
  <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white" />
  <img src="https://img.shields.io/badge/dotenv-ECD53F?style=for-the-badge&logo=dotenv&logoColor=black" />
</p>

## Project Structure

```text
server.js
src/
├── app.js
├── controllers/ 
├── middleware/
├── routes/
├── config/
└── services/
```

## Installation

1. Clone the repository

```bash
git clone https://github.com/lavishlohiya/personal-finance-tracker.git
```

2. Move to the project folder

```bash
cd personal-finance-tracker
```

3. Install dependencies

```bash
npm install
```

4. Create a `.env` file in the root folder.

5. Add the required environment variables.

## Environment Variables

```env
DB_PORT=
DB_HOST=
DB_NAME=
DB_DATABASE=
DB_USER=
DB_PASSWORD=
JWT_SECRET=
```

## Running the Application

### Development Mode

Runs the server with automatic restart when files change.

```bash
npm run dev
```

### Production Mode

Runs the server normally without automatic restart.

```bash
npm start
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|----------|----------|----------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login a user |

### Expense Management

| Method | Endpoint | Description |
|----------|----------|----------|
| POST | /api/expense/create | Create a new expense |
| GET | /api/expense | Get all expenses |
| PATCH | /api/expense/update/:id | Update an expense |
| DELETE | /api/expense/delete/:id | Delete an expense |

### Expense Analytics

| Method | Endpoint | Description |
|----------|----------|----------|
| GET | /api/expense/total | Get total expenses |
| GET | /api/expense/category-total | Get total expense for each category |
| POST | /api/expense/category | Get expenses of a specific category |

## Pagination

Example:

```http
GET /api/expense?page=1&limit=10
```

Default values:

```text
page = 1
limit = 10
```

## Sorting

Example:

```http
GET /api/expense?sortBy=amount&order=desc
```

Available fields:

```text
amount
title
created_at
```

Available orders:

```text
asc
desc
```

## Authentication

Protected routes require a valid JWT token. The token is stored in an HTTP-only cookie after login.

## Future Improvements

- Filter expenses by date range
- Search expenses by title
- Monthly expense reports
- User profile management
- Export expenses to CSV
- Dashboard analytics

## License

This project is licensed under the MIT License.

## Author

Lavish Lohiya
