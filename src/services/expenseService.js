import { readExpenses, writeExpenses, generateId } from '../utils/fileHelper.js';

export async function addExpense(expenseData) {
  const expenses = await readExpenses();
  const newExpense = {
    id: generateId(),
    ...expenseData,
    amount: parseFloat(expenseData.amount)
  };
  expenses.push(newExpense);
  await writeExpenses(expenses);
  return newExpense;
}

export async function getAllExpenses(category = null) {
  const expenses = await readExpenses();
  if (category) {
    return expenses.filter(exp => exp.category.toLowerCase() === category.toLowerCase());
  }
  return expenses;
}

export async function getExpenseById(id) {
  const expenses = await readExpenses();
  return expenses.find(exp => exp.id === id);
}

export async function deleteExpense(id) {
  const expenses = await readExpenses();
  const index = expenses.findIndex(exp => exp.id === id);
  if (index === -1) {
    return null;
  }
  expenses.splice(index, 1);
  await writeExpenses(expenses);
  return true;
}

export async function getExpenseSummary() {
  const expenses = await readExpenses();
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  
  const byCategory = expenses.reduce((acc, exp) => {
    const category = exp.category;
    acc[category] = (acc[category] || 0) + exp.amount;
    return acc;
  }, {});
  
  return {
    total,
    byCategory
  };
}
