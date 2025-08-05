export interface URLProcessRequest {
  url: string;
  operation: 'canonical' | 'redirection' | 'all';
}

export interface URLProcessResponse {
  processed_url: string;
  original_url: string;
  operation: string;
}

export interface URLFormData {
  url: string;
  operation: 'canonical' | 'redirection' | 'all';
}

export interface URLFormErrors {
  url?: string;
  operation?: string;
} 