/**
 * Determines whether a todo is overdue: it has a due date, that due date's
 * calendar day (local time) is earlier than the reference date's calendar
 * day, and the todo is not completed.
 *
 * @param {{ dueDate?: string|null, completed?: number|boolean }} todo
 * @param {Date} [referenceDate] - Defaults to now; injectable for testing.
 * @returns {boolean}
 */
export function isOverdue(todo, referenceDate = new Date()) {
  if (!todo || !todo.dueDate || todo.completed) {
    return false;
  }

  const dueDay = parseDateOnly(todo.dueDate);
  const referenceDay = toDateOnly(referenceDate);

  return dueDay < referenceDay;
}

// Parsed manually (rather than `new Date(dueDate)`) so a date-only string like
// "2025-12-25" is treated as a local calendar day, not shifted by UTC parsing.
function parseDateOnly(dueDate) {
  const [year, month, day] = dueDate.split('T')[0].split('-').map(Number);
  return new Date(year, month - 1, day);
}

function toDateOnly(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}
