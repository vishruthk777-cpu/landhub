#!/bin/bash
# LandHub - Complete Setup & Launch Script
# Run this script to start both frontend and backend servers

echo "================================"
echo "🏠 LandHub - Quick Start Guide"
echo "================================"
echo ""

# Color codes for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${YELLOW}⚠️  Node.js not found. Please install Node.js from https://nodejs.org/${NC}"
    exit 1
fi

# Check if Python is installed
if ! command -v python &> /dev/null; then
    echo -e "${YELLOW}⚠️  Python not found. Please install Python from https://www.python.org/${NC}"
    exit 1
fi

echo -e "${BLUE}Step 1: Installing Backend Dependencies...${NC}"
npm install

echo ""
echo -e "${BLUE}Step 2: Starting Backend Server...${NC}"
echo -e "${GREEN}✓ Backend API running on http://localhost:5000${NC}"
echo ""
echo "Available Endpoints:"
echo "  - GET  /api/properties      (fetch all properties)"
echo "  - GET  /api/locations       (fetch all locations)"
echo "  - POST /api/users           (register new user)"
echo "  - POST /api/users/login     (user login)"
echo ""

# Start backend in background
npm start &
BACKEND_PID=$!
sleep 2

echo -e "${BLUE}Step 3: Starting Frontend Server...${NC}"
echo -e "${GREEN}✓ Frontend running on http://localhost:8000${NC}"
echo ""

# Start frontend in background
python -m http.server 8000 &
FRONTEND_PID=$!
sleep 2

echo ""
echo -e "${GREEN}================================"
echo "✅ Both Servers Running!"
echo "================================${NC}"
echo ""
echo -e "${BLUE}📍 Frontend: http://localhost:8000${NC}"
echo -e "${BLUE}📍 Backend API: http://localhost:5000${NC}"
echo -e "${BLUE}📍 API Health Check: http://localhost:5000/api/health${NC}"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop servers${NC}"
echo ""

# Wait for interrupt
trap "kill $BACKEND_PID $FRONTEND_PID" EXIT INT TERM
wait
