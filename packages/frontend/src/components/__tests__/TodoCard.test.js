import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoCard from '../TodoCard';

describe('TodoCard Component', () => {
  const mockTodo = {
    id: 1,
    title: 'Test Todo',
    dueDate: '2025-12-25',
    completed: 0,
    createdAt: '2025-11-01T00:00:00Z'
  };

  const mockHandlers = {
    onToggle: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render todo title and due date', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    expect(screen.getByText('Test Todo')).toBeInTheDocument();
    expect(screen.getByText(/December 25, 2025/)).toBeInTheDocument();
  });

  it('should render unchecked checkbox when todo is incomplete', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('should render checked checkbox when todo is complete', () => {
    const completedTodo = { ...mockTodo, completed: 1 };
    render(<TodoCard todo={completedTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('should call onToggle when checkbox is clicked', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(mockHandlers.onToggle).toHaveBeenCalledWith(mockTodo.id);
  });

  it('should show edit button', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const editButton = screen.getByLabelText(/Edit/);
    expect(editButton).toBeInTheDocument();
  });

  it('should show delete button', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const deleteButton = screen.getByLabelText(/Delete/);
    expect(deleteButton).toBeInTheDocument();
  });

  it('should call onDelete when delete button is clicked and confirmed', () => {
    window.confirm = jest.fn(() => true);
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const deleteButton = screen.getByLabelText(/Delete/);
    fireEvent.click(deleteButton);
    
    expect(mockHandlers.onDelete).toHaveBeenCalledWith(mockTodo.id);
  });

  it('should enter edit mode when edit button is clicked', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);
    
    const editButton = screen.getByLabelText(/Edit/);
    fireEvent.click(editButton);
    
    expect(screen.getByDisplayValue('Test Todo')).toBeInTheDocument();
  });

  it('should apply completed class when todo is completed', () => {
    const completedTodo = { ...mockTodo, completed: 1 };
    const { container } = render(<TodoCard todo={completedTodo} {...mockHandlers} isLoading={false} />);
    
    const card = container.querySelector('.todo-card');
    expect(card).toHaveClass('completed');
  });

  it('should not render due date when dueDate is null', () => {
    const todoNoDate = { ...mockTodo, dueDate: null };
    render(<TodoCard todo={todoNoDate} {...mockHandlers} isLoading={false} />);
    
    expect(screen.queryByText(/Due:/)).not.toBeInTheDocument();
  });
});

describe('TodoCard overdue indicator', () => {
  const mockTodo = {
    id: 1,
    title: 'Test Todo',
    dueDate: '2026-08-10',
    completed: 0,
    createdAt: '2025-11-01T00:00:00Z'
  };

  const mockHandlers = {
    onToggle: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn()
  };

  // Fixed "today" so past/today/future assertions don't depend on the real clock
  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 7, 11)); // 2026-08-11
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('shows the Overdue label and danger-colored due date for an incomplete past-due todo', () => {
    render(<TodoCard todo={mockTodo} {...mockHandlers} isLoading={false} />);

    expect(screen.getByText('(Overdue)')).toBeInTheDocument();
    expect(screen.getByText(/Due:/)).toHaveClass('overdue');
  });

  it('does not show the overdue indicator for a completed past-due todo', () => {
    const completedTodo = { ...mockTodo, completed: 1 };
    render(<TodoCard todo={completedTodo} {...mockHandlers} isLoading={false} />);

    expect(screen.queryByText('(Overdue)')).not.toBeInTheDocument();
  });

  it('does not show the overdue indicator for a todo due today or in the future', () => {
    const dueToday = { ...mockTodo, dueDate: '2026-08-11' };
    const { rerender } = render(<TodoCard todo={dueToday} {...mockHandlers} isLoading={false} />);
    expect(screen.queryByText('(Overdue)')).not.toBeInTheDocument();

    const dueFuture = { ...mockTodo, dueDate: '2026-08-12' };
    rerender(<TodoCard todo={dueFuture} {...mockHandlers} isLoading={false} />);
    expect(screen.queryByText('(Overdue)')).not.toBeInTheDocument();
  });

  it('does not show the overdue indicator when no due date is set', () => {
    const todoNoDate = { ...mockTodo, dueDate: null };
    render(<TodoCard todo={todoNoDate} {...mockHandlers} isLoading={false} />);

    expect(screen.queryByText('(Overdue)')).not.toBeInTheDocument();
  });
});

describe('TodoCard overdue indicator updates after edits', () => {
  const mockHandlers = {
    onToggle: jest.fn(),
    onEdit: jest.fn(),
    onDelete: jest.fn()
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    jest.setSystemTime(new Date(2026, 7, 11)); // 2026-08-11
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('removes the overdue indicator immediately when the due date is edited to the future', () => {
    const overdueTodo = { id: 1, title: 'Test Todo', dueDate: '2026-08-10', completed: 0 };
    const { rerender } = render(<TodoCard todo={overdueTodo} {...mockHandlers} isLoading={false} />);
    expect(screen.getByText('(Overdue)')).toBeInTheDocument();

    rerender(<TodoCard todo={{ ...overdueTodo, dueDate: '2026-08-12' }} {...mockHandlers} isLoading={false} />);
    expect(screen.queryByText('(Overdue)')).not.toBeInTheDocument();
  });

  it('shows the overdue indicator immediately when the due date is edited to the past', () => {
    const futureTodo = { id: 1, title: 'Test Todo', dueDate: '2026-08-12', completed: 0 };
    const { rerender } = render(<TodoCard todo={futureTodo} {...mockHandlers} isLoading={false} />);
    expect(screen.queryByText('(Overdue)')).not.toBeInTheDocument();

    rerender(<TodoCard todo={{ ...futureTodo, dueDate: '2026-08-10' }} {...mockHandlers} isLoading={false} />);
    expect(screen.getByText('(Overdue)')).toBeInTheDocument();
  });

  it('removes the overdue indicator immediately when marked complete', () => {
    const overdueTodo = { id: 1, title: 'Test Todo', dueDate: '2026-08-10', completed: 0 };
    const { rerender } = render(<TodoCard todo={overdueTodo} {...mockHandlers} isLoading={false} />);
    expect(screen.getByText('(Overdue)')).toBeInTheDocument();

    rerender(<TodoCard todo={{ ...overdueTodo, completed: 1 }} {...mockHandlers} isLoading={false} />);
    expect(screen.queryByText('(Overdue)')).not.toBeInTheDocument();
  });

  it('shows the overdue indicator again when marked incomplete', () => {
    const completedOverdueTodo = { id: 1, title: 'Test Todo', dueDate: '2026-08-10', completed: 1 };
    const { rerender } = render(<TodoCard todo={completedOverdueTodo} {...mockHandlers} isLoading={false} />);
    expect(screen.queryByText('(Overdue)')).not.toBeInTheDocument();

    rerender(<TodoCard todo={{ ...completedOverdueTodo, completed: 0 }} {...mockHandlers} isLoading={false} />);
    expect(screen.getByText('(Overdue)')).toBeInTheDocument();
  });
});
