package tests

import (
	"testing"

	"byfood-backend/models"
	"byfood-backend/services"
)

func TestURLService(t *testing.T) {
	urlService := services.NewURLService()

	t.Run("ProcessURL_Canonical", func(t *testing.T) {
		req := models.URLProcessRequest{
			URL:       "https://example.com/path/?query=value",
			Operation: "canonical",
		}

		response, err := urlService.ProcessURL(req)
		if err != nil {
			t.Errorf("Expected no error, got %v", err)
		}

		expected := "https://example.com/path"
		if response.ProcessedURL != expected {
			t.Errorf("Expected %s, got %s", expected, response.ProcessedURL)
		}
	})

	t.Run("ProcessURL_Redirection", func(t *testing.T) {
		req := models.URLProcessRequest{
			URL:       "https://BYFOOD.com/Food-EXPeriences",
			Operation: "redirection",
		}

		response, err := urlService.ProcessURL(req)
		if err != nil {
			t.Errorf("Expected no error, got %v", err)
		}

		expected := "https://www.byfood.com/food-experiences"
		if response.ProcessedURL != expected {
			t.Errorf("Expected %s, got %s", expected, response.ProcessedURL)
		}
	})

	t.Run("ProcessURL_All", func(t *testing.T) {
		req := models.URLProcessRequest{
			URL:       "https://BYFOOD.com/food-EXPeriences?query=abc/",
			Operation: "all",
		}

		response, err := urlService.ProcessURL(req)
		if err != nil {
			t.Errorf("Expected no error, got %v", err)
		}

		expected := "https://www.byfood.com/food-experiences"
		if response.ProcessedURL != expected {
			t.Errorf("Expected %s, got %s", expected, response.ProcessedURL)
		}
	})

	t.Run("ProcessURL_InvalidOperation", func(t *testing.T) {
		req := models.URLProcessRequest{
			URL:       "https://example.com",
			Operation: "invalid",
		}

		_, err := urlService.ProcessURL(req)
		if err == nil {
			t.Error("Expected error for invalid operation")
		}
	})

	t.Run("ProcessURL_InvalidURL", func(t *testing.T) {
		req := models.URLProcessRequest{
			URL:       "not-a-valid-url",
			Operation: "canonical",
		}

		_, err := urlService.ProcessURL(req)
		if err == nil {
			t.Error("Expected error for invalid URL")
		}
	})

	t.Run("ProcessURL_EmptyPath", func(t *testing.T) {
		req := models.URLProcessRequest{
			URL:       "https://example.com/",
			Operation: "canonical",
		}

		response, err := urlService.ProcessURL(req)
		if err != nil {
			t.Errorf("Expected no error, got %v", err)
		}

		expected := "https://example.com/"
		if response.ProcessedURL != expected {
			t.Errorf("Expected %s, got %s", expected, response.ProcessedURL)
		}
	})

	t.Run("ProcessURL_ComplexPath", func(t *testing.T) {
		req := models.URLProcessRequest{
			URL:       "https://BYFOOD.com/Food-EXPeriences/TOKYO?query=abc&sort=price/",
			Operation: "all",
		}

		response, err := urlService.ProcessURL(req)
		if err != nil {
			t.Errorf("Expected no error, got %v", err)
		}

		expected := "https://www.byfood.com/food-experiences/tokyo"
		if response.ProcessedURL != expected {
			t.Errorf("Expected %s, got %s", expected, response.ProcessedURL)
		}
	})
} 