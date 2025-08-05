package controllers

import (
	"log"
	"strconv"

	"byfood-backend/models"
	"byfood-backend/services"

	"github.com/gofiber/fiber/v2"
)

// BookController handles HTTP requests related to books
type BookController struct {
	bookService *services.BookService
}

// NewBookController creates a new book controller instance
func NewBookController() *BookController {
	return &BookController{
		bookService: services.NewBookService(),
	}
}

// GetAllBooks handles GET /books request
func (c *BookController) GetAllBooks(ctx *fiber.Ctx) error {
	log.Printf("GET /books - Request from %s", ctx.IP())

	books, err := c.bookService.GetAllBooks()
	if err != nil {
		log.Printf("Error getting books: %v", err)
		return ctx.Status(fiber.StatusInternalServerError).JSON(models.ErrorResponse{
			Error:   "Internal Server Error",
			Message: "Failed to retrieve books",
			Code:    fiber.StatusInternalServerError,
		})
	}

	log.Printf("GET /books - Success, returned %d books", len(books))
	return ctx.JSON(books)
}

// GetBookByID handles GET /books/{id} request
func (c *BookController) GetBookByID(ctx *fiber.Ctx) error {
	idStr := ctx.Params("id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		log.Printf("Invalid book ID: %s", idStr)
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Invalid book ID",
			Code:    fiber.StatusBadRequest,
		})
	}

	log.Printf("GET /books/%d - Request from %s", id, ctx.IP())

	book, err := c.bookService.GetBookByID(uint(id))
	if err != nil {
		log.Printf("Error getting book %d: %v", id, err)
		return ctx.Status(fiber.StatusNotFound).JSON(models.ErrorResponse{
			Error:   "Not Found",
			Message: "Book not found",
			Code:    fiber.StatusNotFound,
		})
	}

	log.Printf("GET /books/%d - Success", id)
	return ctx.JSON(book)
}

// CreateBook handles POST /books request
func (c *BookController) CreateBook(ctx *fiber.Ctx) error {
	log.Printf("POST /books - Request from %s", ctx.IP())

	var bookReq models.BookRequest
	if err := ctx.BodyParser(&bookReq); err != nil {
		log.Printf("Error parsing request body: %v", err)
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Invalid request body",
			Code:    fiber.StatusBadRequest,
		})
	}

	// Validate required fields
	if bookReq.Title == "" || bookReq.Author == "" || bookReq.Year == 0 {
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Title, author, and year are required",
			Code:    fiber.StatusBadRequest,
		})
	}

	// Validate year range
	if bookReq.Year < 1800 || bookReq.Year > 2024 {
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Year must be between 1800 and 2024",
			Code:    fiber.StatusBadRequest,
		})
	}

	book, err := c.bookService.CreateBook(bookReq)
	if err != nil {
		log.Printf("Error creating book: %v", err)
		return ctx.Status(fiber.StatusInternalServerError).JSON(models.ErrorResponse{
			Error:   "Internal Server Error",
			Message: "Failed to create book",
			Code:    fiber.StatusInternalServerError,
		})
	}

	log.Printf("POST /books - Success, created book ID %d", book.ID)
	return ctx.Status(fiber.StatusCreated).JSON(book)
}

// UpdateBook handles PUT /books/{id} request
func (c *BookController) UpdateBook(ctx *fiber.Ctx) error {
	idStr := ctx.Params("id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		log.Printf("Invalid book ID: %s", idStr)
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Invalid book ID",
			Code:    fiber.StatusBadRequest,
		})
	}

	log.Printf("PUT /books/%d - Request from %s", id, ctx.IP())

	var bookReq models.BookRequest
	if err := ctx.BodyParser(&bookReq); err != nil {
		log.Printf("Error parsing request body: %v", err)
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Invalid request body",
			Code:    fiber.StatusBadRequest,
		})
	}

	// Validate required fields
	if bookReq.Title == "" || bookReq.Author == "" || bookReq.Year == 0 {
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Title, author, and year are required",
			Code:    fiber.StatusBadRequest,
		})
	}

	// Validate year range
	if bookReq.Year < 1800 || bookReq.Year > 2024 {
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Year must be between 1800 and 2024",
			Code:    fiber.StatusBadRequest,
		})
	}

	book, err := c.bookService.UpdateBook(uint(id), bookReq)
	if err != nil {
		log.Printf("Error updating book %d: %v", id, err)
		if err.Error() == "book not found" {
			return ctx.Status(fiber.StatusNotFound).JSON(models.ErrorResponse{
				Error:   "Not Found",
				Message: "Book not found",
				Code:    fiber.StatusNotFound,
			})
		}
		return ctx.Status(fiber.StatusInternalServerError).JSON(models.ErrorResponse{
			Error:   "Internal Server Error",
			Message: "Failed to update book",
			Code:    fiber.StatusInternalServerError,
		})
	}

	log.Printf("PUT /books/%d - Success", id)
	return ctx.JSON(book)
}

// DeleteBook handles DELETE /books/{id} request
func (c *BookController) DeleteBook(ctx *fiber.Ctx) error {
	idStr := ctx.Params("id")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		log.Printf("Invalid book ID: %s", idStr)
		return ctx.Status(fiber.StatusBadRequest).JSON(models.ErrorResponse{
			Error:   "Bad Request",
			Message: "Invalid book ID",
			Code:    fiber.StatusBadRequest,
		})
	}

	log.Printf("DELETE /books/%d - Request from %s", id, ctx.IP())

	err = c.bookService.DeleteBook(uint(id))
	if err != nil {
		log.Printf("Error deleting book %d: %v", id, err)
		if err.Error() == "book not found" {
			return ctx.Status(fiber.StatusNotFound).JSON(models.ErrorResponse{
				Error:   "Not Found",
				Message: "Book not found",
				Code:    fiber.StatusNotFound,
			})
		}
		return ctx.Status(fiber.StatusInternalServerError).JSON(models.ErrorResponse{
			Error:   "Internal Server Error",
			Message: "Failed to delete book",
			Code:    fiber.StatusInternalServerError,
		})
	}

	log.Printf("DELETE /books/%d - Success", id)
	return ctx.SendStatus(fiber.StatusNoContent)
} 