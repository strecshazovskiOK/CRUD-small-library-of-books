package tests

import (
	"testing"

	"byfood-backend/models"
	"byfood-backend/services"
)

func TestBookService(t *testing.T) {
	// Initialize test database
	services.InitDatabase()

	bookService := services.NewBookService()

	t.Run("CreateBook", func(t *testing.T) {
		bookReq := models.BookRequest{
			Title:  "Test Book",
			Author: "Test Author",
			Year:   2023,
		}

		book, err := bookService.CreateBook(bookReq)
		if err != nil {
			t.Errorf("Expected no error, got %v", err)
		}

		if book.Title != bookReq.Title {
			t.Errorf("Expected title %s, got %s", bookReq.Title, book.Title)
		}

		if book.Author != bookReq.Author {
			t.Errorf("Expected author %s, got %s", bookReq.Author, book.Author)
		}

		if book.Year != bookReq.Year {
			t.Errorf("Expected year %d, got %d", bookReq.Year, book.Year)
		}
	})

	t.Run("GetAllBooks", func(t *testing.T) {
		books, err := bookService.GetAllBooks()
		if err != nil {
			t.Errorf("Expected no error, got %v", err)
		}

		if len(books) == 0 {
			t.Error("Expected at least one book")
		}
	})

	t.Run("GetBookByID", func(t *testing.T) {
		// First create a book
		bookReq := models.BookRequest{
			Title:  "Test Book 2",
			Author: "Test Author 2",
			Year:   2022,
		}

		createdBook, err := bookService.CreateBook(bookReq)
		if err != nil {
			t.Fatalf("Failed to create book: %v", err)
		}

		// Then retrieve it
		book, err := bookService.GetBookByID(createdBook.ID)
		if err != nil {
			t.Errorf("Expected no error, got %v", err)
		}

		if book.ID != createdBook.ID {
			t.Errorf("Expected ID %d, got %d", createdBook.ID, book.ID)
		}
	})

	t.Run("UpdateBook", func(t *testing.T) {
		// First create a book
		bookReq := models.BookRequest{
			Title:  "Test Book 3",
			Author: "Test Author 3",
			Year:   2021,
		}

		createdBook, err := bookService.CreateBook(bookReq)
		if err != nil {
			t.Fatalf("Failed to create book: %v", err)
		}

		// Update the book
		updateReq := models.BookRequest{
			Title:  "Updated Book",
			Author: "Updated Author",
			Year:   2024,
		}

		updatedBook, err := bookService.UpdateBook(createdBook.ID, updateReq)
		if err != nil {
			t.Errorf("Expected no error, got %v", err)
		}

		if updatedBook.Title != updateReq.Title {
			t.Errorf("Expected title %s, got %s", updateReq.Title, updatedBook.Title)
		}
	})

	t.Run("DeleteBook", func(t *testing.T) {
		// First create a book
		bookReq := models.BookRequest{
			Title:  "Test Book 4",
			Author: "Test Author 4",
			Year:   2020,
		}

		createdBook, err := bookService.CreateBook(bookReq)
		if err != nil {
			t.Fatalf("Failed to create book: %v", err)
		}

		// Delete the book
		err = bookService.DeleteBook(createdBook.ID)
		if err != nil {
			t.Errorf("Expected no error, got %v", err)
		}

		// Try to get the deleted book
		_, err = bookService.GetBookByID(createdBook.ID)
		if err == nil {
			t.Error("Expected error when getting deleted book")
		}
	})
} 