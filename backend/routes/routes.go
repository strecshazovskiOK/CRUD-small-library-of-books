package routes

import (
	"byfood-backend/controllers"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/swagger"
)

// SetupRoutes configures all the routes for the application
func SetupRoutes(app *fiber.App) {
	// Initialize controllers
	bookController := controllers.NewBookController()
	urlController := controllers.NewURLController()

	// Swagger documentation
	app.Get("/swagger/*", swagger.HandlerDefault)

	// API routes
	api := app.Group("/api")

	// Book routes
	books := api.Group("/books")
	books.Get("/", bookController.GetAllBooks)
	books.Post("/", bookController.CreateBook)
	books.Get("/:id", bookController.GetBookByID)
	books.Put("/:id", bookController.UpdateBook)
	books.Delete("/:id", bookController.DeleteBook)

	// URL processing route
	api.Post("/process-url", urlController.ProcessURL)

	// Health check
	app.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"status":  "ok",
			"message": "ByFood API is running",
		})
	})

	// Root endpoint
	app.Get("/", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"message": "ByFood Fullstack CRUD & URL Processing API",
			"version": "1.0.0",
			"docs":    "/swagger/",
		})
	})
} 