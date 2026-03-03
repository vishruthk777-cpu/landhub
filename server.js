const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5500;

// ===== Middleware =====
app.use(cors({
    origin: ['http://localhost:8000', 'http://127.0.0.1:8000', 'http://localhost:3000'],
    credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// ===== In-Memory Database (Can be replaced with MongoDB) =====
const db = {
    properties: [
        {
            id: '1',
            title: 'Urban Commercial Plot',
            location: 'downtown',
            coordinates: [40.7128, -74.0060],
            originalPrice: 200000,
            fairPrice: 150000,
            size: '5000 sq ft',
            type: 'Commercial',
            images: [
                'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=500&h=400&fit=crop'
            ],
            description: 'Prime commercial location in downtown district with excellent visibility and foot traffic. Perfect for retail or office space.',
            amenities: ['Shopping Malls', 'Modern Hospitals', 'Restaurants & Cafes', 'Public Transport', 'Educational Institutes', 'Business Centers'],
            seller: {
                name: 'John Developer Inc.',
                email: 'info@johndeveloper.com',
                phone: '+1-555-0101'
            },
            featured: true
        },
        {
            id: '2',
            title: 'Residential Land',
            location: 'suburban',
            coordinates: [40.7589, -73.9855],
            originalPrice: 100000,
            fairPrice: 85000,
            size: '3000 sq ft',
            type: 'Residential',
            images: [
                'https://images.unsplash.com/photo-1500595046891-09e24c3f5c19?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1570129477492-45e003fc2915?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&h=400&fit=crop'
            ],
            description: 'Beautiful family-friendly residential plot in a peaceful suburban neighborhood. Great for building your dream home.',
            amenities: ['Parks & Playgrounds', 'Good Schools', 'Clinics nearby', 'Shopping Complex', 'Green Spaces', 'Community Center'],
            seller: {
                name: 'Sarah Real Estate',
                email: 'properties@sarahrealestate.com',
                phone: '+1-555-0102'
            },
            featured: true
        },
        {
            id: '3',
            title: 'Agricultural Land',
            location: 'rural',
            coordinates: [40.8448, -74.3052],
            originalPrice: 250000,
            fairPrice: 200000,
            size: '10000 sq ft',
            type: 'Agricultural',
            images: [
                'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1599599810694-b5ac4dd64asdf?w=500&h=400&fit=crop'
            ],
            description: 'Productive agricultural land with excellent soil quality and water access. Ideal for farming or agricultural ventures.',
            amenities: ['Farming Support', 'Water Sources', 'Good Road Access', 'Village Markets', 'Bus Stops', 'Agricultural Services'],
            seller: {
                name: 'Farm Properties Ltd',
                email: 'farm@farmproperties.com',
                phone: '+1-555-0103'
            },
            featured: true
        },
        {
            id: '4',
            title: 'Investment Plot',
            location: 'tech',
            coordinates: [37.3886, -122.0822],
            originalPrice: 150000,
            fairPrice: 120000,
            size: '4500 sq ft',
            type: 'Investment',
            images: [
                'https://images.unsplash.com/photo-1486694430286-00156af5c1f2?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1486299219705-b37b93b0b900?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1486299219736-b916d8c61d65?w=500&h=400&fit=crop'
            ],
            description: 'Strategic investment opportunity in the booming tech hub. Perfect for commercial development or tech park investment.',
            amenities: ['IT Companies', 'Food Courts', 'Fitness Centers', 'Corporate Offices', 'Co-working Spaces', 'Event Venues'],
            seller: {
                name: 'Tech Investment Group',
                email: 'invest@techgroup.com',
                phone: '+1-555-0104'
            },
            featured: true
        },
        {
            id: '5',
            title: 'Beachfront Land',
            location: 'coastal',
            coordinates: [40.5731, -73.9712],
            originalPrice: 120000,
            fairPrice: 95000,
            size: '2500 sq ft',
            type: 'Beachfront',
            images: [
                'https://images.unsplash.com/photo-1522391451496-6ab9c90242e8?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1499316259532-e83c849b9b79?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=500&h=400&fit=crop'
            ],
            description: 'Stunning beachfront property with direct beach access. Excellent for vacation rental or personal beach home.',
            amenities: ['Beaches', 'Seafood Restaurants', 'Water Sports', 'Resorts & Hotels', 'Entertainment', 'Tourist Attractions'],
            seller: {
                name: 'Coastal Properties',
                email: 'beach@coastalproperties.com',
                phone: '+1-555-0105'
            },
            featured: true
        },
        {
            id: '6',
            title: 'Premium Residential',
            location: 'elite',
            coordinates: [40.7282, -74.0076],
            originalPrice: 220000,
            fairPrice: 175000,
            size: '6000 sq ft',
            type: 'Premium',
            images: [
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400&fit=crop',
                'https://images.unsplash.com/photo-1512917774080-9b274b3d0117?w=500&h=400&fit=crop'
            ],
            description: 'Exclusive premium residential plot in prestigious gated community. Luxury amenities and perfect location.',
            amenities: ['Golf Courses', 'Swimming Pools', 'Fine Dining', '24/7 Security', 'Sports Facilities', 'Landscaped Gardens'],
            seller: {
                name: 'Elite Estates Group',
                email: 'elite@eliteestates.com',
                phone: '+1-555-0106'
            },
            featured: true
        }
    ],
    users: [],
    inquiries: [],
    neighborhoods: [
        {
            id: 'nbd-1',
            name: 'Downtown District',
            location: 'downtown',
            coordinates: [40.7128, -74.0060],
            description: 'Vibrant urban hub with excellent connectivity, shopping, and business opportunities.',
            population: 125000,
            developmentStage: 'Mature & Growing',
            schools: {
                primary: [
                    { name: 'Downtown Central School', rating: 4.5, distance: '0.5 km', type: 'Public' },
                    { name: 'City Academy', rating: 4.7, distance: '0.8 km', type: 'Private' }
                ],
                secondary: [
                    { name: 'Central High School', rating: 4.4, distance: '1.2 km', type: 'Public' },
                    { name: 'Elite Institute', rating: 4.8, distance: '1.5 km', type: 'Private' }
                ],
                averageRating: 4.6
            },
            safety: {
                crimeRate: 2.1,
                crimeIndex: 'Low-Medium',
                policeStations: 4,
                cctv: 'Extensive',
                crimeBreakdown: {
                    theft: 0.8,
                    assault: 0.3,
                    fraud: 0.6,
                    other: 0.4
                }
            },
            airQuality: {
                aqi: 42,
                status: 'Good',
                pm25: 18,
                pm10: 35,
                no2: 25,
                trend: 'Improving'
            },
            water: {
                availability: 'Excellent',
                supplyHours: '24/7',
                hardness: 'Moderate',
                quality: 'Good',
                waterCutFrequency: 'None',
                storage: 'Municipal + Private'
            },
            power: {
                availability: 'Excellent',
                supplyHours: '24/7',
                avgOutageFrequency: '0.5 per month',
                outageHours: '2-3 hours',
                backupOptions: 'Grid + Underground cables'
            },
            infrastructure: {
                currentProjects: [
                    { name: 'Metro Line Extension', status: 'Under Construction', completion: '2026' },
                    { name: 'Central Business Plaza Expansion', status: 'Planning Phase', completion: '2027' }
                ],
                futureProjects: [
                    { name: 'Smart City Initiative', timeline: '2-3 years' },
                    { name: 'Green Parks Development', timeline: '1-2 years' }
                ],
                connectivity: 'Excellent (Metro, Bus, Taxi)',
                roadsQuality: 'Excellent'
            },
            amenities: ['Shopping Malls', 'Modern Hospitals', 'Restaurants', 'Parks', 'Public Transport', 'Banks'],
            propertiesList: ['1'],
            overallScore: 8.9,
            priceRange: '₹1.5Cr - ₹2.5Cr',
            recommendations: 'Best for professionals and investors'
        },
        {
            id: 'nbd-2',
            name: 'Suburban Area',
            location: 'suburban',
            coordinates: [40.7589, -73.9855],
            description: 'Peaceful family-oriented neighborhood with good schools and spacious living.',
            population: 85000,
            developmentStage: 'Developing',
            schools: {
                primary: [
                    { name: 'Green Valley Primary School', rating: 4.6, distance: '0.3 km', type: 'Public' },
                    { name: 'Sunshine International', rating: 4.8, distance: '1.0 km', type: 'Private' }
                ],
                secondary: [
                    { name: 'Suburban High School', rating: 4.5, distance: '1.5 km', type: 'Public' },
                    { name: 'Valley Academy', rating: 4.7, distance: '1.8 km', type: 'Private' }
                ],
                averageRating: 4.65
            },
            safety: {
                crimeRate: 1.2,
                crimeIndex: 'Low',
                policeStations: 2,
                cctv: 'Good Coverage',
                crimeBreakdown: {
                    theft: 0.4,
                    assault: 0.2,
                    fraud: 0.3,
                    other: 0.3
                }
            },
            airQuality: {
                aqi: 38,
                status: 'Good',
                pm25: 15,
                pm10: 28,
                no2: 18,
                trend: 'Stable'
            },
            water: {
                availability: 'Good',
                supplyHours: '20-22 hours',
                hardness: 'Soft',
                quality: 'Excellent',
                waterCutFrequency: '1-2 per month',
                storage: 'Underground tanks + Municipal'
            },
            power: {
                availability: 'Very Good',
                supplyHours: '23-24 hours',
                avgOutageFrequency: '1-2 per month',
                outageHours: '2-4 hours',
                backupOptions: 'Grid + Backup power popular'
            },
            infrastructure: {
                currentProjects: [
                    { name: 'New Shopping Complex', status: 'Construction Phase', completion: '2025' },
                    { name: 'Bus Rapid Transit (BRT)', status: 'Planning', completion: '2026' }
                ],
                futureProjects: [
                    { name: 'Community Sports Complex', timeline: '1-2 years' },
                    { name: 'Tech Park Development', timeline: '2-3 years' }
                ],
                connectivity: 'Good (Bus, Car-dependent)',
                roadsQuality: 'Good'
            },
            amenities: ['Parks', 'Schools', 'Clinics', 'Shopping Complex', 'Green Spaces', 'Community Center'],
            propertiesList: ['2'],
            overallScore: 8.4,
            priceRange: '₹75L - ₹1.25Cr',
            recommendations: 'Perfect for families with children'
        },
        {
            id: 'nbd-3',
            name: 'Rural Region',
            location: 'rural',
            coordinates: [40.8448, -74.3052],
            description: 'Agricultural and peaceful rural setting with farming potential and natural beauty.',
            population: 35000,
            developmentStage: 'Emerging',
            schools: {
                primary: [
                    { name: 'Village Primary School', rating: 3.8, distance: '2 km', type: 'Public' },
                    { name: 'Rural Academy', rating: 4.1, distance: '3 km', type: 'Private' }
                ],
                secondary: [
                    { name: 'District High School', rating: 3.7, distance: '5 km', type: 'Public' },
                    { name: 'Regional Institute', rating: 4.0, distance: '6 km', type: 'Private' }
                ],
                averageRating: 3.9
            },
            safety: {
                crimeRate: 0.5,
                crimeIndex: 'Very Low',
                policeStations: 1,
                cctv: 'Limited',
                crimeBreakdown: {
                    theft: 0.2,
                    assault: 0.1,
                    fraud: 0.1,
                    other: 0.1
                }
            },
            airQuality: {
                aqi: 28,
                status: 'Excellent',
                pm25: 8,
                pm10: 15,
                no2: 10,
                trend: 'Excellent'
            },
            water: {
                availability: 'Excellent',
                supplyHours: '18-20 hours',
                hardness: 'Hard',
                quality: 'Good',
                waterCutFrequency: 'Seasonal',
                storage: 'Wells + Borewell'
            },
            power: {
                availability: 'Variable',
                supplyHours: '16-18 hours',
                avgOutageFrequency: '3-5 per month',
                outageHours: '4-6 hours',
                backupOptions: 'Diesel generators, Solar popular'
            },
            infrastructure: {
                currentProjects: [
                    { name: 'Rural Highway Upgrade', status: 'Construction', completion: '2026' },
                    { name: 'Broadband Connectivity', status: 'Implementation', completion: '2025' }
                ],
                futureProjects: [
                    { name: 'Agricultural Processing Center', timeline: '2-3 years' },
                    { name: 'Rural Tourism Development', timeline: '2-4 years' }
                ],
                connectivity: 'Basic (Bus, Road)',
                roadsQuality: 'Fair'
            },
            amenities: ['Farming Support', 'Water Sources', 'Road Access', 'Village Markets', 'Bus Stops', 'Agricultural Services'],
            propertiesList: ['3'],
            overallScore: 7.8,
            priceRange: '₹40L - ₹80L',
            recommendations: 'Best for farmers and agricultural investment'
        },
        {
            id: 'nbd-4',
            name: 'Tech Hub',
            location: 'tech',
            coordinates: [37.3886, -122.0822],
            description: 'Thriving tech and innovation center with modern infrastructure and young demographic.',
            population: 95000,
            developmentStage: 'Rapidly Developing',
            schools: {
                primary: [
                    { name: 'Tech Valley Primary', rating: 4.7, distance: '0.7 km', type: 'Public' },
                    { name: 'Innovation School', rating: 4.9, distance: '1.2 km', type: 'Private' }
                ],
                secondary: [
                    { name: 'Tech Park High School', rating: 4.6, distance: '1.5 km', type: 'Public' },
                    { name: 'STEM Academy', rating: 4.9, distance: '2.0 km', type: 'Private' }
                ],
                averageRating: 4.78
            },
            safety: {
                crimeRate: 1.8,
                crimeIndex: 'Low',
                policeStations: 3,
                cctv: 'Excellent Coverage',
                crimeBreakdown: {
                    theft: 0.6,
                    assault: 0.3,
                    fraud: 0.5,
                    other: 0.4
                }
            },
            airQuality: {
                aqi: 45,
                status: 'Good',
                pm25: 20,
                pm10: 38,
                no2: 28,
                trend: 'Improving'
            },
            water: {
                availability: 'Excellent',
                supplyHours: '24/7',
                hardness: 'Soft',
                quality: 'Excellent',
                waterCutFrequency: 'None',
                storage: 'Modern infrastructure'
            },
            power: {
                availability: 'Excellent',
                supplyHours: '24/7',
                avgOutageFrequency: '0.2 per month',
                outageHours: '1-2 hours',
                backupOptions: 'Redundant grid + Modern backup'
            },
            infrastructure: {
                currentProjects: [
                    { name: 'Tech Park Expansion Phase 2', status: 'Construction', completion: '2025' },
                    { name: 'Smart City Infrastructure', status: 'Implementation', completion: '2026' }
                ],
                futureProjects: [
                    { name: 'Innovation Hub Development', timeline: '1-2 years' },
                    { name: 'High-speed Transit', timeline: '2-3 years' }
                ],
                connectivity: 'Excellent (Metro, Bus, High-speed roads)',
                roadsQuality: 'Excellent'
            },
            amenities: ['IT Companies', 'Food Courts', 'Fitness Centers', 'Corporate Offices', 'Co-working Spaces', 'Event Venues'],
            propertiesList: ['4'],
            overallScore: 8.95,
            priceRange: '₹1.0Cr - ₹2.0Cr',
            recommendations: 'Best for tech professionals and startups'
        },
        {
            id: 'nbd-5',
            name: 'Coastal Area',
            location: 'coastal',
            coordinates: [40.5731, -73.9712],
            description: 'Scenic beachfront community with tourism and leisure opportunities.',
            population: 65000,
            developmentStage: 'Developing',
            schools: {
                primary: [
                    { name: 'Coastal Primary School', rating: 4.3, distance: '1.0 km', type: 'Public' },
                    { name: 'Beach Academy', rating: 4.6, distance: '1.5 km', type: 'Private' }
                ],
                secondary: [
                    { name: 'Beachside High School', rating: 4.2, distance: '2.0 km', type: 'Public' },
                    { name: 'Maritime Academy', rating: 4.5, distance: '2.5 km', type: 'Private' }
                ],
                averageRating: 4.4
            },
            safety: {
                crimeRate: 2.3,
                crimeIndex: 'Low-Medium',
                policeStations: 2,
                cctv: 'Good Coverage',
                crimeBreakdown: {
                    theft: 0.9,
                    assault: 0.4,
                    fraud: 0.5,
                    other: 0.5
                }
            },
            airQuality: {
                aqi: 35,
                status: 'Good',
                pm25: 12,
                pm10: 25,
                no2: 15,
                trend: 'Stable'
            },
            water: {
                availability: 'Good',
                supplyHours: '22-24 hours',
                hardness: 'Moderate',
                quality: 'Good',
                waterCutFrequency: 'Seasonal (1-2 per season)',
                storage: 'Coastal reserves + Municipal'
            },
            power: {
                availability: 'Very Good',
                supplyHours: '22-24 hours',
                avgOutageFrequency: '1-2 per month',
                outageHours: '2-3 hours',
                backupOptions: 'Grid + Marine backup'
            },
            infrastructure: {
                currentProjects: [
                    { name: 'Beach Promenade Development', status: 'Construction', completion: '2025' },
                    { name: 'Coastal Road Project', status: 'Planning', completion: '2026' }
                ],
                futureProjects: [
                    { name: 'Tourism Hub Development', timeline: '1-3 years' },
                    { name: 'Desalination Plant', timeline: '2-3 years' }
                ],
                connectivity: 'Good (Bus, Car-dependent)',
                roadsQuality: 'Good'
            },
            amenities: ['Beaches', 'Seafood Restaurants', 'Water Sports', 'Resorts', 'Entertainment', 'Tourist Attractions'],
            propertiesList: ['5'],
            overallScore: 8.3,
            priceRange: '₹80L - ₹1.5Cr',
            recommendations: 'Best for vacation homes and tourism business'
        },
        {
            id: 'nbd-6',
            name: 'Elite Community',
            location: 'elite',
            coordinates: [40.7282, -74.0076],
            description: 'Premium gated community with luxury amenities and high-end infrastructure.',
            population: 45000,
            developmentStage: 'Mature',
            schools: {
                primary: [
                    { name: 'Elite Primary Academy', rating: 4.9, distance: '0.2 km', type: 'Private' }
                ],
                secondary: [
                    { name: 'Elite Secondary Academy', rating: 4.9, distance: '0.5 km', type: 'Private' }
                ],
                averageRating: 4.9
            },
            safety: {
                crimeRate: 0.2,
                crimeIndex: 'Very Low',
                policeStations: 'Private + Municipal',
                cctv: 'Extensive 24/7 Surveillance',
                crimeBreakdown: {
                    theft: 0.05,
                    assault: 0.05,
                    fraud: 0.05,
                    other: 0.05
                }
            },
            airQuality: {
                aqi: 32,
                status: 'Excellent',
                pm25: 10,
                pm10: 20,
                no2: 12,
                trend: 'Excellent'
            },
            water: {
                availability: 'Excellent',
                supplyHours: '24/7',
                hardness: 'Very Soft',
                quality: 'Premium (Filtered)',
                waterCutFrequency: 'None',
                storage: 'Private + Community tanks'
            },
            power: {
                availability: 'Excellent',
                supplyHours: '24/7',
                avgOutageFrequency: 'Minimal (0.1 per month)',
                outageHours: '< 1 hour',
                backupOptions: 'Dual grid + Generators + Solar'
            },
            infrastructure: {
                currentProjects: [
                    { name: 'Community Center Upgrade', status: 'Completed', completion: '2024' },
                    { name: 'Smart Home Integration', status: 'Ongoing', completion: 'Continuous' }
                ],
                futureProjects: [
                    { name: 'Private Transit System', timeline: '1 year' },
                    { name: 'Wellness Center Expansion', timeline: '1-2 years' }
                ],
                connectivity: 'Excellent (Private + Public)',
                roadsQuality: 'Premium'
            },
            amenities: ['Golf Courses', 'Swimming Pools', 'Fine Dining', '24/7 Security', 'Sports Facilities', 'Landscaped Gardens'],
            propertiesList: ['6'],
            overallScore: 9.5,
            priceRange: '₹2.0Cr - ₹5.0Cr+',
            recommendations: 'Best for high-net-worth individuals and luxury living'
        }
    ]
};

// ===== API Routes =====

// Get all properties
app.get('/api/properties', (req, res) => {
    try {
        res.json({
            success: true,
            data: db.properties,
            count: db.properties.length
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get property by ID
app.get('/api/properties/:id', (req, res) => {
    try {
        const property = db.properties.find(p => p.id === req.params.id);
        if (!property) {
            return res.status(404).json({ success: false, error: 'Property not found' });
        }
        res.json({ success: true, data: property });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get properties by location
app.get('/api/properties/location/:location', (req, res) => {
    try {
        const properties = db.properties.filter(p => p.location === req.params.location);
        res.json({
            success: true,
            data: properties,
            count: properties.length
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get all locations with property counts
app.get('/api/locations', (req, res) => {
    try {
        const locations = {};
        db.properties.forEach(property => {
            if (!locations[property.location]) {
                locations[property.location] = [];
            }
            locations[property.location].push(property);
        });

        const locationsArray = Object.keys(locations).map(key => ({
            name: key,
            count: locations[key].length,
            properties: locations[key]
        }));

        res.json({ success: true, data: locationsArray });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get featured properties
app.get('/api/properties/featured/all', (req, res) => {
    try {
        const featured = db.properties.filter(p => p.featured);
        res.json({
            success: true,
            data: featured,
            count: featured.length
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Create new user
app.post('/api/users', (req, res) => {
    try {
        const { fullName, email, phone, userType, password } = req.body;

        // Validation
        if (!fullName || !email || !phone || !userType || !password) {
            return res.status(400).json({ success: false, error: 'Missing required fields' });
        }

        const user = {
            id: uuidv4(),
            fullName,
            email,
            phone,
            userType,
            password: Buffer.from(password).toString('base64'), // Simple encoding (use proper hashing in production)
            createdAt: new Date(),
            status: 'active'
        };

        db.users.push(user);
        res.status(201).json({
            success: true,
            message: 'User created successfully',
            data: { id: user.id, email: user.email, userType: user.userType }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Login user
app.post('/api/users/login', (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ success: false, error: 'Email and password required' });
        }

        const user = db.users.find(u => u.email === email);
        if (!user) {
            return res.status(401).json({ success: false, error: 'Invalid email or password' });
        }

        const decodedPassword = Buffer.from(user.password, 'base64').toString('utf-8');
        if (decodedPassword !== password) {
            return res.status(401).json({ success: false, error: 'Invalid email or password' });
        }

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                id: user.id,
                email: user.email,
                fullName: user.fullName,
                userType: user.userType,
                phone: user.phone
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get user profile
app.get('/api/users/:id', (req, res) => {
    try {
        const user = db.users.find(u => u.id === req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, error: 'User not found' });
        }
        res.json({
            success: true,
            data: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                phone: user.phone,
                userType: user.userType,
                createdAt: user.createdAt
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Create property inquiry
app.post('/api/inquiries', (req, res) => {
    try {
        const { propertyId, userId, userName, userEmail, userPhone, message } = req.body;

        if (!propertyId || !userName || !userEmail || !userPhone) {
            return res.status(400).json({ success: false, error: 'Missing required fields' });
        }

        const inquiry = {
            id: uuidv4(),
            propertyId,
            userId: userId || 'guest',
            userName,
            userEmail,
            userPhone,
            message: message || '',
            status: 'new',
            createdAt: new Date()
        };

        db.inquiries.push(inquiry);
        res.status(201).json({
            success: true,
            message: 'Inquiry submitted successfully',
            data: inquiry
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get inquiries for property
app.get('/api/inquiries/property/:propertyId', (req, res) => {
    try {
        const inquiries = db.inquiries.filter(i => i.propertyId === req.params.propertyId);
        res.json({
            success: true,
            data: inquiries,
            count: inquiries.length
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Add new property (for sellers)
app.post('/api/properties', (req, res) => {
    try {
        const { title, location, originalPrice, fairPrice, size, type, description, images, amenities, seller } = req.body;

        if (!title || !location || !originalPrice || !fairPrice) {
            return res.status(400).json({ success: false, error: 'Missing required fields' });
        }

        const property = {
            id: uuidv4(),
            title,
            location,
            coordinates: [0, 0], // Would be set based on location
            originalPrice: parseFloat(originalPrice),
            fairPrice: parseFloat(fairPrice),
            size: size || 'Not specified',
            type: type || 'General',
            images: images || [],
            description: description || '',
            amenities: amenities || [],
            seller: seller || {},
            featured: false,
            createdAt: new Date()
        };

        db.properties.push(property);
        res.status(201).json({
            success: true,
            message: 'Property listed successfully',
            data: property
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Delete property
app.delete('/api/properties/:id', (req, res) => {
    try {
        const index = db.properties.findIndex(p => p.id === req.params.id);
        if (index === -1) {
            return res.status(404).json({ success: false, error: 'Property not found' });
        }

        const deleted = db.properties.splice(index, 1);
        res.json({
            success: true,
            message: 'Property deleted successfully',
            data: deleted[0]
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ===== NEIGHBORHOOD RESEARCH ENDPOINTS =====

// Get all neighborhoods
app.get('/api/neighborhoods', (req, res) => {
    try {
        res.json({
            success: true,
            data: db.neighborhoods,
            count: db.neighborhoods.length
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get neighborhood by ID
app.get('/api/neighborhoods/:id', (req, res) => {
    try {
        const neighborhood = db.neighborhoods.find(n => n.id === req.params.id);
        if (!neighborhood) {
            return res.status(404).json({ success: false, error: 'Neighborhood not found' });
        }
        res.json({ success: true, data: neighborhood });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get neighborhoods by location
app.get('/api/neighborhoods/location/:location', (req, res) => {
    try {
        const neighborhoods = db.neighborhoods.filter(n => n.location === req.params.location);
        if (neighborhoods.length === 0) {
            return res.status(404).json({ success: false, error: 'No neighborhoods found for this location' });
        }
        res.json({
            success: true,
            data: neighborhoods
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Compare multiple neighborhoods
app.post('/api/neighborhoods/compare', (req, res) => {
    try {
        const { neighborhoodIds } = req.body;

        if (!neighborhoodIds || !Array.isArray(neighborhoodIds) || neighborhoodIds.length === 0) {
            return res.status(400).json({ success: false, error: 'Please provide valid neighborhoodIds array' });
        }

        const neighborhoods = neighborhoodIds
            .map(id => db.neighborhoods.find(n => n.id === id))
            .filter(n => n !== undefined);

        if (neighborhoods.length === 0) {
            return res.status(404).json({ success: false, error: 'No neighborhoods found' });
        }

        // Create comparison object
        const comparison = {
            neighborhoods: neighborhoods,
            comparison: {
                schools: neighborhoods.map(n => ({
                    name: n.name,
                    averageRating: n.schools.averageRating
                })),
                safety: neighborhoods.map(n => ({
                    name: n.name,
                    crimeRate: n.safety.crimeRate,
                    crimeIndex: n.safety.crimeIndex
                })),
                airQuality: neighborhoods.map(n => ({
                    name: n.name,
                    aqi: n.airQuality.aqi,
                    status: n.airQuality.status
                })),
                water: neighborhoods.map(n => ({
                    name: n.name,
                    availability: n.water.availability,
                    quality: n.water.quality
                })),
                power: neighborhoods.map(n => ({
                    name: n.name,
                    availability: n.power.availability,
                    outages: n.power.avgOutageFrequency
                })),
                overallScore: neighborhoods.map(n => ({
                    name: n.name,
                    score: n.overallScore
                }))
            }
        };

        res.json({
            success: true,
            data: comparison
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get neighborhood search (by criteria)
app.post('/api/neighborhoods/search', (req, res) => {
    try {
        const { minScore, maxCrimeRate, minAirQuality, schoolRating, waterAvailability } = req.body;

        let results = db.neighborhoods;

        if (minScore) {
            results = results.filter(n => n.overallScore >= minScore);
        }

        if (maxCrimeRate) {
            results = results.filter(n => n.safety.crimeRate <= maxCrimeRate);
        }

        if (minAirQuality) {
            results = results.filter(n => n.airQuality.aqi <= minAirQuality);
        }

        if (schoolRating) {
            results = results.filter(n => n.schools.averageRating >= schoolRating);
        }

        if (waterAvailability) {
            results = results.filter(n => n.water.availability === waterAvailability);
        }

        res.json({
            success: true,
            data: results,
            count: results.length,
            filters: {
                minScore,
                maxCrimeRate,
                minAirQuality,
                schoolRating,
                waterAvailability
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// Get neighborhood insights (analytics)
app.get('/api/neighborhoods/insights/all', (req, res) => {
    try {
        const insights = {
            totalNeighborhoods: db.neighborhoods.length,
            totalPopulation: db.neighborhoods.reduce((sum, n) => sum + n.population, 0),
            averageOverallScore: (db.neighborhoods.reduce((sum, n) => sum + n.overallScore, 0) / db.neighborhoods.length).toFixed(2),
            safetyRanking: db.neighborhoods
                .sort((a, b) => a.safety.crimeRate - b.safety.crimeRate)
                .slice(0, 3)
                .map(n => ({ name: n.name, crimeRate: n.safety.crimeRate })),
            bestSchools: db.neighborhoods
                .sort((a, b) => b.schools.averageRating - a.schools.averageRating)
                .slice(0, 3)
                .map(n => ({ name: n.name, rating: n.schools.averageRating })),
            bestAirQuality: db.neighborhoods
                .sort((a, b) => a.airQuality.aqi - b.airQuality.aqi)
                .slice(0, 3)
                .map(n => ({ name: n.name, aqi: n.airQuality.aqi })),
            highestScored: db.neighborhoods
                .sort((a, b) => b.overallScore - a.overallScore)
                .slice(0, 3)
                .map(n => ({ name: n.name, score: n.overallScore }))
        };

        res.json({
            success: true,
            data: insights
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ===== END NEIGHBORHOOD RESEARCH ENDPOINTS =====

// Health check
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'LandHub API is running',
        timestamp: new Date(),
        properties: db.properties.length,
        neighborhoods: db.neighborhoods.length,
        users: db.users.length,
        inquiries: db.inquiries.length
    });
});

// ===== Error Handling =====
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found',
        path: req.path
    });
});

// ===== Start Server =====
app.listen(PORT, () => {
    console.log(`
    🏠 LandHub API Server Running!
    ================================
    Server: http://localhost:${PORT}
    API Health: http://localhost:${PORT}/api/health
    
    Available Endpoints:
    - GET    /api/properties          (all properties)
    - GET    /api/properties/:id      (specific property)
    - GET    /api/locations           (all locations)
    - POST   /api/users               (register)
    - POST   /api/users/login         (login)
    - GET    /api/users/:id           (user profile)
    - POST   /api/inquiries           (submit inquiry)
    - POST   /api/properties          (list property)
    
    🏘️ NEIGHBORHOOD RESEARCH ENDPOINTS:
    - GET    /api/neighborhoods       (all neighborhoods)
    - GET    /api/neighborhoods/:id   (specific neighborhood)
    - GET    /api/neighborhoods/location/:location (by location)
    - POST   /api/neighborhoods/compare (compare neighborhoods)
    - POST   /api/neighborhoods/search  (search by criteria)
    - GET    /api/neighborhoods/insights/all (analytics)
    
    ================================
    `);
});

module.exports = app;
