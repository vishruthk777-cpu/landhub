// ===== NEIGHBORHOOD RESEARCH MODULE =====
// Handles neighborhood data display, comparison, and research

const NEIGHBORHOOD_API = `${API_URL}/neighborhoods`;

// ===== MAIN FUNCTIONS =====

// Load and display all neighborhoods
async function loadAllNeighborhoods() {
    try {
        const response = await fetch(NEIGHBORHOOD_API);
        const result = await response.json();
        
        if (result.success && result.data.length > 0) {
            displayNeighborhoodGrid(result.data);
            initializeComparisonTool(result.data);
        }
    } catch (error) {
        console.error('Error loading neighborhoods:', error);
    }
}

// Display neighborhood grid
function displayNeighborhoodGrid(neighborhoods) {
    const grid = document.querySelector('.neighborhood-grid');
    if (!grid) return;
    
    grid.innerHTML = neighborhoods.map(nbd => `
        <div class="neighborhood-card" data-id="${nbd.id}" data-name="${nbd.name}">
            <div class="neighborhood-header">
                <h3>${nbd.name}</h3>
                <div class="neighborhood-score">
                    <div class="score-circle">${nbd.overallScore}</div>
                    <span>Overall Score</span>
                </div>
            </div>
            
            <div class="neighborhood-meta">
                <span class="population">👥 ${(nbd.population / 1000).toFixed(0)}K people</span>
                <span class="stage">${nbd.developmentStage}</span>
            </div>
            
            <p class="neighborhood-description">${nbd.description}</p>
            
            <div class="neighborhood-highlights">
                <div class="highlight">
                    <span class="label">Schools</span>
                    <span class="value">⭐ ${nbd.schools.averageRating}</span>
                </div>
                <div class="highlight">
                    <span class="label">Safety</span>
                    <span class="value">${nbd.safety.crimeIndex}</span>
                </div>
                <div class="highlight">
                    <span class="label">Air Quality</span>
                    <span class="value">AQI ${nbd.airQuality.aqi}</span>
                </div>
                <div class="highlight">
                    <span class="label">Water</span>
                    <span class="value">${nbd.water.availability}</span>
                </div>
                <div class="highlight">
                    <span class="label">Power</span>
                    <span class="value">${nbd.power.availability}</span>
                </div>
                <div class="highlight">
                    <span class="label">Price Range</span>
                    <span class="value">${nbd.priceRange}</span>
                </div>
            </div>
            
            <div class="neighborhood-actions">
                <button class="btn-view-details" onclick="showNeighborhoodDetails('${nbd.id}')">
                    View Details
                </button>
                <button class="btn-compare" onclick="toggleComparisonCheckbox('${nbd.id}')">
                    Compare
                </button>
            </div>
        </div>
    `).join('');
}

// Show detailed neighborhood information
async function showNeighborhoodDetails(neighborhoodId) {
    try {
        const response = await fetch(`${NEIGHBORHOOD_API}/${neighborhoodId}`);
        const result = await response.json();
        
        if (result.success) {
            const nbd = result.data;
            openNeighborhoodModal(nbd);
        }
    } catch (error) {
        console.error('Error loading neighborhood details:', error);
    }
}

