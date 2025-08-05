package controllers

import (
	"log"

	"byfood-backend/models"
	"byfood-backend/services"

	"github.com/gofiber/fiber/v2"
)

// URLController handles HTTP requests related to URL processing
type URLController struct {
	urlService *services.URLService
}

// NewURLController creates a new URL controller instance
func NewURLController() *URLController {
	return &URLController{
		urlService: services.NewURLService(),
	}
}

// ProcessURL handles POST /process-url request
func (c *URLController) ProcessURL(ctx *fiber.Ctx) error {
	log.Printf("POST /process-url - Request from %s", ctx.IP())

	var req models.URLProcessRequest
	if err := ctx.BodyParser(&req); err != nil {
		log.Printf("Error parsing request body: %v", err)
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Invalid request body",
			Code:    fiber.StatusBadRequest,
		})
	}

	// Validate required fields
	if req.URL == "" {
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "URL is required",
			Code:    fiber.StatusBadRequest,
		})
	}

	if req.Operation == "" {
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Operation is required",
			Code:    fiber.StatusBadRequest,
		})
	}

	// Validate operation type
	validOperations := map[string]bool{
		"canonical":   true,
		"redirection": true,
		"all":         true,
	}

	if !validOperations[req.Operation] {
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Operation must be one of: canonical, redirection, all",
			Code:    fiber.StatusBadRequest,
		})
	}

	response, err := c.urlService.ProcessURL(req)
	if err != nil {
		log.Printf("Error processing URL: %v", err)
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: err.Error(),
			Code:    fiber.StatusBadRequest,
		})
	}

	log.Printf("POST /process-url - Success, processed URL: %s", response.ProcessedURL)
	return ctx.JSON(response)
} 