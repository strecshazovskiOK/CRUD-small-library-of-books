import { BookFormData, BookFormErrors } from '../types/book';
import { URLFormData, URLFormErrors } from '../types/url';

export const validateBookForm = (data: BookFormData): BookFormErrors => {
  const errors: BookFormErrors = {};

  // Title validation
  if (!data.title.trim()) {
    errors.title = 'Title is required';
  } else if (data.title.length > 255) {
    errors.title = 'Title must be less than 255 characters';
  }

  // Author validation
  if (!data.author.trim()) {
    errors.author = 'Author is required';
  } else if (data.author.length > 255) {
    errors.author = 'Author must be less than 255 characters';
  }

  // Year validation
  if (!data.year.trim()) {
    errors.year = 'Year is required';
  } else {
    const year = parseInt(data.year);
    if (isNaN(year)) {
      errors.year = 'Year must be a valid number';
    } else if (year < 1800 || year > 2024) {
      errors.year = 'Year must be between 1800 and 2024';
    }
  }

  return errors;
};

export const validateURLForm = (data: URLFormData): URLFormErrors => {
  const errors: URLFormErrors = {};

  // URL validation
  if (!data.url.trim()) {
    errors.url = 'URL is required';
  } else {
    try {
      new URL(data.url);
    } catch {
      errors.url = 'Please enter a valid URL';
    }
  }

  // Operation validation
  if (!data.operation) {
    errors.operation = 'Operation is required';
  } else if (!['canonical', 'redirection', 'all'].includes(data.operation)) {
    errors.operation = 'Invalid operation selected';
  }

  return errors;
};

export const hasErrors = (errors: BookFormErrors | URLFormErrors): boolean => {
  return Object.keys(errors).length > 0;
}; 