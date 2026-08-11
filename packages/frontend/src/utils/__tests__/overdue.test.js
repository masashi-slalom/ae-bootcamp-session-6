import { isOverdue } from '../overdue';

describe('isOverdue', () => {
  const referenceDate = new Date(2026, 7, 11); // 2026-08-11 (local)

  it('returns true for an incomplete todo with a past due date', () => {
    const todo = { dueDate: '2026-08-10', completed: 0 };
    expect(isOverdue(todo, referenceDate)).toBe(true);
  });

  it('returns false for a completed todo with a past due date', () => {
    const todo = { dueDate: '2026-08-10', completed: 1 };
    expect(isOverdue(todo, referenceDate)).toBe(false);
  });

  it('returns false for an incomplete todo due today', () => {
    const todo = { dueDate: '2026-08-11', completed: 0 };
    expect(isOverdue(todo, referenceDate)).toBe(false);
  });

  it('returns false for an incomplete todo with a future due date', () => {
    const todo = { dueDate: '2026-08-12', completed: 0 };
    expect(isOverdue(todo, referenceDate)).toBe(false);
  });

  it('returns false for a todo with no due date set', () => {
    const todo = { dueDate: null, completed: 0 };
    expect(isOverdue(todo, referenceDate)).toBe(false);
  });
});
