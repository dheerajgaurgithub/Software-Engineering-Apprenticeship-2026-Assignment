import request from 'supertest';
import app from '../src/app.js';
import { setupTestEnv, cleanupTestEnv } from './setup.js';

describe('Expense Tracker API', () => {
  beforeEach(async () => {
    await setupTestEnv();
  });

  afterEach(async () => {
    await cleanupTestEnv();
  });

  describe('POST /api/expenses', () => {
    it('should create a new expense with valid data', async () => {
      const expenseData = {
        title: 'Groceries',
        amount: 500,
        category: 'Food',
        date: '2026-07-31'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.title).toBe(expenseData.title);
      expect(response.body.amount).toBe(expenseData.amount);
      expect(response.body.category).toBe(expenseData.category);
      expect(response.body.date).toBe(expenseData.date);
    });

    it('should return 400 when title is missing', async () => {
      const expenseData = {
        amount: 500,
        category: 'Food',
        date: '2026-07-31'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(400);

      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toContain('Title is required');
    });

    it('should return 400 when title is less than 3 characters', async () => {
      const expenseData = {
        title: 'ab',
        amount: 500,
        category: 'Food',
        date: '2026-07-31'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(400);

      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toContain('Title must be at least 3 characters long');
    });

    it('should return 400 when amount is missing', async () => {
      const expenseData = {
        title: 'Groceries',
        category: 'Food',
        date: '2026-07-31'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(400);

      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toContain('Amount is required');
    });

    it('should return 400 when amount is 0 or negative', async () => {
      const expenseData = {
        title: 'Groceries',
        amount: 0,
        category: 'Food',
        date: '2026-07-31'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(400);

      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toContain('Amount must be greater than 0');
    });

    it('should return 400 when category is missing', async () => {
      const expenseData = {
        title: 'Groceries',
        amount: 500,
        date: '2026-07-31'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(400);

      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toContain('Category is required');
    });

    it('should return 400 when date is missing', async () => {
      const expenseData = {
        title: 'Groceries',
        amount: 500,
        category: 'Food'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(400);

      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toContain('Date is required');
    });

    it('should return 400 when date is invalid', async () => {
      const expenseData = {
        title: 'Groceries',
        amount: 500,
        category: 'Food',
        date: 'invalid-date'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(400);

      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details).toContain('Date must be a valid ISO date format');
    });

    it('should return 400 with multiple validation errors', async () => {
      const expenseData = {
        title: 'ab',
        amount: -10,
        category: '',
        date: 'invalid'
      };

      const response = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(400);

      expect(response.body.error).toBe('Validation failed');
      expect(response.body.details.length).toBeGreaterThan(1);
    });
  });

  describe('GET /api/expenses', () => {
    it('should return empty array when no expenses exist', async () => {
      const response = await request(app)
        .get('/api/expenses')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should return all expenses', async () => {
      const expense1 = {
        title: 'Groceries',
        amount: 500,
        category: 'Food',
        date: '2026-07-31'
      };

      const expense2 = {
        title: 'Bus Ticket',
        amount: 50,
        category: 'Travel',
        date: '2026-08-01'
      };

      await request(app).post('/api/expenses').send(expense1).expect(201);
      await request(app).post('/api/expenses').send(expense2).expect(201);

      const response = await request(app)
        .get('/api/expenses')
        .expect(200);

      expect(response.body).toHaveLength(2);
      expect(response.body[0].title).toBe(expense1.title);
      expect(response.body[1].title).toBe(expense2.title);
    });

    it('should filter expenses by category', async () => {
      const expense1 = {
        title: 'Groceries',
        amount: 500,
        category: 'Food',
        date: '2026-07-31'
      };

      const expense2 = {
        title: 'Bus Ticket',
        amount: 50,
        category: 'Travel',
        date: '2026-08-01'
      };

      const expense3 = {
        title: 'Restaurant',
        amount: 300,
        category: 'Food',
        date: '2026-08-02'
      };

      await request(app).post('/api/expenses').send(expense1).expect(201);
      await request(app).post('/api/expenses').send(expense2).expect(201);
      await request(app).post('/api/expenses').send(expense3).expect(201);

      const response = await request(app)
        .get('/api/expenses?category=Food')
        .expect(200);

      expect(response.body).toHaveLength(2);
      expect(response.body.every(exp => exp.category === 'Food')).toBe(true);
    });

    it('should return empty array when category filter matches no expenses', async () => {
      const expense = {
        title: 'Groceries',
        amount: 500,
        category: 'Food',
        date: '2026-07-31'
      };

      await request(app).post('/api/expenses').send(expense).expect(201);

      const response = await request(app)
        .get('/api/expenses?category=Travel')
        .expect(200);

      expect(response.body).toEqual([]);
    });

    it('should be case-insensitive for category filter', async () => {
      const expense = {
        title: 'Groceries',
        amount: 500,
        category: 'Food',
        date: '2026-07-31'
      };

      await request(app).post('/api/expenses').send(expense).expect(201);

      const response = await request(app)
        .get('/api/expenses?category=food')
        .expect(200);

      expect(response.body).toHaveLength(1);
    });
  });

  describe('GET /api/expenses/summary', () => {
    it('should return zero totals when no expenses exist', async () => {
      const response = await request(app)
        .get('/api/expenses/summary')
        .expect(200);

      expect(response.body.total).toBe(0);
      expect(response.body.byCategory).toEqual({});
    });

    it('should calculate total and category breakdown', async () => {
      const expense1 = {
        title: 'Groceries',
        amount: 500,
        category: 'Food',
        date: '2026-07-31'
      };

      const expense2 = {
        title: 'Bus Ticket',
        amount: 50,
        category: 'Travel',
        date: '2026-08-01'
      };

      const expense3 = {
        title: 'Restaurant',
        amount: 300,
        category: 'Food',
        date: '2026-08-02'
      };

      await request(app).post('/api/expenses').send(expense1).expect(201);
      await request(app).post('/api/expenses').send(expense2).expect(201);
      await request(app).post('/api/expenses').send(expense3).expect(201);

      const response = await request(app)
        .get('/api/expenses/summary')
        .expect(200);

      expect(response.body.total).toBe(850);
      expect(response.body.byCategory.Food).toBe(800);
      expect(response.body.byCategory.Travel).toBe(50);
    });

    it('should handle decimal amounts correctly', async () => {
      const expense1 = {
        title: 'Coffee',
        amount: 4.50,
        category: 'Food',
        date: '2026-07-31'
      };

      const expense2 = {
        title: 'Sandwich',
        amount: 5.50,
        category: 'Food',
        date: '2026-08-01'
      };

      await request(app).post('/api/expenses').send(expense1).expect(201);
      await request(app).post('/api/expenses').send(expense2).expect(201);

      const response = await request(app)
        .get('/api/expenses/summary')
        .expect(200);

      expect(response.body.total).toBe(10);
      expect(response.body.byCategory.Food).toBe(10);
    });
  });

  describe('DELETE /api/expenses/:id', () => {
    it('should delete an existing expense', async () => {
      const expenseData = {
        title: 'Groceries',
        amount: 500,
        category: 'Food',
        date: '2026-07-31'
      };

      const createResponse = await request(app)
        .post('/api/expenses')
        .send(expenseData)
        .expect(201);

      const expenseId = createResponse.body.id;

      await request(app)
        .delete(`/api/expenses/${expenseId}`)
        .expect(204);

      const getResponse = await request(app)
        .get('/api/expenses')
        .expect(200);

      expect(getResponse.body).toHaveLength(0);
    });

    it('should return 404 when deleting non-existent expense', async () => {
      const nonExistentId = 'nonexistent123';

      const response = await request(app)
        .delete(`/api/expenses/${nonExistentId}`)
        .expect(404);

      expect(response.body.error).toBe('Expense not found');
    });

    it('should not affect other expenses when deleting one', async () => {
      const expense1 = {
        title: 'Groceries',
        amount: 500,
        category: 'Food',
        date: '2026-07-31'
      };

      const expense2 = {
        title: 'Bus Ticket',
        amount: 50,
        category: 'Travel',
        date: '2026-08-01'
      };

      const createResponse1 = await request(app)
        .post('/api/expenses')
        .send(expense1)
        .expect(201);

      await request(app).post('/api/expenses').send(expense2).expect(201);

      const expenseId = createResponse1.body.id;

      await request(app)
        .delete(`/api/expenses/${expenseId}`)
        .expect(204);

      const getResponse = await request(app)
        .get('/api/expenses')
        .expect(200);

      expect(getResponse.body).toHaveLength(1);
      expect(getResponse.body[0].title).toBe(expense2.title);
    });
  });
});
