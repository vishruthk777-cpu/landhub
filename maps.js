// LandHub Maps - Location-based Property Discovery with Leaflet.js
// Displays properties from backend API with real coordinates and amenities

const API_URL = 'http://localhost:5500/api';

// Enhanced Location Data with Complete Details
const locationData = {
    downtown: {
        mapId: 'map-downtown',
        name: 'Downtown District',
        city: 'New York',
        state: 'NY',
        zipcode: '10001-10080',
        address: '34th to 59th Street, Manhattan',
        coordinates: [40.7128, -74.0060],
        zoom: 13,
        propertyCount: 5,
        avgPrice: '$150,000'
    },
    suburban: {
        mapId: 'map-suburban',
        name: 'Suburban Area',
        city: 'Queens',
        state: 'NY',
        zipcode: '11375-11385',
        address: 'Forest Hills to Elmhurst',
        coordinates: [40.7589, -73.9855],
        zoom: 12,
        propertyCount: 8,
        avgPrice: '$200,000'
    },
    rural: {
        mapId: 'map-rural',
        name: 'Rural Region',
        city: 'Dutchess County',
        state: 'NY',
        zipcode: '12601-12699',
        address: 'Poughkeepsie Area',
        coordinates: [40.8448, -74.3052],
        zoom: 11,
        propertyCount: 12,
        avgPrice: '$100,000'
    },
    tech: {
        mapId: 'map-tech',
        name: 'Tech Hub',
        city: 'San Jose',
        state: 'CA',
        zipcode: '95101-95199',
        address: 'Silicon Valley District',
        coordinates: [37.3886, -122.0822],
        zoom: 12,
        propertyCount: 6,
        avgPrice: '$500,000'
    },
    coastal: {
        mapId: 'map-coastal',
        name: 'Coastal Area',
        city: 'Miami Beach',
        state: 'FL',
        zipcode: '33101-33199',
        address: 'Beachfront South Beach',
        coordinates: [40.5731, -73.9712],
        zoom: 12,
        propertyCount: 4,
        avgPrice: '$350,000'
    },
    elite: {
        mapId: 'map-elite',
        name: 'Elite Community',
        city: 'New York',
        state: 'NY',
        zipcode: '10021-10028',
        address: 'Upper East Side, Manhattan',
        coordinates: [40.7282, -74.0076],
        zoom: 13,
        propertyCount: 3,
        avgPrice: '$1,200,000'
    }
};

// Initialize all maps when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAllMaps();
});

// Initialize all location maps
function initializeAllMaps() {
    const locations = Object.keys(locationData);
    locations.forEach(key => {
        const location = locationData[key];
        initializeMapWithBackendData(location);
    });
}

// Initialize a single map with Leaflet and fetch backend data
function initializeMapWithBackendData(location) {
    // Check if map container exists
    const mapElement = document.getElementById(location.mapId);
    if (!mapElement) return;

    // Create map instance centered on location coordinates
    const map = L.map(location.mapId).setView(location.coordinates, location.zoom);

    // Add OpenStreetMap tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19,
        opacity: 0.85
    }).addTo(map);

    // Fetch properties from backend for this location
    fetchAndDisplayProperties(map, location);

    // Ensure map responsive on window resize
    setTimeout(() => map.invalidateSize(), 100);
}

// Fetch properties from backend and display on map
async function fetchAndDisplayProperties(map, location) {
    try {
        const response = await fetch(`${API_URL}/properties`);
        const result = await response.json();

        if (result.success) {
            const properties = result.data.filter(p => p.location === Object.keys(locationData).find(key => locationData[key].name === location.name));
            addPropertyMarkersToMap(map, properties, location);
        }
    } catch (error) {
        console.error('Error fetching properties:', error);
    }
}

