export function validateExpense(req, res, next) {
  const { title, amount, category, date } = req.body;
  const errors = [];

  if (!title) {
    errors.push('Title is required');
  } else if (title.length < 3) {
    errors.push('Title must be at least 3 characters long');
  }

  if (amount === undefined || amount === null || amount === '') {
    errors.push('Amount is required');
  } else if (isNaN(amount) || parseFloat(amount) <= 0) {
    errors.push('Amount must be greater than 0');
  }

  if (!category) {
    errors.push('Category is required');
  }

  if (!date) {
    errors.push('Date is required');
  } else {
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      errors.push('Date must be a valid ISO date format');
    }
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
}
