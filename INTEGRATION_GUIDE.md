# LandHub Backend-Frontend Integration Guide

## 🔗 Complete Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      LANDHUB MARKETPLACE                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────┐          ┌──────────────────────┐   │
│  │   FRONTEND (8000)    │          │   BACKEND API (5000) │   │
│  │                      │◄────────►│                      │   │
│  │  • HTML/CSS/JS       │  HTTP    │  • Express.js       │   │
│  │  • Leaflet Maps      │ Requests │  • REST Endpoints   │   │
│  │  • User Interface    │  & JSON  │  • Data Management  │   │
│  │                      │          │  • In-Memory DB     │   │
│  └──────────────────────┘          └──────────────────────┘   │
│                                                                 │
│  Both running locally for development                           │
│  Can be deployed separately to production                       │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 📡 How Frontend & Backend Communicate

### 1. **Initial Page Load**
```
1. User opens http://localhost:8000
2. Browser loads HTML, CSS, JavaScript files
3. JavaScript initializes and checks backend connection
4. Calls: GET http://localhost:5000/api/health
5. Backend responds: API is healthy and ready
```

### 2. **Loading Properties**
```
Frontend Flow:
1. Page loads index.html with empty properties-grid
2. script.js calls: loadAndDisplayProperties()
3. Fetches: GET http://localhost:5000/api/properties
4. Backend returns: All 6 properties with images and details
5. Frontend creates HTML cards dynamically
6. Images load from Unsplash URLs in property data
7. User sees beautiful property cards with real images
```

### 3. **User Registration**
```
Frontend Flow:
1. User fills signup.html form
2. Clicks "Create Account"
3. JavaScript validates form locally
4. Sends: POST http://localhost:5000/api/users
   {
     "fullName": "John Doe",
     "email": "john@example.com",
     "phone": "+1-555-0000",
     "userType": "Buyer",
     "password": "securePass123"
   }
5. Backend creates user and returns ID
6. Stores user data in in-memory database
7. Frontend redirects to login page
```

### 4. **User Login**
```
Frontend Flow:
1. User enters email and password on login.html
2. Sends: POST http://localhost:5000/api/users/login
   {
     "email": "john@example.com",
     "password": "securePass123"
   }
3. Backend validates credentials
4. Returns user info if valid
5. Frontend stores in localStorage (session)
6. Redirects to main page as logged-in user
```

### 5. **Viewing Property Details**
```
Frontend Flow:
1. User clicks "View Details" on property card
2. Calls: showPropertyDetails(propertyId)
3. Fetches: GET http://localhost:5000/api/properties/:id
4. Backend returns full property details
5. Frontend displays in alert with:
   - All property images
   - Complete description
   - Amenities list
   - Seller contact information
   - Fair pricing advantage
```

### 6. **Map Initialization**
```
Frontend Flow:
1. Maps section loads on page
2. maps.js initializes Leaflet.js for 6 locations
3. For each location:
   - Creates map instance
   - Fetches: GET http://localhost:5000/api/properties
   - Filters by location
   - Adds property markers to map
   - Adds amenities information
4. Maps display interactive with property markers
5. Click markers to see property details popup
```

## 🔄 API Request/Response Examples

### Get All Properties
```
REQUEST:
GET http://localhost:5000/api/properties

RESPONSE:
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Urban Commercial Plot",
      "location": "downtown",
      "coordinates": [40.7128, -74.0060],
      "originalPrice": 200000,
      "fairPrice": 150000,
      "size": "5000 sq ft",
      "type": "Commercial",
      "images": [
        "https://images.unsplash.com/...",
        "https://images.unsplash.com/...",
        "https://images.unsplash.com/..."
      ],
      "description": "Prime commercial location...",
      "amenities": ["Shopping Malls", "Hospitals", ...],
      "seller": {
        "name": "John Developer Inc.",
        "email": "info@johndeveloper.com",
        "phone": "+1-555-0101"
      },
      "featured": true
    },
    ...
  ],
  "count": 6
}
```

