import express from 'express';
import * as expenseController from '../controllers/expenseController.js';
import { validateExpense } from '../middleware/validateExpense.js';

const router = express.Router();

router.post('/expenses', validateExpense, expenseController.createExpense);
router.get('/expenses', expenseController.getExpenses);
router.get('/expenses/summary', expenseController.getSummary);
router.delete('/expenses/:id', expenseController.deleteExpense);

export default router;
