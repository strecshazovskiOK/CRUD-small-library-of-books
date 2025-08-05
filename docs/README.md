# 📚 ByFood Fullstack CRUD & URL Processing App - Documentation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Go 1.21+
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd byFood-CRUD
```

### 2. Backend Setup
```bash
cd backend
go mod tidy
go run main.go
```

The backend will start on `http://localhost:8000`

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:3000`

## 🛠 Development

### Backend Development

#### Project Structure
```
backend/
├── controllers/     # HTTP handlers
├── models/         # Data models and structs
├── routes/         # Route definitions
├── services/       # Business logic
├── tests/          # Unit tests
├── main.go         # Application entry point
└── go.mod          # Go module file
```

#### Key Features
- **RESTful API**: Full CRUD operations for books
- **URL Processing**: Smart URL transformation service
- **Database**: SQLite with GORM ORM
- **Logging**: Detailed request/response logging
- **Validation**: Input validation and error handling
- **CORS**: Cross-origin resource sharing enabled
- **Swagger**: API documentation at `/swagger/`

#### API Endpoints

**Books API:**
- `GET /api/books` - List all books
- `POST /api/books` - Create a new book
- `GET /api/books/{id}` - Get book by ID
- `PUT /api/books/{id}` - Update book
- `DELETE /api/books/{id}` - Delete book

**URL Processing API:**
- `POST /api/process-url` - Process URLs with transformations

#### Running Tests
```bash
cd backend
go test ./...
```

### Frontend Development

#### Project Structure
```
frontend/
├── components/     # Reusable UI components
├── context/        # React Context for state management
├── pages/          # Next.js pages
├── services/       # API service layer
├── types/          # TypeScript type definitions
├── utils/          # Utility functions
└── styles/         # Global styles and Tailwind config
```

#### Key Features
- **Next.js 14**: React framework with TypeScript
- **Tailwind CSS**: Utility-first CSS framework
- **Context API**: Global state management
- **Form Validation**: Client-side validation with error feedback
- **Responsive Design**: Mobile-first responsive UI
- **Toast Notifications**: User feedback with react-hot-toast
- **Modal System**: Reusable modal components

#### Running Tests
```bash
cd frontend
npm test
```

## 🐳 Docker Deployment

### Using Docker Compose
```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d --build

# Stop services
docker-compose down
```

### Individual Docker Builds
```bash
# Backend
cd backend
docker build -t byfood-backend .
docker run -p 8000:8000 byfood-backend

# Frontend
cd frontend
docker build -t byfood-frontend .
docker run -p 3000:3000 byfood-frontend
```

## 📋 API Examples

### Book Operations

#### Create a Book
```bash
curl -X POST http://localhost:8000/api/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "year": 1925
  }'
```

#### Get All Books
```bash
curl http://localhost:8000/api/books
```

#### Update a Book
```bash
curl -X PUT http://localhost:8000/api/books/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title",
    "author": "Updated Author",
    "year": 2023
  }'
```

#### Delete a Book
```bash
curl -X DELETE http://localhost:8000/api/books/1
```

### URL Processing

#### Process URL with "all" operation
```bash
curl -X POST http://localhost:8000/api/process-url \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://BYFOOD.com/food-EXPeriences?query=abc/",
    "operation": "all"
  }'
```

**Response:**
```json
{
  "processed_url": "https://www.byfood.com/food-experiences",
  "original_url": "https://BYFOOD.com/food-EXPeriences?query=abc/",
  "operation": "all"
}
```

#### Available Operations
- `canonical`: Remove query parameters and trailing slashes
- `redirection`: Force domain to www.byfood.com and lowercase path
- `all`: Apply both operations

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
PORT=8000
DB_PATH=./books.db
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
go test ./tests/...
```

### Frontend Tests
```bash
cd frontend
npm test
npm run test:watch
```

## 📸 Screenshots

### Dashboard View
![Dashboard](screenshots/dashboard.png)

### Book Detail Page
![Book Detail](screenshots/book-detail.png)

### URL Processor
![URL Processor](screenshots/url-processor.png)

## 🚀 Deployment

### Production Build

#### Backend
```bash
cd backend
go build -o main .
./main
```

#### Frontend
```bash
cd frontend
npm run build
npm start
```

### Environment Setup
1. Set production environment variables
2. Configure database connection
3. Set up reverse proxy (nginx/apache)
4. Configure SSL certificates
5. Set up monitoring and logging

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Ömercan Kahveci**
- Website: https://www.omercankahveci.com
- Email: contact@omercankahveci.com

---

## 🆘 Troubleshooting

### Common Issues

#### Backend won't start
- Check if port 8000 is available
- Verify Go version (1.21+)
- Run `go mod tidy` to fix dependencies

#### Frontend won't start
- Check if port 3000 is available
- Verify Node.js version (18+)
- Run `npm install` to install dependencies

#### Database issues
- Check file permissions for SQLite database
- Verify database path in environment variables

#### CORS errors
- Ensure backend CORS configuration matches frontend URL
- Check environment variables for API URL

### Getting Help
- Check the logs for error messages
- Verify all environment variables are set
- Ensure all dependencies are installed
- Check network connectivity between services 