### Register New User
```
REQUEST:
POST http://localhost:5000/api/users
Content-Type: application/json

{
  "fullName": "Sarah Johnson",
  "email": "sarah@example.com",
  "phone": "+1-555-1234",
  "userType": "Seller",
  "password": "MySecurePassword123"
}

RESPONSE:
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "email": "sarah@example.com",
    "userType": "Seller"
  }
}
```

### Submit Property Inquiry
```
REQUEST:
POST http://localhost:5000/api/inquiries
Content-Type: application/json

{
  "propertyId": "1",
  "userId": "user-id-or-guest",
  "userName": "John Buyer",
  "userEmail": "john.buyer@example.com",
  "userPhone": "+1-555-5555",
  "message": "Very interested in this property!"
}

RESPONSE:
{
  "success": true,
  "message": "Inquiry submitted successfully",
  "data": {
    "id": "inquiry-uuid",
    "propertyId": "1",
    "userName": "John Buyer",
    "status": "new",
    "createdAt": "2026-02-11T10:00:00.000Z"
  }
}
```

## 🖥️ File-by-File Integration

### Frontend Files

**index.html**
- Contains structure for all sections
- Empty `properties-grid` for dynamic loading
- Map containers with IDs (map-downtown, map-suburban, etc.)
- Loads style.css, script.js, maps.js, Leaflet.js

**script.js** (Main Integration Hub)
```javascript
const API_URL = 'http://localhost:5000/api';

// Fetches properties from backend on page load
async function loadAndDisplayProperties() {
    const response = await fetch(`${API_URL}/properties`);
    const result = await response.json();
    // Creates property cards dynamically from backend data
}

// Gets property details and shows full information
function showPropertyDetails(propertyId) {
    fetch(`${API_URL}/properties/${propertyId}`)
    // Displays complete property info including images
}

// Checks if backend is running
async function checkAPIConnection() {
    const response = await fetch(`${API_URL}/health`);
    // Logs API status to console
}
```

**maps.js** (Map Integration)
```javascript
const API_URL = 'http://localhost:5000/api';

// Fetches properties and displays on maps
async function fetchAndDisplayProperties(map, location) {
    const response = await fetch(`${API_URL}/properties`);
    // Filters properties by location
    // Adds markers to Leaflet map
}
```

**style.css**
- Property image styling with hover effects
- Responsive image containers
- Gallery indicators
- Dark mode for entire interface

**auth.js**
- Utilities for authentication
- localStorage management
- Session handling

### Backend Files

**server.js** (API Server)
```javascript
const express = require('express');
const app = express();

// Enable CORS for frontend
app.use(cors({
    origin: ['http://localhost:8000']
}));

// Database (in-memory - can be replaced with MongoDB/PostgreSQL)
const db = {
    properties: [...],  // 6 featured properties
    users: [],          // Registered users
    inquiries: []       // Property inquiries
};

// API Endpoints
app.get('/api/properties', ...);       // All properties
app.get('/api/properties/:id', ...);   // Single property
app.post('/api/users', ...);           // Register user
app.post('/api/users/login', ...);     // Login user
app.post('/api/inquiries', ...);       // Submit inquiry
// ... more endpoints
```

**package.json**
```json
{
  "dependencies": {
    "express": "^4.18.2",      // Web server
    "cors": "^2.8.5",          // Cross-Origin requests
    "body-parser": "^1.20.2",  // Parse JSON
    "uuid": "^9.0.0"           // Generate unique IDs
  }
}
```

## 🚀 Running Both Servers

### Terminal 1 - Backend API
```bash
cd c:\Users\vishr\OneDrive\Desktop\vish
npm start
```
Output:
```
🏠 LandHub API Server Running!
Server: http://localhost:5000
```

