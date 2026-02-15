// Main JavaScript functionality for Vatika website

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize based on current page
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'index.html':
        case '':
            initializeHomepage();
            break;
        case 'herb_detail.html':
            initializeHerbDetail();
            break;
        case 'remedies.html':
            initializeRemedyFinder();
            break;
        case 'plantguide.html':
            initializePlantGuide();
            break;
    }
});

// Homepage Initialization
function initializeHomepage() {
    displayFeaturedHerbs();
}

// Display Featured Herbs on Homepage
function displayFeaturedHerbs() {
    const herbGrid = document.getElementById('herbGrid');
    
    if (!herbGrid) return;
    
    // Display first 12 herbs as featured
    const featuredHerbs = herbData.slice(0, 12);
    
    herbGrid.innerHTML = featuredHerbs.map(herb => `
        <div class="herb-card">
            <div class="herb-image">
                <i class="${herb.image}"></i>
            </div>
            <div class="herb-content">
                <h3>${herb.name}</h3>
                <p>${herb.description.substring(0, 100)}...</p>
                <div class="herb-meta">
                    <div class="meta-item">
                        <i class="fas fa-globe-asia"></i>
                        <span>${herb.habitat.substring(0, 50)}...</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-heartbeat"></i>
                        <span>${herb.medicinalUses.map(use => use.title).join(', ')}</span>
                    </div>
                </div>
                <a href="herb_detail.html?herb=${herb.id}" class="btn-secondary">View Details</a>
            </div>
        </div>
    `).join('');
}

// ... rest of main.js remains the same

// Herb Detail Page Initialization
function initializeHerbDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const herbId = urlParams.get('herb');
    
    if (herbId) {
        displayHerbDetail(herbId);
    } else {
        // Redirect to homepage if no herb specified
        window.location.href = 'index.html';
    }
}

// Display Herb Details
function displayHerbDetail(herbId) {
    const herb = herbData.find(h => h.id === herbId);
    const detailContent = document.getElementById('herbDetailContent');
    
    if (!herb || !detailContent) {
        window.location.href = 'index.html';
        return;
    }
    
    detailContent.innerHTML = `
        <div class="herb-detail-card">
            <div class="herb-detail-header">
                <h2>${herb.name}</h2>
                <p class="botanical-name">${herb.botanicalName}</p>
                <div class="herb-image">
                    <i class="${herb.image}"></i>
                </div>
            </div>
            <div class="herb-detail-body">
                <div class="herb-section">
                    <h3>Description</h3>
                    <p>${herb.description}</p>
                </div>
                
                <div class="herb-section">
                    <h3>Habitat</h3>
                    <p>${herb.habitat}</p>
                </div>
                
                <div class="herb-section">
                    <h3>Key Importance</h3>
                    <div class="importance-grid">
                        <div class="importance-item">
                            <h4><i class="fas fa-leaf"></i> Ecological</h4>
                            <p>${herb.ecological}</p>
                        </div>
                        <div class="importance-item">
                            <h4><i class="fas fa-pray"></i> Cultural/Spiritual</h4>
                            <p>${herb.cultural}</p>
                        </div>
                    </div>
                </div>
                
                <div class="herb-section">
                    <h3>Medicinal Uses</h3>
                    <ul class="uses-list">
                        ${herb.medicinalUses.map(use => `
                            <li>
                                <i class="${use.icon}"></i>
                                <div>
                                    <strong>${use.title}:</strong> ${use.description}
                                </div>
                            </li>
                        `).join('')}
                    </ul>
                </div>
                
                <div class="herb-section">
                    <h3>How to Use</h3>
                    <p>${herb.howToUse}</p>
                </div>
                
                <div class="herb-section">
                    <h3>Precautions</h3>
                    <div class="warning-note">
                        <i class="fas fa-exclamation-triangle"></i>
                        <p>${herb.precautions}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Remedy Finder Initialization
function initializeRemedyFinder() {
    const searchButton = document.getElementById('searchRemedies');
    const symptomInput = document.getElementById('symptomInput');
    
    if (searchButton && symptomInput) {
        searchButton.addEventListener('click', searchRemedies);
        symptomInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchRemedies();
            }
        });
    }
}

// Search Remedies Function
function searchRemedies() {
    const symptomInput = document.getElementById('symptomInput');
    const resultsSection = document.getElementById('resultsSection');
    const searchTerm = document.getElementById('searchTerm');
    const remedyResults = document.getElementById('remedyResults');
    
    if (!symptomInput || !symptomInput.value.trim()) {
        alert('Please enter a health issue to search for remedies.');
        return;
    }
    
    const searchQuery = symptomInput.value.trim().toLowerCase();
    
    // Find remedies that match the search query
    const matchedRemedies = remedyData.filter(remedy => 
        remedy.symptoms.some(symptom => 
            symptom.toLowerCase().includes(searchQuery) || 
            searchQuery.includes(symptom.toLowerCase())
        )
    );
    
    // Display results
    if (matchedRemedies.length > 0) {
        searchTerm.textContent = searchQuery;
        resultsSection.style.display = 'block';
        
        remedyResults.innerHTML = matchedRemedies.map(remedy => `
            <div class="remedy-card">
                <h4>${remedy.name}</h4>
                <p>${remedy.description}</p>
                
                <h5><i class="fas fa-seedling"></i> Herbs & Ingredients Required:</h5>
                <ul class="ingredients-list">
                    ${remedy.ingredients.map(ingredient => `
                        <li>
                            <i class="${ingredient.icon}"></i>
                            <strong>${ingredient.name}:</strong> ${ingredient.quantity}
                        </li>
                    `).join('')}
                </ul>
                
                <h5><i class="fas fa-list-ol"></i> Instructions:</h5>
                <ol class="instructions-list">
                    ${remedy.instructions.map(instruction => `
                        <li>${instruction}</li>
                    `).join('')}
                </ol>
                
                <div class="remedy-benefits">
                    <h5><i class="fas fa-heart"></i> Benefits:</h5>
                    <p>${remedy.benefits}</p>
                </div>
                
                <div class="remedy-frequency">
                    <h5><i class="fas fa-clock"></i> Frequency:</h5>
                    <p>${remedy.frequency}</p>
                </div>
            </div>
        `).join('');
    } else {
        resultsSection.style.display = 'block';
        searchTerm.textContent = searchQuery;
        remedyResults.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h4>No remedies found for "${searchQuery}"</h4>
                <p>Try searching for common health issues like: headache, cough, indigestion, stress, etc.</p>
            </div>
        `;
    }
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// Plant Guide Initialization
function initializePlantGuide() {
    const searchButton = document.getElementById('searchLocation');
    const locationInput = document.getElementById('locationInput');
    
    if (searchButton && locationInput) {
        searchButton.addEventListener('click', searchLocation);
        locationInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchLocation();
            }
        });
    }
}

