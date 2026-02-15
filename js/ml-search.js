// ML-powered search functionality for herbs
class HerbSearch {
    constructor() {
        this.herbs = herbData;
        this.searchIndex = this.buildSearchIndex();
        this.synonyms = this.buildSynonyms();
    }

    // Build search index with keywords from herb data
    buildSearchIndex() {
        const index = {};
        
        this.herbs.forEach(herb => {
            const keywords = [
                herb.name.toLowerCase(),
                herb.botanicalName.toLowerCase(),
                ...herb.medicinalUses.flatMap(use => [
                    use.title.toLowerCase(),
                    use.description.toLowerCase()
                ]),
                herb.description.toLowerCase(),
                herb.habitat.toLowerCase()
            ].join(' ').split(/\s+/);
            
            index[herb.id] = new Set(keywords);
        });
        
        return index;
    }

    // Build synonym dictionary for better search
    buildSynonyms() {
        return {
            'headache': ['migraine', 'head pain', 'head ache'],
            'stress': ['anxiety', 'tension', 'worry', 'nervousness'],
            'immunity': ['immune', 'defense', 'resistance'],
            'digestion': ['stomach', 'gut', 'indigestion', 'bloating', 'digestive'],
            'skin': ['acne', 'eczema', 'rash', 'dermatitis'],
            'cold': ['flu', 'fever', 'cough', 'sore throat'],
            'pain': ['ache', 'sore', 'inflammation'],
            'sleep': ['insomnia', 'rest', 'slumber'],
            'energy': ['fatigue', 'tired', 'vitality'],
            'memory': ['brain', 'focus', 'concentration'],
            'respiratory': ['lungs', 'breathing', 'asthma', 'bronchitis']
        };
    }

    // Expand query with synonyms
    expandQuery(query) {
        const words = query.toLowerCase().split(/\s+/);
        const expanded = new Set(words);
        
        words.forEach(word => {
            if (this.synonyms[word]) {
                this.synonyms[word].forEach(synonym => expanded.add(synonym));
            }
        });
        
        return Array.from(expanded);
    }

    // Calculate similarity score using TF-IDF like approach
    calculateScore(herbId, queryTerms) {
        let score = 0;
        const herbKeywords = this.searchIndex[herbId];
        
        queryTerms.forEach(term => {
            if (herbKeywords.has(term)) {
                score += 2; // Exact match bonus
            } else {
                // Partial match and fuzzy matching
                for (const keyword of herbKeywords) {
                    if (keyword.includes(term) || term.includes(keyword)) {
                        score += 1;
                        break;
                    }
                }
            }
        });
        
        return score;
    }

    // Main search function
    search(query) {
        if (!query.trim()) {
            return this.herbs.slice(0, 12); // Return all herbs if empty query
        }

        const queryTerms = this.expandQuery(query);
        const results = this.herbs.map(herb => ({
            herb,
            score: this.calculateScore(herb.id, queryTerms)
        }));

        // Filter and sort by score
        return results
            .filter(result => result.score > 0)
            .sort((a, b) => b.score - a.score)
            .map(result => result.herb);
    }

    // Find similar herbs based on medicinal uses
    findSimilarHerbs(herbId, limit = 4) {
        const targetHerb = this.herbs.find(h => h.id === herbId);
        if (!targetHerb) return [];

        const targetUses = new Set(targetHerb.medicinalUses.map(use => use.title.toLowerCase()));

        const similar = this.herbs
            .filter(herb => herb.id !== herbId)
            .map(herb => {
                const herbUses = new Set(herb.medicinalUses.map(use => use.title.toLowerCase()));
                const commonUses = [...targetUses].filter(use => herbUses.has(use)).length;
                return { herb, score: commonUses };
            })
            .filter(result => result.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map(result => result.herb);

        return similar;
    }
}

// Initialize search functionality
let herbSearch;

document.addEventListener('DOMContentLoaded', function() {
    herbSearch = new HerbSearch();
    initializeSearch();
});

function initializeSearch() {
    const searchInput = document.getElementById('herbSearch');
    const searchButton = document.getElementById('searchHerbs');
    const suggestionTags = document.querySelectorAll('.suggestion-tag');

    // Search on button click
    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }

    // Search on Enter key
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        // Real-time search with debouncing
        let timeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(timeout);
            timeout = setTimeout(performSearch, 500);
        });
    }

    // Setup suggestion tags
    suggestionTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const searchText = this.getAttribute('data-search');
            if (searchInput) {
                searchInput.value = searchText;
                performSearch();
            }
        });
    });
}

function performSearch() {
    const searchInput = document.getElementById('herbSearch');
    const herbGrid = document.getElementById('herbGrid');
    
    if (!searchInput || !herbGrid) return;

    const query = searchInput.value.trim();
    
    // Remove existing search results info
    const existingInfo = document.querySelector('.search-results-info');
    if (existingInfo) {
        existingInfo.remove();
    }

    if (query === '') {
        // If search is empty, show featured herbs
        displayFeaturedHerbs();
        return;
    }

    const results = herbSearch.search(query);
    displaySearchResults(results, query);
}

function displaySearchResults(results, query) {
    const herbGrid = document.getElementById('herbGrid');
    
    if (results.length === 0) {
        herbGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No herbs found for "${query}"</h3>
                <p>Try searching with different keywords or browse our featured herbs.</p>
            </div>
        `;
        return;
    }

    herbGrid.innerHTML = results.map(herb => `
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

    // Add search results info only if there's a query
    if (query) {
        const resultsInfo = document.createElement('div');
        resultsInfo.className = 'search-results-info';
        resultsInfo.innerHTML = `<p>Found ${results.length} herbs matching "${query}"</p>`;
        herbGrid.parentNode.insertBefore(resultsInfo, herbGrid);
    }
}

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