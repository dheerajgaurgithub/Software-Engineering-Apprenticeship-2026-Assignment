# Smart Expense Tracker API

A REST API for tracking daily expenses with category filtering and summary calculations. Built with Node.js and Express.js, this API provides a simple way to manage personal expenses with proper validation and error handling.

## Features

- **Add Expenses**: Create new expense records with title, amount, category, and date
- **View All Expenses**: Retrieve all expenses or filter by category
- **Expense Summary**: Calculate total expenses and breakdown by category
- **Delete Expenses**: Remove expense records by ID
- **Validation**: Comprehensive input validation with meaningful error messages
- **Swagger Documentation**: Interactive API documentation
- **Testing**: Full test coverage with Jest and Supertest

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Data Storage**: Local JSON file
- **Documentation**: Swagger/OpenAPI (swagger-ui-express, yamljs)
- **Testing**: Jest, Supertest
- **Module System**: ES Modules

## Installation

1. Clone the repository or download the source code

2. Install dependencies:
```bash
npm install
```

## Running the Server

### Development Mode
```bash
npm run dev
```
The server will start on port 3000 and automatically restart on file changes.

### Production Mode
```bash
npm start
```
The server will start on port 3000 (or the port specified in PORT environment variable).

The API will be available at `http://localhost:3000`
Swagger documentation will be available at `http://localhost:3000/api-docs`

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm run test:watch
```

### Run tests with coverage report
```bash
npm run test:coverage
```

The test suite covers all endpoints and validation rules with over 80% code coverage.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/expenses` | Add a new expense |
| GET | `/api/expenses` | Get all expenses (optional category filter) |
| GET | `/api/expenses/summary` | Get expense summary |
| DELETE | `/api/expenses/:id` | Delete an expense |

## Example Requests and Responses

### Add Expense

**Request:**
```bash
POST /api/expenses
Content-Type: application/json

{
  "title": "Groceries",
  "amount": 500,
  "category": "Food",
  "date": "2026-07-31"
}
```

**Response (201 Created):**
```json
{
  "id": "l1a2b3c4d5e6f7g8h9i0j1",
  "title": "Groceries",
  "amount": 500,
  "category": "Food",
  "date": "2026-07-31"
}
```

### Get All Expenses

**Request:**
```bash
GET /api/expenses
```

**Response (200 OK):**
```json
[
  {
    "id": "l1a2b3c4d5e6f7g8h9i0j1",
    "title": "Groceries",
    "amount": 500,
    "category": "Food",
    "date": "2026-07-31"
  },
  {
    "id": "m2n3o4p5q6r7s8t9u0v1w2",
    "title": "Bus Ticket",
    "amount": 50,
    "category": "Travel",
    "date": "2026-08-01"
  }
]
```

### Filter By Category

**Request:**
```bash
GET /api/expenses?category=Food
```

**Response (200 OK):**
```json
[
  {
    "id": "l1a2b3c4d5e6f7g8h9i0j1",
    "title": "Groceries",
    "amount": 500,
    "category": "Food",
    "date": "2026-07-31"
  }
]
```

### Get Expense Summary

**Request:**
```bash
GET /api/expenses/summary
```

**Response (200 OK):**
```json
{
  "total": 550,
  "byCategory": {
    "Food": 500,
    "Travel": 50
  }
}
```

### Delete Expense

**Request:**
```bash
DELETE /api/expenses/l1a2b3c4d5e6f7g8h9i0j1
```

**Response (204 No Content)**

### Validation Error Example

**Request:**
```bash
POST /api/expenses
Content-Type: application/json

{
  "title": "ab",
  "amount": -10,
  "category": "",
  "date": "invalid"
}
```

**Response (400 Bad Request):**
```json
{
  "error": "Validation failed",
  "details": [
    "Title must be at least 3 characters long",
    "Amount must be greater than 0",
    "Category is required",
    "Date must be a valid ISO date format"
  ]
}
```

## Swagger Documentation Usage

The API includes interactive Swagger documentation. After starting the server:

1. Navigate to `http://localhost:3000/api-docs` in your browser
2. You'll see the Swagger UI with all available endpoints
3. Click on any endpoint to expand it and see details
4. Use the "Try it out" button to test endpoints directly from the documentation

The Swagger documentation includes:
- Request/response schemas
- Required parameters
- Validation rules
- Example requests and responses
- HTTP status codes

## Validation Rules

The API validates all expense data before processing:

- **title**: Required, minimum 3 characters
- **amount**: Required, must be greater than 0
- **category**: Required
- **date**: Required, must be valid ISO date format (YYYY-MM-DD)

All validation errors return a 400 status code with detailed error messages.

## Project Structure

```
smart-expense-tracker/
├── README.md
├── AI_NOTES.md
├── package.json
├── swagger.yaml
├── src/
│   ├── app.js                 # Express app configuration
│   ├── server.js              # Server entry point
│   ├── routes/
│   │   └── expenseRoutes.js   # API route definitions
│   ├── controllers/
│   │   └── expenseController.js  # Request handlers
│   ├── services/
│   │   └── expenseService.js  # Business logic
│   ├── middleware/
│   │   ├── validateExpense.js # Input validation
│   │   └── errorHandler.js    # Error handling
│   ├── utils/
│   │   └── fileHelper.js      # File operations
│   └── data/
│       └── expenses.json      # Data storage
└── tests/
    ├── setup.js               # Test setup utilities
    └── expense.test.js        # Test suite
```

## Architecture

The project follows a clean architecture pattern:

- **Routes**: Define API endpoints and map them to controllers
- **Controllers**: Handle HTTP requests and responses
- **Services**: Contain business logic and data operations
- **Middleware**: Handle cross-cutting concerns (validation, error handling)
- **Utils**: Helper functions for common operations
- **Data**: Simple JSON file-based storage

This separation of concerns makes the code maintainable and testable.

## Error Handling

The API includes comprehensive error handling:

- **400 Bad Request**: Validation errors
- **404 Not Found**: Resource not found (e.g., deleting non-existent expense)
- **500 Internal Server Error**: Unexpected server errors

All error responses include a descriptive error message.

## Testing

The project includes comprehensive tests using Jest and Supertest:

- Test setup and teardown for isolated test environments
- Tests for all CRUD operations
- Validation tests for all error scenarios
- Edge case testing (empty data, invalid IDs, etc.)
- Coverage threshold set to 80%

Run `npm run test:coverage` to see the detailed coverage report.

## License

ISC
