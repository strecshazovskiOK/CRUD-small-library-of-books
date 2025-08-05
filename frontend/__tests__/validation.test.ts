import { validateBookForm, validateURLForm, hasErrors } from '../utils/validation';

describe('Validation Utils', () => {
  describe('validateBookForm', () => {
    it('should return no errors for valid book data', () => {
      const validData = {
        title: 'Test Book',
        author: 'Test Author',
        year: '2023',
      };

      const errors = validateBookForm(validData);
      expect(hasErrors(errors)).toBe(false);
    });

    it('should return error for empty title', () => {
      const invalidData = {
        title: '',
        author: 'Test Author',
        year: '2023',
      };

      const errors = validateBookForm(invalidData);
      expect(errors.title).toBe('Title is required');
    });

    it('should return error for empty author', () => {
      const invalidData = {
        title: 'Test Book',
        author: '',
        year: '2023',
      };

      const errors = validateBookForm(invalidData);
      expect(errors.author).toBe('Author is required');
    });

    it('should return error for empty year', () => {
      const invalidData = {
        title: 'Test Book',
        author: 'Test Author',
        year: '',
      };

      const errors = validateBookForm(invalidData);
      expect(errors.year).toBe('Year is required');
    });

    it('should return error for invalid year', () => {
      const invalidData = {
        title: 'Test Book',
        author: 'Test Author',
        year: 'invalid',
      };

      const errors = validateBookForm(invalidData);
      expect(errors.year).toBe('Year must be a valid number');
    });

    it('should return error for year out of range', () => {
      const invalidData = {
        title: 'Test Book',
        author: 'Test Author',
        year: '1799',
      };

      const errors = validateBookForm(invalidData);
      expect(errors.year).toBe('Year must be between 1800 and 2024');
    });
  });

  describe('validateURLForm', () => {
    it('should return no errors for valid URL data', () => {
      const validData = {
        url: 'https://example.com',
        operation: 'canonical' as const,
      };

      const errors = validateURLForm(validData);
      expect(hasErrors(errors)).toBe(false);
    });

    it('should return error for empty URL', () => {
      const invalidData = {
        url: '',
        operation: 'canonical' as const,
      };

      const errors = validateURLForm(invalidData);
      expect(errors.url).toBe('URL is required');
    });

    it('should return error for invalid URL', () => {
      const invalidData = {
        url: 'not-a-valid-url',
        operation: 'canonical' as const,
      };

      const errors = validateURLForm(invalidData);
      expect(errors.url).toBe('Please enter a valid URL');
    });

    it('should return error for empty operation', () => {
      const invalidData = {
        url: 'https://example.com',
        operation: '' as any,
      };

      const errors = validateURLForm(invalidData);
      expect(errors.operation).toBe('Operation is required');
    });

    it('should return error for invalid operation', () => {
      const invalidData = {
        url: 'https://example.com',
        operation: 'invalid' as any,
      };

      const errors = validateURLForm(invalidData);
      expect(errors.operation).toBe('Invalid operation selected');
    });
  });

  describe('hasErrors', () => {
    it('should return true when there are errors', () => {
      const errors = { title: 'Title is required' };
      expect(hasErrors(errors)).toBe(true);
    });

    it('should return false when there are no errors', () => {
      const errors = {};
      expect(hasErrors(errors)).toBe(false);
    });
  });
}); 