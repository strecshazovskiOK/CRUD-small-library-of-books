package services

import (
	"fmt"
	"net/url"
	"strings"

	"byfood-backend/models"
)

// URLService handles URL processing business logic
type URLService struct{}

// NewURLService creates a new URL service instance
func NewURLService() *URLService {
	return &URLService{}
}

// ProcessURL processes a URL according to the specified operation
func (s *URLService) ProcessURL(req models.URLProcessRequest) (*models.URLProcessResponse, error) {
	parsedURL, err := url.Parse(req.URL)
	if err != nil {
		return nil, fmt.Errorf("invalid URL: %v", err)
	}

	var processedURL string

	switch req.Operation {
	case "canonical":
		processedURL = s.applyCanonical(parsedURL)
	case "redirection":
		processedURL = s.applyRedirection(parsedURL)
	case "all":
		processedURL = s.applyAll(parsedURL)
	default:
		return nil, fmt.Errorf("unsupported operation: %s", req.Operation)
	}

	return &models.URLProcessResponse{
		ProcessedURL: processedURL,
		OriginalURL:  req.URL,
		Operation:    req.Operation,
	}, nil
}

// applyCanonical removes query parameters and trailing slashes
func (s *URLService) applyCanonical(u *url.URL) string {
	// Remove query parameters
	u.RawQuery = ""
	
	// Remove trailing slashes from path
	path := strings.TrimSuffix(u.Path, "/")
	if path == "" {
		path = "/"
	}
	u.Path = path
	
	return u.String()
}

// applyRedirection forces domain to www.byfood.com and lowercase path
func (s *URLService) applyRedirection(u *url.URL) string {
	// Force domain to www.byfood.com
	u.Host = "www.byfood.com"
	
	// Convert path to lowercase
	u.Path = strings.ToLower(u.Path)
	
	return u.String()
}

// applyAll applies both canonical and redirection operations
func (s *URLService) applyAll(u *url.URL) string {
	// First apply canonical
	canonicalURL := s.applyCanonical(u)
	
	// Parse the canonical URL and apply redirection
	parsedCanonical, _ := url.Parse(canonicalURL)
	return s.applyRedirection(parsedCanonical)
} 