// Add property markers to map
function addPropertyMarkersToMap(map, properties, locationConfig) {
    properties.forEach((property, index) => {
        if (property.coordinates && property.coordinates.length === 2) {
            const marker = L.marker(property.coordinates, {
                title: property.title,
                opacity: 0.9
            }).addTo(map);

            // Create popup with complete property and location information
            const popupContent = `
                <div style="font-size: 11px; width: 240px;">
                    <strong>${property.title}</strong><br>
                    <span style="color: #ec4899; font-weight: bold;">💰 Fair Price: $${property.fairPrice}</span><br>
                    <span style="color: #999; text-decoration: line-through;">Original: $${property.originalPrice}</span><br>
                    <span style="color: #10b981; font-weight: bold;">✓ Save ${Math.round((property.originalPrice-property.fairPrice)/property.originalPrice*100)}%</span><br>
                    <hr style="margin: 8px 0; border: none; border-top: 1px solid #e0e0e0;">
                    <span style="color: #666;"><strong>📍 Location Details:</strong></span><br>
                    <span style="color: #666; font-size: 10px;">${locationConfig.name}, ${locationConfig.city}, ${locationConfig.state}</span><br>
                    <span style="color: #666; font-size: 10px;">📮 ${locationConfig.zipcode}</span><br>
                    <span style="color: #6366f1;">📐 ${property.size}</span><br>
                    <span style="color: #6366f1;">🏢 ${property.type}</span>
                </div>
            `;
            marker.bindPopup(popupContent);

            // Add custom icon styling
            const customIcon = L.divIcon({
                className: 'custom-marker',
                html: `<div style="background: linear-gradient(135deg, #6366f1, #ec4899); color: white; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; font-weight: bold; border: 3px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.3); font-size: 14px;">${index + 1}</div>`,
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });
            
            marker.setIcon(customIcon);

            // Show popup on hover
            marker.on('mouseover', function() {
                this.openPopup();
            });
            marker.on('mouseout', function() {
                this.closePopup();
            });

            // Click to show full property details
            marker.on('click', function() {
                showPropertyModal(property);
            });
        }
    });

    // Add location marker (center point) with detailed info
    L.circleMarker(locationConfig.coordinates, {
        radius: 7,
        fillColor: '#ec4899',
        color: '#fff',
        weight: 3,
        opacity: 1,
        fillOpacity: 0.9
    }).addTo(map).bindPopup(`
        <div style="font-size: 11px; width: 220px;">
            <strong style="color: #6366f1; font-size: 13px;">${locationConfig.name}</strong><br>
            <hr style="margin: 6px 0; border: none; border-top: 1px solid #e0e0e0;">
            <span style="color: #333;"><strong>${locationConfig.city}, ${locationConfig.state}</strong></span><br>
            <span style="color: #666;">📮 ZIP: ${locationConfig.zipcode}</span><br>
            <span style="color: #666;">📍 ${locationConfig.address}</span><br>
            <span style="color: #666;">Coordinates: [${locationConfig.coordinates[0].toFixed(4)}, ${locationConfig.coordinates[1].toFixed(4)}]</span><br>
            <hr style="margin: 6px 0; border: none; border-top: 1px solid #e0e0e0;">
            <span style="color: #10b981; font-weight: bold;">📌 ${properties.length} Properties Available</span><br>
            <span style="color: #6366f1;">💰 Average Price: ${locationConfig.avgPrice}</span>
        </div>
    `);
}

// Show property details modal
function showPropertyModal(property) {
    const savings = property.originalPrice - property.fairPrice;
    const message = `
📍 ${property.title}
Location: ${property.location}

💰 Original Price: $${property.originalPrice}
✨ Fair Price: $${property.fairPrice}
💵 You Save: $${savings}

📊 Details:
• Size: ${property.size}
• Type: ${property.type}
• Description: ${property.description}

👤 Seller: ${property.seller.name}
📧 Email: ${property.seller.email}
📞 Phone: ${property.seller.phone}

✅ Why LandHub Fair Price?
• No hidden charges
• Market-based valuation
• Direct seller connection
• Legal support included

👉 Click OK to schedule viewing!`;
    
    alert(message);
}

// Make maps responsive on window resize
window.addEventListener('resize', function() {
    setTimeout(function() {
        const locations = Object.keys(locationData);
        locations.forEach(key => {
            const location = locationData[key];
            const mapElement = document.getElementById(location.mapId);
            if (mapElement && mapElement._leaflet_map) {
                mapElement._leaflet_map.invalidateSize();
            }
        });
    }, 100);
});

// Export for external use
window.LandHubMaps = {
    locationData: locationData,
    fetchAndDisplayProperties: fetchAndDisplayProperties,
    showPropertyModal: showPropertyModal
};