// Open detailed modal
function openNeighborhoodModal(neighborhood) {
    const modal = document.querySelector('.neighborhood-detail-modal');
    if (!modal) return;
    
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close" onclick="closeNeighborhoodModal()">&times;</button>
            
            <h2>${neighborhood.name}</h2>
            <p class="development-stage">${neighborhood.developmentStage}</p>
            <p class="modal-description">${neighborhood.description}</p>
            
            <div class="detail-grid">
                <!-- SCHOOLS SECTION -->
                <div class="detail-section">
                    <h3>🎓 Schools & Education</h3>
                    <div class="overall-rating">Average Rating: ⭐ ${neighborhood.schools.averageRating}/5</div>
                    
                    <div class="school-list">
                        <h4>Primary Schools</h4>
                        ${neighborhood.schools.primary.map(school => `
                            <div class="school-item">
                                <div class="school-name">${school.name}</div>
                                <div class="school-info">
                                    <span>⭐ ${school.rating}/5</span>
                                    <span>${school.distance}</span>
                                    <span>${school.type}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="school-list">
                        <h4>Secondary Schools</h4>
                        ${neighborhood.schools.secondary.map(school => `
                            <div class="school-item">
                                <div class="school-name">${school.name}</div>
                                <div class="school-info">
                                    <span>⭐ ${school.rating}/5</span>
                                    <span>${school.distance}</span>
                                    <span>${school.type}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- SAFETY SECTION -->
                <div class="detail-section">
                    <h3>🛡️ Safety & Security</h3>
                    <div class="safety-metrics">
                        <div class="metric">
                            <span class="metric-label">Crime Rate</span>
                            <span class="metric-value">${neighborhood.safety.crimeRate} per 1000</span>
                        </div>
                        <div class="metric">
                            <span class="metric-label">Crime Index</span>
                            <span class="metric-value">${neighborhood.safety.crimeIndex}</span>
                        </div>
                        <div class="metric">
                            <span class="metric-label">Police Stations</span>
                            <span class="metric-value">${neighborhood.safety.policeStations}</span>
                        </div>
                        <div class="metric">
                            <span class="metric-label">CCTV Coverage</span>
                            <span class="metric-value">${neighborhood.safety.cctv}</span>
                        </div>
                    </div>
                    
                    <div class="crime-breakdown">
                        <h4>Crime Breakdown (per 1000)</h4>
                        <div class="breakdown-item">
                            <span>Theft</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${neighborhood.safety.crimeBreakdown.theft * 100}%"></div>
                            </div>
                            <span>${neighborhood.safety.crimeBreakdown.theft}</span>
                        </div>
                        <div class="breakdown-item">
                            <span>Assault</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${neighborhood.safety.crimeBreakdown.assault * 100}%"></div>
                            </div>
                            <span>${neighborhood.safety.crimeBreakdown.assault}</span>
                        </div>
                        <div class="breakdown-item">
                            <span>Fraud</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${neighborhood.safety.crimeBreakdown.fraud * 100}%"></div>
                            </div>
                            <span>${neighborhood.safety.crimeBreakdown.fraud}</span>
                        </div>
                    </div>
                </div>
                
                <!-- AIR QUALITY SECTION -->
                <div class="detail-section">
                    <h3>💨 Air Quality & Environment</h3>
                    <div class="air-quality-box" style="border-left-color: ${getAQIColor(neighborhood.airQuality.aqi)}">
                        <div class="aqi-large">${neighborhood.airQuality.aqi}</div>
                        <div class="aqi-status">${neighborhood.airQuality.status}</div>
                        <div class="aqi-trend">Trend: ${neighborhood.airQuality.trend}</div>
                    </div>
                    
                    <div class="pollutant-metrics">
                        <div class="pollutant">
                            <span>PM2.5</span>
                            <span>${neighborhood.airQuality.pm25} µg/m³</span>
                        </div>
                        <div class="pollutant">
                            <span>PM10</span>
                            <span>${neighborhood.airQuality.pm10} µg/m³</span>
                        </div>
                        <div class="pollutant">
                            <span>NO₂</span>
                            <span>${neighborhood.airQuality.no2} ppb</span>
                        </div>
                    </div>
                </div>
                
                <!-- WATER SECTION -->
                <div class="detail-section">
                    <h3>💧 Water Supply & Quality</h3>
                    <div class="utility-metrics">
                        <div class="utility-item">
                            <span class="label">Availability</span>
                            <span class="value">${neighborhood.water.availability}</span>
                        </div>
                        <div class="utility-item">
                            <span class="label">Supply Hours</span>
                            <span class="value">${neighborhood.water.supplyHours}</span>
                        </div>
                        <div class="utility-item">
                            <span class="label">Quality</span>
                            <span class="value">${neighborhood.water.quality}</span>
                        </div>
                        <div class="utility-item">
                            <span class="label">Water Hardness</span>
                            <span class="value">${neighborhood.water.hardness}</span>
                        </div>
                        <div class="utility-item">
                            <span class="label">Cut Frequency</span>
                            <span class="value">${neighborhood.water.waterCutFrequency}</span>
                        </div>
                        <div class="utility-item">
                            <span class="label">Storage System</span>
                            <span class="value">${neighborhood.water.storage}</span>
                        </div>
                    </div>
                </div>
                
                <!-- POWER SECTION -->
                <div class="detail-section">
                    <h3>⚡ Power & Electricity</h3>
                    <div class="utility-metrics">
                        <div class="utility-item">
                            <span class="label">Availability</span>
                            <span class="value">${neighborhood.power.availability}</span>
                        </div>
                        <div class="utility-item">
                            <span class="label">Supply Hours</span>
                            <span class="value">${neighborhood.power.supplyHours}</span>
                        </div>
                        <div class="utility-item">
                            <span class="label">Outage Frequency</span>
                            <span class="value">${neighborhood.power.avgOutageFrequency}</span>
                        </div>
                        <div class="utility-item">
                            <span class="label">Outage Duration</span>
                            <span class="value">${neighborhood.power.outageHours}</span>
                        </div>
                        <div class="utility-item">
                            <span class="label">Backup Options</span>
                            <span class="value">${neighborhood.power.backupOptions}</span>
                        </div>
                    </div>
                </div>
                
                <!-- INFRASTRUCTURE SECTION -->
                <div class="detail-section">
                    <h3>🏗️ Infrastructure & Development</h3>
                    
                    <div class="infrastructure-subsection">
                        <h4>Current Projects</h4>
                        ${neighborhood.infrastructure.currentProjects.map(project => `
                            <div class="project-item">
                                <div class="project-name">${project.name}</div>
                                <div class="project-status">
                                    <span class="status-badge">${project.status}</span>
                                    <span class="completion">Completion: ${project.completion}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="infrastructure-subsection">
                        <h4>Future Projects</h4>
                        ${neighborhood.infrastructure.futureProjects.map(project => `
                            <div class="project-item">
                                <div class="project-name">${project.name}</div>
                                <div class="project-timeline">Timeline: ${project.timeline}</div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="connectivity-info">
                        <div><strong>Connectivity:</strong> ${neighborhood.infrastructure.connectivity}</div>
                        <div><strong>Road Quality:</strong> ${neighborhood.infrastructure.roadsQuality}</div>
                    </div>
                </div>
            </div>
            
            <div class="recommendation-box">
                <h4>💡 Recommendation</h4>
                <p>${neighborhood.recommendations}</p>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// Close modal
function closeNeighborhoodModal() {
    const modal = document.querySelector('.neighborhood-detail-modal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// ===== COMPARISON TOOLS =====

let comparisonList = [];

// Toggle comparison checkbox
function toggleComparisonCheckbox(neighborhoodId) {
    const card = document.querySelector(`[data-id="${neighborhoodId}"]`);
    if (!card) return;
    
    const checkbox = card.querySelector('.comparison-checkbox');
    const isChecked = checkbox ? checkbox.checked : false;
    
    if (isChecked) {
        comparisonList = comparisonList.filter(id => id !== neighborhoodId);
    } else {
        if (comparisonList.length < 3) {
            comparisonList.push(neighborhoodId);
        } else {
            alert('You can compare up to 3 neighborhoods');
            return;
        }
    }
    
    updateComparisonUI();
    
    if (comparisonList.length > 0) {
        performComparison();
    }
}

// Update comparison UI
function updateComparisonUI() {
    const comparisonBtn = document.querySelector('.comparison-button');
    if (comparisonBtn) {
        comparisonBtn.textContent = `Compare (${comparisonList.length}/3)`;
        comparisonBtn.style.opacity = comparisonList.length > 0 ? '1' : '0.5';
    }
}

// Perform comparison
async function performComparison() {
    if (comparisonList.length === 0) return;
    
    try {
        const response = await fetch(`${NEIGHBORHOOD_API}/compare`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ neighborhoodIds: comparisonList })
        });
        
        const result = await response.json();
        if (result.success) {
            displayComparisonTable(result.data);
        }
    } catch (error) {
        console.error('Error comparing neighborhoods:', error);
    }
}

// Display comparison table
function displayComparisonTable(comparisonData) {
    const container = document.querySelector('.comparison-results');
    if (!container) return;
    
    const neighborhoods = comparisonData.neighborhoods;
    const comparison = comparisonData.comparison;
    
    let html = `
        <div class="comparison-header">
            <h3>Neighborhood Comparison</h3>
            <button onclick="clearComparison()" class="btn-clear">Clear</button>
        </div>
        
        <div class="comparison-table-container">
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th>Criteria</th>
                        ${neighborhoods.map(n => `<th>${n.name}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    <!-- SCHOOLS -->
                    <tr class="comparison-row-schools">
                        <td class="criteria-label">School Rating</td>
                        ${comparison.schools.map(s => `
                            <td>⭐ ${s.averageRating}</td>
                        `).join('')}
                    </tr>
                    
                    <!-- SAFETY -->
                    <tr class="comparison-row-safety">
                        <td class="criteria-label">Crime Rate (per 1000)</td>
                        ${comparison.safety.map(s => `
                            <td>${s.crimeRate}</td>
                        `).join('')}
                    </tr>
                    
                    <tr class="comparison-row-safety">
                        <td class="criteria-label">Crime Index</td>
                        ${comparison.safety.map(s => `
                            <td>${s.crimeIndex}</td>
                        `).join('')}
                    </tr>
                    
                    <!-- AIR QUALITY -->
                    <tr class="comparison-row-air">
                        <td class="criteria-label">Air Quality (AQI)</td>
                        ${comparison.airQuality.map(a => `
                            <td>${a.aqi} (${a.status})</td>
                        `).join('')}
                    </tr>
                    
                    <!-- WATER -->
                    <tr class="comparison-row-water">
                        <td class="criteria-label">Water Availability</td>
                        ${comparison.water.map(w => `
                            <td>${w.availability}</td>
                        `).join('')}
                    </tr>
                    
                    <tr class="comparison-row-water">
                        <td class="criteria-label">Water Quality</td>
                        ${comparison.water.map(w => `
                            <td>${w.quality}</td>
                        `).join('')}
                    </tr>
                    
                    <!-- POWER -->
                    <tr class="comparison-row-power">
                        <td class="criteria-label">Power Availability</td>
                        ${comparison.power.map(p => `
                            <td>${p.availability}</td>
                        `).join('')}
                    </tr>
                    
                    <tr class="comparison-row-power">
                        <td class="criteria-label">Power Outages</td>
                        ${comparison.power.map(p => `
                            <td>${p.outages}</td>
                        `).join('')}
                    </tr>
                    
                    <!-- OVERALL SCORE -->
                    <tr class="comparison-row-score">
                        <td class="criteria-label"><strong>Overall Score</strong></td>
                        ${comparison.overallScore.map(s => `
                            <td><strong>${s.score}</strong></td>
                        `).join('')}
                    </tr>
                </tbody>
            </table>
        </div>
    `;
    
    container.innerHTML = html;
    container.classList.add('active');
}

// Clear comparison
function clearComparison() {
    comparisonList = [];
    document.querySelector('.comparison-results').classList.remove('active');
    updateComparisonUI();
    document.querySelectorAll('.comparison-checkbox').forEach(cb => cb.checked = false);
}

// Initialize comparison tool
function initializeComparisonTool(neighborhoods) {
    // Setup comparison button
    const comparisonBtn = document.querySelector('.comparison-button');
    if (comparisonBtn) {
        comparisonBtn.addEventListener('click', () => {
            const results = document.querySelector('.comparison-results');
            if (results) {
                results.classList.toggle('active');
            }
        });
    }
}

// ===== SEARCH & FILTER =====

// Handle neighborhood search from form
async function handleNeighborhoodSearch(event) {
    event.preventDefault();
    
    try {
        const minScore = document.getElementById('minScore')?.value || 0;
        const maxCrimeRate = document.getElementById('maxCrimeRate')?.value || 10;
        const minAirQuality = document.getElementById('minAirQuality')?.value || 500;
        const schoolRating = document.getElementById('schoolRating')?.value || 0;
        const waterAvailability = document.getElementById('waterAvailability')?.value || '';
        
        const filters = {
            minScore: parseFloat(minScore),
            maxCrimeRate: parseFloat(maxCrimeRate),
            maxAQI: parseFloat(minAirQuality),
            minSchoolRating: parseFloat(schoolRating),
            waterAvailability: waterAvailability
        };
        
        // Clear search results first
        const resultSummary = document.querySelector('.search-result-summary');
        if (resultSummary) {
            resultSummary.remove();
        }
        
        await searchNeighborhoods(filters);
    } catch (error) {
        console.error('Error handling neighborhood search:', error);
    }
}

// Search neighborhoods by criteria
async function searchNeighborhoods(filters) {
    try {
        const response = await fetch(`${NEIGHBORHOOD_API}/search`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(filters)
        });
        
        const result = await response.json();
        if (result.success) {
            displayNeighborhoodGrid(result.data);
            console.log(`Found ${result.count} neighborhoods matching criteria`);
        }
    } catch (error) {
        console.error('Error searching neighborhoods:', error);
    }
}

// Get neighborhood insights
async function loadNeighborhoodInsights() {
    try {
        const response = await fetch(`${NEIGHBORHOOD_API}/insights/all`);
        const result = await response.json();
        
        if (result.success) {
            displayInsights(result.data);
        }
    } catch (error) {
        console.error('Error loading insights:', error);
    }
}

// Display insights
function displayInsights(insights) {
    const container = document.querySelector('.neighborhood-insights');
    if (!container) return;
    
    container.innerHTML = `
        <div class="insights-header">
            <h3>Neighborhood Insights & Rankings</h3>
        </div>
        
        <div class="insights-grid">
            <div class="insight-card">
                <h4>📊 Overall Statistics</h4>
                <div class="stat">
                    <span>Total Neighborhoods</span>
                    <span class="stat-value">${insights.totalNeighborhoods}</span>
                </div>
                <div class="stat">
                    <span>Total Population</span>
                    <span class="stat-value">${(insights.totalPopulation / 1000).toFixed(0)}K</span>
                </div>
                <div class="stat">
                    <span>Average Score</span>
                    <span class="stat-value">${insights.averageOverallScore}</span>
                </div>
            </div>
            
            <div class="insight-card">
                <h4>🛡️ Safest Areas</h4>
                ${insights.safetyRanking.map((area, i) => `
                    <div class="ranking-item">
                        <span class="rank">#${i + 1}</span>
                        <span class="name">${area.name}</span>
                        <span class="value">Crime: ${area.crimeRate}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="insight-card">
                <h4>🎓 Best Schools</h4>
                ${insights.bestSchools.map((school, i) => `
                    <div class="ranking-item">
                        <span class="rank">#${i + 1}</span>
                        <span class="name">${school.name}</span>
                        <span class="value">⭐ ${school.rating}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="insight-card">
                <h4>💨 Best Air Quality</h4>
                ${insights.bestAirQuality.map((air, i) => `
                    <div class="ranking-item">
                        <span class="rank">#${i + 1}</span>
                        <span class="name">${air.name}</span>
                        <span class="value">AQI ${air.aqi}</span>
                    </div>
                `).join('')}
            </div>
            
            <div class="insight-card">
                <h4>⭐ Top Neighborhoods</h4>
                ${insights.highestScored.map((nbd, i) => `
                    <div class="ranking-item">
                        <span class="rank">#${i + 1}</span>
                        <span class="name">${nbd.name}</span>
                        <span class="value">Score: ${nbd.score}</span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

// Get AQI color based on value
function getAQIColor(aqi) {
    if (aqi <= 50) return '#10b981'; // Green - Good
    if (aqi <= 100) return '#f59e0b'; // Yellow - Moderate
    if (aqi <= 150) return '#f97316'; // Orange - Unhealthy for sensitive
    if (aqi <= 200) return '#ef4444'; // Red - Unhealthy
    if (aqi <= 300) return '#991b1b'; // Dark Red - Very unhealthy
    return '#4b0082'; // Purple - Hazardous
}

// ===== INITIALIZATION =====

// ===== PLACE & LOCATION SEARCH FUNCTIONS =====

// Search for places and nearby locations
async function searchPlaces() {
    const searchInput = document.getElementById('placeSearchInput');
    
    if (!searchInput) {
        console.error('Search input element not found');
        return;
    }
    
    const query = searchInput.value.trim();
    
    if (!query) {
        alert('Please enter a place, category, or location to search');
        return;
    }
    
    try {
        // Fetch neighborhoods with filtering based on search
        const response = await fetch(NEIGHBORHOOD_API);
        const result = await response.json();
        
        if (result.success && result.data.length > 0) {
            const filteredNeighborhoods = filterNeighborhoodsByPlaces(result.data, query);
            
            if (filteredNeighborhoods.length > 0) {
                displayNeighborhoodGrid(filteredNeighborhoods);
                displaySearchResults(query, filteredNeighborhoods);
            } else {
                const grid = document.querySelector('.neighborhood-grid');
                if (grid) {
                    grid.innerHTML = `
                        <div class="no-results">
                            <p>No neighborhoods found with "${query}"</p>
                            <p>Try searching for schools, parks, hospitals, restaurants, or other amenities</p>
                        </div>
                    `;
                }
            }
        }
    } catch (error) {
        console.error('Error searching places:', error);
        alert('Error searching for places. Please try again.');
    }
}

// Filter neighborhoods by place/location search
function filterNeighborhoodsByPlaces(neighborhoods, query) {
    const lowerQuery = query.toLowerCase();
    
    return neighborhoods.filter(nbd => {
        // Check neighborhood name and description
        if (nbd.name.toLowerCase().includes(lowerQuery) || 
            nbd.description.toLowerCase().includes(lowerQuery)) {
            return true;
        }
        
        // Check schools
        if (nbd.schools.primary.some(s => s.name.toLowerCase().includes(lowerQuery)) ||
            nbd.schools.secondary.some(s => s.name.toLowerCase().includes(lowerQuery))) {
            return true;
        }
        
        // Check for amenity type searches (schools, hospitals, parks, restaurants)
        if (lowerQuery.includes('school') && nbd.schools.averageRating > 0) return true;
        if (lowerQuery.includes('hospital') && nbd.healthcare) return true;
        if (lowerQuery.includes('park') && nbd.parks) return true;
        if (lowerQuery.includes('restaurant') && nbd.dining) return true;
        if (lowerQuery.includes('shopping') && nbd.shopping) return true;
        if (lowerQuery.includes('cafe') && nbd.cafes) return true;
        if (lowerQuery.includes('gym') && nbd.fitness) return true;
        if (lowerQuery.includes('market') && nbd.markets) return true;
        if (lowerQuery.includes('transport') && nbd.transportation) return true;
        
        return false;
    });
}

// Display search results
function displaySearchResults(query, neighborhoods) {
    const resultHeader = document.querySelector('.neighborhoods-container');
    if (!resultHeader) return;
    
    const resultSummary = document.createElement('div');
    resultSummary.className = 'search-result-summary';
    resultSummary.innerHTML = `
        <div class="result-info">
            <p>Found <strong>${neighborhoods.length}</strong> neighborhood(s) matching "<strong>${query}</strong>"</p>
            <button class="clear-search-btn" onclick="clearSearchResults()">Clear Search</button>
        </div>
    `;
    
    const existingSummary = document.querySelector('.search-result-summary');
    if (existingSummary) {
        existingSummary.remove();
    }
    
    resultHeader.insertBefore(resultSummary, resultHeader.firstChild);
}

// Clear search results
function clearSearchResults() {
    document.getElementById('placeSearchInput').value = '';
    loadAllNeighborhoods();
    
    const resultSummary = document.querySelector('.search-result-summary');
    if (resultSummary) {
        resultSummary.remove();
    }
}

// Show autocomplete suggestions
function showSearchSuggestions(query) {
    const suggestionsContainer = document.getElementById('searchSuggestions');
    if (!suggestionsContainer) return;
    
    const lowerQuery = query.toLowerCase();
    
    const categories = [
        { name: 'Schools', icon: '🎓', query: 'school' },
        { name: 'Hospitals', icon: '🏥', query: 'hospital' },
        { name: 'Parks & Recreation', icon: '🌳', query: 'park' },
        { name: 'Restaurants', icon: '🍽️', query: 'restaurant' },
        { name: 'Shopping Centers', icon: '🛍️', query: 'shopping' },
        { name: 'Cafes', icon: '☕', query: 'cafe' },
        { name: 'Gyms & Fitness', icon: '💪', query: 'gym' },
        { name: 'Markets', icon: '🛒', query: 'market' },
        { name: 'Public Transport', icon: '🚌', query: 'transport' }
    ];
    
    const suggestions = categories
        .filter(cat => cat.name.toLowerCase().includes(lowerQuery) || cat.query.includes(lowerQuery))
        .map(cat => `
            <div class="suggestion-item" onclick="selectSuggestion('${cat.query}')">
                <span class="suggestion-icon">${cat.icon}</span>
                <span class="suggestion-text">${cat.name}</span>
            </div>
        `).join('');
    
    if (suggestions) {
        suggestionsContainer.innerHTML = suggestions;
        suggestionsContainer.style.display = 'block';
    }
}

// Select suggestion and search
function selectSuggestion(query) {
    const searchInput = document.getElementById('placeSearchInput');
    if (searchInput) {
        searchInput.value = query;
    }
    const suggestions = document.getElementById('searchSuggestions');
    if (suggestions) {
        suggestions.style.display = 'none';
    }
    searchPlaces();
}

// Initialize search functionality
function initializeSearchFunctionality() {
    const placeSearchInput = document.getElementById('placeSearchInput');
    const searchSuggestions = document.getElementById('searchSuggestions');
    
    if (!placeSearchInput) return;
    
    // Input event listener for autocomplete
    placeSearchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        
        if (query.length > 1) {
            showSearchSuggestions(query);
        } else if (searchSuggestions) {
            searchSuggestions.style.display = 'none';
        }
    });
    
    // Enter key to search
    placeSearchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            searchPlaces();
        }
    });
    
    // Click outside to close suggestions
    document.addEventListener('click', (e) => {
        if (searchSuggestions && 
            !e.target.closest('.place-search-bar') && 
            searchSuggestions.style.display !== 'none') {
            searchSuggestions.style.display = 'none';
        }
    });
}

// ===== INITIALIZATION =====

// Initialize on page load - SINGLE LISTENER
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏘️ Neighborhood module loaded');
    loadAllNeighborhoods();
    loadNeighborhoodInsights();
    initializeSearchFunctionality();
});

// Export for use
window.showNeighborhoodDetails = showNeighborhoodDetails;
window.closeNeighborhoodModal = closeNeighborhoodModal;
window.toggleComparisonCheckbox = toggleComparisonCheckbox;
window.performComparison = performComparison;
window.clearComparison = clearComparison;
window.searchNeighborhoods = searchNeighborhoods;
window.handleNeighborhoodSearch = handleNeighborhoodSearch;
window.searchPlaces = searchPlaces;
window.clearSearchResults = clearSearchResults;
window.selectSuggestion = selectSuggestion;
window.showSearchSuggestions = showSearchSuggestions;