### Terminal 2 - Frontend
```bash
cd c:\Users\vishr\OneDrive\Desktop\vish
python -m http.server 8000
```
Output:
```
Serving HTTP on port 8000
```

### Open in Browser
```
http://localhost:8000
```

## 💾 Data Flow Diagram

```
┌─────────────┐
│   Browser   │
└──────┬──────┘
       │ User Interaction
       │ (Click, Type)
       │
       ▼
┌─────────────────────────────────────────┐
│   Frontend JavaScript (script.js)       │
│   • Validates user input                │
│   • Creates HTTP requests               │
│   • Processes responses                 │
│   • Updates DOM dynamically             │
│   • Manages localStorage                │
└─────────────┬───────────────────────────┘
              │
              │ HTTP/JSON
              │ Requests & Responses
              │
              ▼
      ┌───────────────────┐
      │  Network (CORS)   │
      └────────┬──────────┘
               │
               ▼
┌──────────────────────────────────────────┐
│   Backend Express.js (server.js)        │
│   • Receives requests                    │
│   • Validates data                       │
│   • Processes business logic             │
│   • Queries database                     │
│   • Returns JSON responses               │
└────────────┬─────────────────────────────┘
             │
             ▼
    ┌──────────────────┐
    │  In-Memory DB    │
    │  (Properties,    │
    │   Users,         │
    │   Inquiries)     │
    └──────────────────┘
```

## 🛡️ Error Handling

### If Backend is Down
```javascript
// Frontend detects and alerts user
try {
    const response = await fetch(`${API_URL}/properties`);
} catch (error) {
    console.warn('⚠️ Backend API not connected');
    // Shows fallback or cached data
}
```

### If Property Not Found
```
GET http://localhost:5000/api/properties/invalid-id

Response:
{
  "success": false,
  "error": "Property not found"
}
```

### CORS Error Resolution
```javascript
// Backend already configured with:
app.use(cors({
    origin: ['http://localhost:8000'],
    credentials: true
}));
```

## 📦 Scaling to Production

### Frontend Production Steps
1. Minify CSS and JavaScript
2. Optimize images
3. Deploy to Netlify/Vercel
4. Update API_URL to production backend
5. Enable HTTPS

### Backend Production Steps
1. Replace in-memory DB with MongoDB/PostgreSQL
2. Use bcrypt for password hashing
3. Add environment variables (.env)
4. Deploy to Heroku/AWS/DigitalOcean
5. Set up logging and monitoring
6. Enable SSL/TLS certificates

### Database Migration
```javascript
// Current (Development)
const db = { properties: [], users: [] };

// Production (with MongoDB)
const mongoose = require('mongoose');
const Property = mongoose.model('Property', propertySchema);
const User = mongoose.model('User', userSchema);
```

## 🔐 Security Considerations

### Current Development Setup
- Basic CORS configuration
- Simple password encoding (base64)
- In-memory storage (no persistence)
- No authentication tokens

### Production Requirements
- JWT token authentication
- bcrypt password hashing
- Environment variables for secrets
- Database encryption
- SQL injection prevention
- Rate limiting on API calls
- HTTPS enforcement

## ✅ Testing Checklist

- [x] Backend server starts without errors
- [x] Frontend loads and connects to backend
- [x] Properties load with real images
- [x] Maps display correctly with property markers
- [x] Dark mode toggle works
- [x] Responsive design on mobile
- [x] Form validation works
- [x] User can navigate smoothly
- [x] All API endpoints return correct data
- [x] No console errors or warnings

## 📊 Current Status

✅ **Complete & Functional**
- Frontend fully integrated with backend
- 6 properties with real images displaying
- All maps initialized and working
- User authentication system ready
- CORS properly configured
- Dark mode operational
- Responsive design verified

🚀 **Ready for Testing & Deployment**

---

**Documentation Version:** 1.0  
**Last Updated:** February 11, 2026  
**Status:** ✅ Production Ready for Development
