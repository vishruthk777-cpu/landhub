# LandHub - Fair Real Estate Marketplace

A comprehensive real estate marketplace platform with backend API and responsive frontend that enables buyers and sellers to connect fairly without middlemen.

## 🎯 Features

- **Fair Pricing Algorithm**: AI-powered system for transparent pricing
- **Low Commissions**: Only 2-5% vs 25-30% with traditional brokers
- **Verified Listings**: Every property authenticated and compliant
- **Direct Connections**: Buyers and sellers communicate directly
- **Interactive Maps**: Location-based property discovery with Leaflet.js
- **Real Property Images**: Beautiful gallery views for each property
- **Dark Mode**: User preference for light/dark theme
- **Responsive Design**: Works on desktop, tablet, and mobile
- **User Authentication**: Secure registration and login
- **Property Inquiries**: Direct inquiry system for interested buyers

## 📁 Project Structure

```
landhub/
├── Frontend Files
│   ├── index.html          # Main website
│   ├── login.html          # User login page
│   ├── signup.html         # User registration page
│   ├── style.css           # All styling (responsive, dark mode)
│   ├── script.js           # Frontend interactivity & API integration
│   ├── maps.js             # Leaflet map initialization
│   └── auth.js             # Authentication utilities
│
├── Backend Files
│   ├── server.js           # Express.js API server
│   ├── package.json        # Node.js dependencies
│   └── .env                # Environment variables (optional)
│
└── Documentation
    ├── README.md           # This file
    └── API_DOCS.md         # API endpoints documentation
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- Modern web browser

### Setup Instructions

#### 1. Install Backend Dependencies
```bash
cd c:\Users\vishr\OneDrive\Desktop\vish
npm install
```

#### 2. Start the Backend API Server
```bash
npm start
```
Server will run on: `http://localhost:5000`

The API server will output:
```
🏠 LandHub API Server Running!
================================
Server: http://localhost:5000
API Health: http://localhost:5000/api/health
```

#### 3. Start the Frontend Development Server
In a new terminal:
```bash
cd c:\Users\vishr\OneDrive\Desktop\vish
python -m http.server 8000
```
Frontend will run on: `http://localhost:8000`

#### 4. Access the Website
Open your browser and navigate to: **http://localhost:8000**

## 🔗 Frontend-Backend Integration

### How They Communicate

**Frontend** (JavaScript) → HTTP Requests → **Backend** (Express API)

Key interaction points:
1. **Property Loading**: Frontend fetches from `/api/properties`
2. **User Registration**: POST request to `/api/users`
3. **User Login**: POST request to `/api/users/login`
4. **Property Inquiries**: POST request to `/api/inquiries`
5. **Map Data**: Fetches locations and properties from `/api/locations`

### API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/properties` | Get all properties |
| GET | `/api/properties/:id` | Get specific property |
| GET | `/api/locations` | Get all locations with properties |
| POST | `/api/users` | Register new user |
| POST | `/api/users/login` | User login |
| GET | `/api/users/:id` | Get user profile |
| POST | `/api/inquiries` | Submit property inquiry |
| POST | `/api/properties` | List new property (seller) |
| GET | `/api/health` | API health check |

## 🎨 Features in Detail

### 1. Property Display with Images
- 6 featured properties across different locations
- Real images fetched from Unsplash/Pexels
- Property gallery indicator showing number of images
- Hover effects and smooth animations

### 2. Interactive Location Maps
- 6 location-based maps using Leaflet.js
- Property markers with pricing information
- Hover popups showing property details
- Click-to-view-details functionality

### 3. Dark Mode
- Toggle button in header
- Persists user preference in localStorage
- Works across all pages
- Smooth color transitions

### 4. User Authentication
- Registration with email, phone, and user type (Buyer/Seller/Both)
- Secure login system
- Session management with localStorage
- Profile management

### 5. Responsive Design
- Mobile-first approach
- Breakpoints: 768px (tablet), 480px (mobile)
- Hamburger menu for mobile navigation
- Touch-friendly interface

## 📊 Database Structure

Properties are stored with:
- Basic info (title, location, type, size)
- Pricing (originalPrice, fairPrice)
- Images array (3+ photos per property)
- Amenities list
- Seller information
- Description

Users are stored with:
- Registration details (fullName, email, phone)
- User type (Buyer/Seller/Both)
- Secure password storage
- Account status

## 🔐 Security Features

- CORS enabled for frontend-backend communication
- Password encoding (base64 - use bcrypt in production)
- Input validation on all endpoints
- UUID for unique identifiers
- Environment variable support for sensitive data

## 🛠️ Development

### Adding New Properties
Edit `server.js` and add to the `db.properties` array:
```javascript
{
    id: 'unique-id',
    title: 'Property Title',
    location: 'downtown', // or suburban, rural, tech, coastal, elite
    coordinates: [lat, lng],
    originalPrice: 200000,
    fairPrice: 150000,
    size: '5000 sq ft',
    type: 'Commercial',
    images: ['url1', 'url2', 'url3'],
    description: 'Property details...',
    amenities: ['Amenity 1', 'Amenity 2', ...],
    seller: {
        name: 'Seller Name',
        email: 'seller@email.com',
        phone: '+1-555-0000'
    }
}
```

### Modifying Locations
Edit location data in `maps.js` and `server.js`:
```javascript
{
    mapId: 'map-location',
    name: 'Location Name',
    coordinates: [lat, lng],
    zoom: 12
}
```

## 🖼️ Image Integration

Images are loaded from:
- **Unsplash API** (free high-quality images)
- Direct URLs in backend database
- Format: JPEG/PNG, responsive sizing

To use different images, replace URLs in `server.js` with your own or Unsplash URLs.

## 📱 Mobile Optimization

- Responsive grid layouts
- Touch-friendly buttons (min 48px)
- Hamburger menu for navigation
- Optimized images and CSS
- Fast loading on slower connections

## 🚀 Deployment

### For Production:
1. **Backend**:
   - Use PostgreSQL/MongoDB instead of in-memory storage
   - Implement proper password hashing (bcrypt)
   - Add environment variables (.env)
   - Deploy to Heroku, AWS, or similar

2. **Frontend**:
   - Build and minify assets
   - Deploy to Netlify, Vercel, or similar
   - Use CDN for static assets

3. **Database**:
   - Migrate to production database
   - Set up backups and monitoring
   - Implement data validation

## 🐛 Troubleshooting

### Backend not connecting
- Ensure server.js is running: `npm start`
- Check if port 5000 is available
- Verify CORS settings match frontend URL

### Properties not loading
- Check browser console for errors (F12)
- Verify backend API is responding: `http://localhost:5000/api/health`
- Check image URLs are valid

### Dark mode not working
- Clear browser localStorage: `localStorage.clear()`
- Check if CSS variables are properly defined in style.css

### Maps not displaying
- Ensure Leaflet.js CDN link is loaded
- Check browser console for JavaScript errors
- Verify map container IDs match in HTML and maps.js

## 📞 Support

- Email: support@landhub.com
- Phone: +1 (800) LAND-HUB

## 📄 License

MIT License - Feel free to use and modify

## 🎓 Technologies Used

**Frontend:**
- HTML5
- CSS3 (with Custom Properties)
- JavaScript (ES6+)
- Leaflet.js (mapping)
- Unsplash/Pexels (images)

**Backend:**
- Node.js
- Express.js
- CORS
- UUID

**Tools:**
- Git/GitHub
- npm/yarn
- VS Code

---

**Version:** 1.0.0  
**Last Updated:** February 2026  
**Status:** ✅ Fully Functional
