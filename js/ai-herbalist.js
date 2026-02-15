class AIHerbalist {
    constructor() {
        this.apiUrl = 'http://localhost:3000/api/query';
        this.init();
    }

    init() {
        // Add enter key support
        this.addEnterKeySupport('herbInput', this.fetchHerb.bind(this));
        this.addEnterKeySupport('remedyInput', this.fetchRemedy.bind(this));
        this.addEnterKeySupport('plantInput', this.fetchPlant.bind(this));
    }

    addEnterKeySupport(inputId, callback) {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') callback();
            });
        }
    }

    async fetchHerb() {
        await this.makeRequest('herb');
    }

    async fetchRemedy() {
        await this.makeRequest('remedy');
    }

    async fetchPlant() {
        await this.makeRequest('plant');
    }

    async makeRequest(type) {
        const input = document.getElementById(`${type}Input`);
        const button = document.getElementById(`${type}Button`);
        const resultDiv = document.getElementById(`${type}Result`);

        const userInput = input.value.trim();
        
        if (!userInput) {
            this.showError(resultDiv, `Please enter a ${type} name`);
            return;
        }

        this.showLoading(resultDiv, `Getting ${type} information...`);
        this.setButtonLoading(button, true);

        try {
            const response = await fetch(this.apiUrl, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    userInput: userInput,
                    queryType: type 
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || `Request failed with status ${response.status}`);
            }

            if (data.status === "success") {
                const result = JSON.parse(data.reply);
                this[`display${this.capitalize(type)}Result`](result);
            } else {
                throw new Error(data.error || "Unknown error occurred");
            }

        } catch (error) {
            console.error('API Error:', error);
            this.showError(resultDiv, this.getErrorMessage(error));
        } finally {
            this.setButtonLoading(button, false);
        }
    }

    displayHerbResult(herb) {
        const resultDiv = document.getElementById("herbResult");
        
        resultDiv.innerHTML = `
            <div class="herb-detail">
                <div class="herb-header">
                    <h3>${herb.name}</h3>
                    <p class="botanical-name">${herb.botanicalName}</p>
                </div>
                
                <div class="herb-section">
                    <h4><i class="fas fa-info-circle"></i> Description</h4>
                    <p>${herb.description}</p>
                </div>

                <div class="herb-section">
                    <h4><i class="fas fa-globe-asia"></i> Habitat & Growth</h4>
                    <p><strong>Habitat:</strong> ${herb.habitat}</p>
                    <p><strong>Ecological Role:</strong> ${herb.ecological}</p>
                    <p><strong>Cultural Significance:</strong> ${herb.cultural}</p>
                </div>

                <div class="herb-section">
                    <h4><i class="fas fa-heartbeat"></i> Medicinal Uses</h4>
                    <div class="medicinal-uses">
                        ${herb.medicinalUses.map(use => `
                            <div class="use-item">
                                <div class="use-icon">
                                    <i class="${use.icon}"></i>
                                </div>
                                <div class="use-content">
                                    <strong>${use.title}</strong>
                                    <p>${use.description}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="herb-section">
                    <h4><i class="fas fa-mortar-pestle"></i> How to Use</h4>
                    <p>${herb.howToUse}</p>
                </div>

                <div class="herb-section precautions">
                    <h4><i class="fas fa-exclamation-triangle"></i> Precautions</h4>
                    <p>${herb.precautions}</p>
                </div>
            </div>
        `;
        resultDiv.style.display = 'block';
    }

    displayRemedyResult(remedyData) {
    const resultDiv = document.getElementById("remedyResult");
    
    // Check if it's an array or single object
    const remedies = Array.isArray(remedyData) ? remedyData : [remedyData];
    
    if (!remedies.length || !remedies[0]) {
        this.showError(resultDiv, "No remedy data received");
        return;
    }

    resultDiv.innerHTML = remedies.map(remedy => `
        <div class="remedy-detail">
            <div class="remedy-header">
                <h3>${remedy.name || 'Natural Remedy'}</h3>
                ${remedy.symptoms ? `<p class="remedy-symptoms"><strong>For:</strong> ${Array.isArray(remedy.symptoms) ? remedy.symptoms.join(', ') : remedy.symptoms}</p>` : ''}
            </div>

            <div class="remedy-section">
                <h4><i class="fas fa-info-circle"></i> Description</h4>
                <p>${remedy.description || 'Remedy description not available'}</p>
            </div>

            ${remedy.ingredients && Array.isArray(remedy.ingredients) && remedy.ingredients.length > 0 ? `
            <div class="remedy-section">
                <h4><i class="fas fa-seedling"></i> Ingredients</h4>
                <div class="ingredients-grid">
                    ${remedy.ingredients.map(ingredient => `
                        <div class="ingredient-item">
                            <i class="${ingredient.icon || 'fas fa-leaf'}"></i>
                            <div class="ingredient-info">
                                <strong>${ingredient.name || 'Ingredient'}</strong>
                                <span>${ingredient.quantity || 'As needed'}</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}

            ${remedy.instructions && Array.isArray(remedy.instructions) && remedy.instructions.length > 0 ? `
            <div class="remedy-section">
                <h4><i class="fas fa-list-ol"></i> Instructions</h4>
                <ol class="instructions-list">
                    ${remedy.instructions.map(step => `<li>${step || 'Preparation step'}</li>`).join('')}
                </ol>
            </div>
            ` : ''}

            ${remedy.benefits ? `
            <div class="remedy-section">
                <h4><i class="fas fa-star"></i> Benefits</h4>
                <p>${remedy.benefits}</p>
            </div>
            ` : ''}

            ${remedy.frequency ? `
            <div class="remedy-section">
                <h4><i class="fas fa-clock"></i> Frequency</h4>
                <p>${remedy.frequency}</p>
            </div>
            ` : ''}
        </div>
    `).join('<hr class="remedy-divider">');
    
    resultDiv.style.display = 'block';
}

    displayPlantResult(plant) {
        const resultDiv = document.getElementById("plantResult");
        
        resultDiv.innerHTML = `
            <div class="plant-detail">
                <div class="plant-header">
                    <h3>${plant.name} - Growing Guide</h3>
                </div>

                <div class="plant-grid">
                    <div class="plant-info-item">
                        <i class="fas fa-calendar-alt"></i>
                        <div>
                            <strong>Growing Season</strong>
                            <p>${plant.growingSeason}</p>
                        </div>
                    </div>

                    <div class="plant-info-item">
                        <i class="fas fa-sun"></i>
                        <div>
                            <strong>Sunlight</strong>
                            <p>${plant.sunlight}</p>
                        </div>
                    </div>

                    <div class="plant-info-item">
                        <i class="fas fa-tint"></i>
                        <div>
                            <strong>Water</strong>
                            <p>${plant.water}</p>
                        </div>
                    </div>

                    <div class="plant-info-item">
                        <i class="fas fa-mountain"></i>
                        <div>
                            <strong>Soil</strong>
                            <p>${plant.soil}</p>
                        </div>
                    </div>

                    <div class="plant-info-item full-width">
                        <i class="fas fa-clipboard-list"></i>
                        <div>
                            <strong>Special Instructions</strong>
                            <p>${plant.specialInstructions}</p>
                        </div>
                    </div>

                    <div class="plant-info-item full-width">
                        <i class="fas fa-hourglass-half"></i>
                        <div>
                            <strong>Harvest Time</strong>
                            <p>${plant.harvestTime}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        resultDiv.style.display = 'block';
    }

    showLoading(resultDiv, message) {
        resultDiv.innerHTML = `
            <div class="ai-loading">
                <i class="fas fa-spinner fa-spin"></i>
                <p>${message}</p>
            </div>
        `;
        resultDiv.style.display = 'block';
    }

    showError(resultDiv, message) {
        resultDiv.innerHTML = `
            <div class="ai-error">
                <i class="fas fa-exclamation-circle"></i>
                <div>
                    <strong>Error</strong>
                    <p>${message}</p>
                </div>
            </div>
        `;
        resultDiv.style.display = 'block';
    }

    setButtonLoading(button, isLoading) {
        const buttonTexts = {
            herbButton: '<i class="fas fa-search"></i> Get Herb Details',
            remedyButton: '<i class="fas fa-mortar-pestle"></i> Find Remedies', 
            plantButton: '<i class="fas fa-tree"></i> Get Planting Guide'
        };

        if (isLoading) {
            button.disabled = true;
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        } else {
            button.disabled = false;
            button.innerHTML = buttonTexts[button.id];
        }
    }

    getErrorMessage(error) {
        if (error.message.includes('Failed to fetch') || error.message.includes('Network')) {
            return "Cannot connect to AI server. Please make sure the server is running on http://localhost:3000";
        }
        if (error.message.includes('AI service unavailable')) {
            return "AI service is currently unavailable. Please check your API key and try again.";
        }
        return error.message || "An unexpected error occurred";
    }

    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
    }
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    window.aiHerbalist = new AIHerbalist();
});

// Global functions for buttons
function fetchHerb() { window.aiHerbalist.fetchHerb(); }
function fetchRemedy() { window.aiHerbalist.fetchRemedy(); }
function fetchPlant() { window.aiHerbalist.fetchPlant(); }