package services

import (
	"errors"

	"byfood-backend/models"
)

// BookService handles book-related business logic
type BookService struct{}

// NewBookService creates a new book service instance
func NewBookService() *BookService {
	return &BookService{}
}

// GetAllBooks retrieves all books from the database
func (s *BookService) GetAllBooks() ([]models.Book, error) {
	var books []models.Book
	result := DB.Find(&books)
	return books, result.Error
}

// GetBookByID retrieves a book by its ID
func (s *BookService) GetBookByID(id uint) (*models.Book, error) {
	var book models.Book
	result := DB.First(&book, id)
	if result.Error != nil {
		return nil, result.Error
	}
	return &book, nil
}

// CreateBook creates a new book
func (s *BookService) CreateBook(bookReq models.BookRequest) (*models.Book, error) {
	book := models.Book{
		Title:  bookReq.Title,
		Author: bookReq.Author,
		Year:   bookReq.Year,
	}

	result := DB.Create(&book)
	if result.Error != nil {
		return nil, result.Error
	}

	return &book, nil
}

// UpdateBook updates an existing book
func (s *BookService) UpdateBook(id uint, bookReq models.BookRequest) (*models.Book, error) {
	var book models.Book
	result := DB.First(&book, id)
	if result.Error != nil {
		return nil, errors.New("book not found")
	}

	book.Title = bookReq.Title
	book.Author = bookReq.Author
	book.Year = bookReq.Year

	result = DB.Save(&book)
	if result.Error != nil {
		return nil, result.Error
	}

	return &book, nil
}

// DeleteBook deletes a book by its ID
func (s *BookService) DeleteBook(id uint) error {
	var book models.Book
	result := DB.First(&book, id)
	if result.Error != nil {
		return errors.New("book not found")
	}

	result = DB.Delete(&book)
	return result.Error
} 