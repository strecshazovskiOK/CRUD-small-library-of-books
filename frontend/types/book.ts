export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
  created_at: string;
  updated_at: string;
}

export interface BookRequest {
  title: string;
  author: string;
  year: number;
}

export interface BookFormData {
  title: string;
  author: string;
  year: string;
}

export interface BookFormErrors {
  title?: string;
  author?: string;
  year?: string;
} 