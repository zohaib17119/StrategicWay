import { describe, it, expect } from 'vitest';
import { generateUniqueId } from '../uniqueId';

describe('generateUniqueId', () => {
  it('should generate an id of the specified length', () => {
    const id = generateUniqueId(12);
    expect(id).toHaveLength(12);
  });

  it('should generate URL-safe ids (only alphanumeric, "-", and "_")', () => {
    const id = generateUniqueId(16);
    expect(id).toMatch(/^[A-Za-z0-9\-_]+$/);
  });

  it('should generate different ids on multiple calls', () => {
    const id1 = generateUniqueId(12);
    const id2 = generateUniqueId(12);
    expect(id1).not.toEqual(id2);
  });
});
