#!/bin/bash

echo "🚀 Setting up ByFood Fullstack CRUD & URL Processing App"
echo "=================================================="

# Check if Go is installed
if ! command -v go &> /dev/null; then
    echo "❌ Go is not installed. Please install Go 1.21+ first."
    exit 1
fi

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Setup Backend
echo ""
echo "🔧 Setting up Backend..."
cd backend

# Initialize Go modules
echo "📦 Initializing Go modules..."
go mod tidy

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp env.example .env
fi

echo "✅ Backend setup complete"

# Setup Frontend
echo ""
echo "🔧 Setting up Frontend..."
cd ../frontend

# Install npm dependencies
echo "📦 Installing npm dependencies..."
npm install

# Create .env.local file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cp env.example .env.local
fi

echo "✅ Frontend setup complete"

# Setup Git
echo ""
echo "🔧 Setting up Git..."
cd ..

# Initialize Git repository if not already initialized
if [ ! -d .git ]; then
    echo "📝 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit: ByFood Fullstack CRUD & URL Processing App"
fi

echo "✅ Git setup complete"

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📋 Next steps:"
echo "1. Start the backend:"
echo "   cd backend && go run main.go"
echo ""
echo "2. Start the frontend (in a new terminal):"
echo "   cd frontend && npm run dev"
echo ""
echo "3. Open your browser and navigate to:"
echo "   http://localhost:3000"
echo ""
echo "4. API documentation available at:"
echo "   http://localhost:8000/swagger/"
echo ""
echo "📚 For more information, check the README.md file"
echo ""
echo "Happy coding! 🚀" 