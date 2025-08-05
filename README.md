# 📚 ByFood Fullstack CRUD & URL Processing App

A fullstack web application built with React (Next.js + TypeScript) and Go (Fiber) to manage a book library and process URLs via a smart redirect service.

---

## 🌐 Live Features

- Full CRUD for books (title, author, year)
- Detail pages with dynamic routes
- Responsive UI with modals for add/edit
- Backend REST API with logging & validation
- URL Processor:
  - `canonical` → clean URL
  - `redirection` → lowercase & force domain
  - `all` → both combined

---

## 🚀 Technologies

- **Frontend**: Next.js, TypeScript, Context API, Axios
- **Backend**: Go, Fiber, SQLite
- **Testing**: Jest (frontend), Go Test (backend)
- **Docs**: Swagger/OpenAPI

---

## 🛠 Setup Instructions

### Prerequisites
- Node.js & npm
- Go 1.20+
- [Optional] Docker

### 1. Frontend
```bash
cd frontend
npm install
npm run dev
```

### 2. Backend
```bash
cd backend
go mod tidy
go run main.go
```

### 3. Environment
Create `.env` files for both frontend and backend:

**frontend/.env.local**
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

**backend/.env**
```
PORT=8000
DB_PATH=./books.db
```

---

## 🔁 API Endpoints

### 📚 Book API
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/books` | List all books |
| POST | `/books` | Add a new book |
| GET | `/books/{id}` | Get book by ID |
| PUT | `/books/{id}` | Update a book |
| DELETE | `/books/{id}` | Delete a book |

### 🔗 URL Processor
**POST** `/process-url`

**Example Input:**
```json
{
  "url": "https://BYFOOD.com/food-EXPeriences?query=abc/",
  "operation": "all"
}
```

**Example Output:**
```json
{
  "processed_url": "https://www.byfood.com/food-experiences"
}
```

---

## 🧪 Testing

### Backend (Go)
```bash
go test ./...
```

### Frontend (React)
```bash
npm run test
```

---

## 📦 Docker (Optional)
```bash
docker-compose up --build
```

---

## 🧠 Author
Ömercan Kahveci
https://www.omercankahveci.com 