// Search Location Function
function searchLocation() {
    const locationInput = document.getElementById('locationInput');
    const locationResults = document.getElementById('locationResults');
    const locationName = document.getElementById('locationName');
    const herbLocationResults = document.getElementById('herbLocationResults');
    
    if (!locationInput || !locationInput.value.trim()) {
        alert('Please enter a city or place name in India.');
        return;
    }
    
    const searchQuery = locationInput.value.trim().toLowerCase();
    
    // Find locations that match the search query
    const matchedLocation = locationData.find(location => 
        location.name.toLowerCase().includes(searchQuery) || 
        searchQuery.includes(location.name.toLowerCase())
    );
    
    // Display results
    if (matchedLocation) {
        locationName.textContent = matchedLocation.name;
        locationResults.style.display = 'block';
        
        herbLocationResults.innerHTML = `
            <div class="location-info">
                <h4>Climate & Growing Conditions</h4>
                <div class="growing-info">
                    <p><strong>Climate:</strong> ${matchedLocation.climate}</p>
                    <p><strong>Temperature Range:</strong> ${matchedLocation.temperature}</p>
                    <p><strong>Annual Rainfall:</strong> ${matchedLocation.rainfall}</p>
                    <p><strong>Soil Type:</strong> ${matchedLocation.soilType}</p>
                </div>
            </div>
            <h4>Recommended Herbs for ${matchedLocation.name}</h4>
            ${matchedLocation.herbs.map(herb => `
                <div class="location-herb-card">
                    <h5>${herb.name}</h5>
                    <div class="growing-info">
                        <p><strong>Growing Season:</strong> ${herb.growingSeason}</p>
                        <p><strong>Sunlight:</strong> ${herb.sunlight}</p>
                        <p><strong>Water:</strong> ${herb.water}</p>
                        <p><strong>Soil:</strong> ${herb.soil}</p>
                        <p><strong>Special Instructions:</strong> ${herb.specialInstructions}</p>
                        <p><strong>Harvest Time:</strong> ${herb.harvestTime}</p>
                    </div>
                </div>
            `).join('')}
        `;
    } else {
        locationResults.style.display = 'block';
        locationName.textContent = searchQuery;
        herbLocationResults.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h4>No planting information found for "${searchQuery}"</h4>
                <p>Try searching for major Indian cities like: Delhi, Mumbai, Chennai, Kolkata, Bangalore, etc.</p>
            </div>
        `;
    }
    
    // Scroll to results
    locationResults.scrollIntoView({ behavior: 'smooth' });
}

// Add some additional CSS for elements not covered in the main CSS
const additionalStyles = `
    .importance-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 1rem;
    }
    
    .importance-item {
        background: #f5f5f5;
        padding: 1rem;
        border-radius: 4px;
    }
    
    .importance-item h4 {
        color: #2d5a27;
        margin-bottom: 0.5rem;
        display: flex;
        align-items: center;
        gap: 8px;
    }
    
    .warning-note {
        background: #fff3cd;
        border: 1px solid #ffeaa7;
        border-radius: 4px;
        padding: 1rem;
        display: flex;
        align-items: flex-start;
        gap: 10px;
    }
    
    .warning-note i {
        color: #f39c12;
    }
    
    .no-results {
        text-align: center;
        padding: 2rem;
        background: white;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    
    .no-results i {
        font-size: 3rem;
        color: #ddd;
        margin-bottom: 1rem;
    }
    
    @media (max-width: 768px) {
        .importance-grid {
            grid-template-columns: 1fr;
        }
    }
`;

// Inject additional styles
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);