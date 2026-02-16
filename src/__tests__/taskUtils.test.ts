import { describe, it, expect } from 'vitest';
import { formatDate, formatDateShort, isOverdue, getPriorityColor } from '../utils/taskUtils';

describe('Task Utils', () => {
  it('should format date correctly', () => {
    const today = new Date();
    const result = formatDate(today);
    expect(result).toBe('Today');
  });

  it('should format date short', () => {
    const date = new Date('2026-02-15');
    const result = formatDateShort(date);
    expect(result).toContain('Feb');
  });

  it('should detect overdue tasks', () => {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    expect(isOverdue(yesterday)).toBe(true);

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    expect(isOverdue(tomorrow)).toBe(false);
  });

  it('should return correct priority color', () => {
    expect(getPriorityColor('High')).toContain('red');
    expect(getPriorityColor('Medium')).toContain('yellow');
    expect(getPriorityColor('Low')).toContain('blue');
  });

  it('should handle null dates', () => {
    expect(formatDate(null)).toBe('No due date');
    expect(formatDateShort(null)).toBe('');
    expect(isOverdue(null)).toBe(false);
  });
});
