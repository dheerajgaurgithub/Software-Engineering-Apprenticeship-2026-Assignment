import * as expenseService from '../services/expenseService.js';

export async function createExpense(req, res) {
  try {
    const expense = await expenseService.addExpense(req.body);
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create expense' });
  }
}

export async function getExpenses(req, res) {
  try {
    const { category } = req.query;
    const expenses = await expenseService.getAllExpenses(category);
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve expenses' });
  }
}

export async function getSummary(req, res) {
  try {
    const summary = await expenseService.getExpenseSummary();
    res.status(200).json(summary);
  } catch (error) {
    res.status(500).json({ error: 'Failed to calculate summary' });
  }
}

export async function deleteExpense(req, res) {
  try {
    const { id } = req.params;
    const deleted = await expenseService.deleteExpense(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete expense' });
  }
}
