package models

// URLProcessRequest represents the request structure for URL processing
type URLProcessRequest struct {
	URL       string `json:"url" validate:"required,url"`
	Operation string `json:"operation" validate:"required,oneof=canonical redirection all"`
}

// URLProcessResponse represents the response structure for URL processing
type URLProcessResponse struct {
	ProcessedURL string `json:"processed_url"`
	OriginalURL  string `json:"original_url"`
	Operation    string `json:"operation"`
}

// ErrorResponse represents error responses
type ErrorResponse struct {
	Error   string `json:"error"`
	Message string `json:"message"`
	Code    int    `json:"code"`
} 