import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenerativeAI } from '@google/generative-ai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Cache with type-specific keys
const cache = new Map();

function getGeminiApiKey() {
    return (
        process.env.GEMINI_API_KEY ||
        process.env.GOOGLE_API_KEY ||
        process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
        ''
    ).trim();
}

// Enhanced AI Response Function
async function getAIResponse(userInput, type) {
    try {
        // FIX: Include type in cache key to prevent mixing
        const cacheKey = `${type}:${userInput}`.substring(0, 100);
        if (cache.has(cacheKey)) {
            console.log('📦 Using cached response for:', cacheKey);
            return cache.get(cacheKey);
        }

        const apiKey = getGeminiApiKey();
        if (!apiKey) {
            throw new Error('Set GEMINI_API_KEY, GOOGLE_API_KEY, or GOOGLE_GENERATIVE_AI_API_KEY in your .env file');
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        
        // Prefer current stable Gemini models and keep one legacy fallback.
        const modelNames = [
            "gemini-2.5-flash",
            "gemini-2.0-flash",
            "gemini-1.5-pro-002"
        ];
        
        let lastError = null;
        for (const modelName of modelNames) {
            try {
                console.log(`🔄 Trying model: ${modelName}`);
                const model = genAI.getGenerativeModel({ 
                    model: modelName,
                    generationConfig: {
                        temperature: 0.8,  // Higher for more creative, dynamic responses
                        topP: 0.9,
                        topK: 40,
                        maxOutputTokens: 2048,
                    }
                });

                // Dynamic prompts for each type
                const prompts = {
                    herb: `You are an expert Ayurvedic herbalist. Return ONLY valid JSON for this herb detail:

{
  "id": "herb-id-in-lowercase",
  "name": "Common Name",
  "botanicalName": "Scientific Name",
  "image": "fas fa-leaf",
  "description": "Detailed description about the herb and its traditional uses",
  "habitat": "Natural habitat and growing conditions",
  "ecological": "Ecological importance and role",
  "cultural": "Cultural and spiritual significance",
  "medicinalUses": [
    {"icon": "fas fa-brain", "title": "Specific Use 1", "description": "Detailed benefits and applications"},
    {"icon": "fas fa-heart", "title": "Specific Use 2", "description": "Detailed benefits and applications"}
  ],
  "howToUse": "Practical preparation and usage instructions",
  "precautions": "Safety information and contraindications"
}

Provide detailed information about: ${userInput}`,

                    remedy: `You are an experienced Ayurvedic doctor. Create a SPECIFIC, detailed natural remedy. Return ONLY valid JSON:

{
  "id": "remedy-unique-id",
  "name": "Creative Remedy Name Specific to the Condition",
  "symptoms": ["primary symptom", "secondary symptom", "related symptoms"],
  "description": "Detailed explanation of how this remedy works and its traditional use for this specific condition",
  "ingredients": [
    {"name": "Specific Herb 1", "quantity": "exact measurement with unit", "icon": "fas fa-leaf"},
    {"name": "Specific Herb 2", "quantity": "exact measurement with unit", "icon": "fas fa-root-alt"},
    {"name": "Specific Ingredient 3", "quantity": "exact measurement with unit", "icon": "fas fa-seedling"},
    {"name": "Specific Ingredient 4", "quantity": "exact measurement with unit", "icon": "fas fa-tint"}
  ],
  "instructions": [
    "Step 1: Detailed preparation instruction",
    "Step 2: Detailed mixing/cooking instruction", 
    "Step 3: Detailed application/consumption instruction",
    "Step 4: Detailed storage/follow-up instruction"
  ],
  "benefits": "Comprehensive list of specific health benefits for this condition",
  "frequency": "Specific usage frequency, timing, and duration recommendations"
}

Create a unique Ayurvedic remedy for: ${userInput}. Make it specific to this condition with authentic ingredients and detailed instructions.`,

                    plant: `You are a gardening expert with Ayurvedic knowledge. Return ONLY valid JSON:

{
  "name": "Plant Name",
  "growingSeason": "Specific best seasons and conditions",
  "sunlight": "Detailed sunlight requirements",
  "water": "Specific watering schedule and amount",
  "soil": "Soil type, pH, and preparation details",
  "specialInstructions": "Detailed care instructions and troubleshooting",
  "harvestTime": "Specific timing and methods for optimal medicinal properties"
}

Provide planting guide for: ${userInput}`
                };

                const prompt = prompts[type];
                console.log(`🚀 Sending ${type} prompt for: "${userInput}"`);
                
                const result = await model.generateContent(prompt);
                const response = await result.response;
                let text = response.text();

                // Clean the response
                text = text.replace(/```json\s*|\s*```/g, '').trim();
                
                console.log('=== AI RAW RESPONSE ===');
                console.log('First 300 chars:', text.substring(0, 300));
                console.log('=== END AI RESPONSE ===');
                
                // Enhanced JSON parsing with better error handling
                try {
                    const parsed = JSON.parse(text);
                    console.log('✅ Successfully parsed JSON with keys:', Object.keys(parsed));
                    
                    // Cache with type-specific key
                    cache.set(cacheKey, text);
                    setTimeout(() => cache.delete(cacheKey), 60 * 60 * 1000);
                    return text;
                } catch (parseError) {
                    console.log('❌ JSON Parse Error:', parseError.message);
                    // Try to extract JSON from the response
                    const jsonMatch = text.match(/\{[\s\S]*\}/);
                    if (jsonMatch) {
                        try {
                            const extractedJson = JSON.parse(jsonMatch[0]);
                            console.log('✅ Extracted valid JSON from response');
                            cache.set(cacheKey, JSON.stringify(extractedJson));
                            return JSON.stringify(extractedJson);
                        } catch (e) {
                            console.log('❌ Could not extract valid JSON');
                        }
                    }
                    throw new Error('Invalid JSON response from AI');
                }

            } catch (modelError) {
                lastError = modelError;
                console.log(`❌ Model ${modelName} failed:`, modelError.message);
                continue; // Try next model
            }
        }

        // If all models fail, use intelligent fallbacks
        console.log('🎯 Using intelligent fallback for:', type);
        const fallbacks = {
            herb: JSON.stringify({
                id: `herb-${userInput.toLowerCase().replace(/\s+/g, '-')}`,
                name: userInput,
                botanicalName: "Scientific information unavailable",
                image: "fas fa-leaf",
                description: `${userInput} is a valued medicinal plant in traditional healing systems with various therapeutic properties.`,
                habitat: "Grows in suitable climatic conditions with proper care",
                ecological: "Contributes to biodiversity and ecosystem balance",
                cultural: "Respected in traditional medicine practices",
                medicinalUses: [
                    {"icon": "fas fa-heartbeat", "title": "Health Support", "description": "Supports overall wellness and vitality"},
                    {"icon": "fas fa-shield-alt", "title": "Natural Healing", "description": "Aids the body's natural healing processes"}
                ],
                howToUse: "Consult traditional preparation methods for optimal use",
                precautions: "Seek professional advice before medicinal use"
            }),
            
            remedy: JSON.stringify({
                id: `remedy-${userInput.toLowerCase().replace(/\s+/g, '-')}`,
                name: `Ayurvedic ${userInput} Solution`,
                symptoms: [userInput.toLowerCase(), "related discomfort", "associated issues"],
                description: `This traditional formulation combines herbs known for addressing ${userInput} through holistic Ayurvedic principles.`,
                ingredients: [
                    {"name": "Turmeric", "quantity": "1 teaspoon", "icon": "fas fa-root-alt"},
                    {"name": "Ginger", "quantity": "1-inch piece", "icon": "fas fa-root-alt"},
                    {"name": "Tulsi Leaves", "quantity": "8-10 leaves", "icon": "fas fa-leaf"},
                    {"name": "Honey", "quantity": "1 tablespoon", "icon": "fas fa-honey-pot"},
                    {"name": "Warm Water", "quantity": "1 cup", "icon": "fas fa-tint"}
                ],
                instructions: [
                    "Prepare all ingredients as specified",
                    "Combine in traditional preparation method",
                    "Follow proper mixing and cooking techniques",
                    "Use as directed for therapeutic benefits"
                ],
                benefits: `Supports relief from ${userInput}, promotes natural healing, and enhances overall wellbeing`,
                frequency: "Use as needed based on condition severity and professional guidance"
            }),
            
            plant: JSON.stringify({
                name: userInput.split(' in ')[0] || userInput,
                growingSeason: "Ideal during suitable growing seasons",
                sunlight: "Appropriate sunlight exposure required",
                water: "Regular watering with proper drainage",
                soil: "Fertile, well-draining soil mixture",
                specialInstructions: "Follow traditional cultivation practices for optimal growth",
                harvestTime: "Harvest at proper maturity for best medicinal value"
            })
        };
        
        const fallbackResponse = fallbacks[type] || fallbacks.herb;
        cache.set(cacheKey, fallbackResponse);
        return fallbackResponse;

    } catch (error) {
        console.error('Final AI Error:', error.message);
        
        // Ultimate fallback
        return JSON.stringify({
            id: "service-unavailable",
            name: "Service Temporarily Unavailable",
            description: "AI service is currently experiencing issues. Please try again later.",
            error: "Please check your API key and connection"
        });
    }
}

// API endpoint
app.post("/api/query", async (req, res) => {
    try {
        const { userInput, queryType } = req.body;
        
        console.log('🔍 DEBUG - Received:', { userInput, queryType });
        
        if (!userInput) {
            return res.status(400).json({ 
                error: "User input is required",
                status: "error"
            });
        }

        // Use the actual queryType from frontend
        const type = queryType || 'herb';
        
        console.log(`🎯 Processing as: ${type} with input: "${userInput}"`);
        
        const response = await getAIResponse(userInput, type);
        
        res.json({ 
            reply: response,
            type: type,
            status: "success"
        });
        
    } catch (error) {
        console.error('Server Error:', error.message);
        res.status(500).json({ 
            error: error.message,
            status: "error",
            tip: "Please check your API key and try again"
        });
    }
});

// Health check
app.get('/health', (req, res) => {
    const apiKey = getGeminiApiKey();
    res.json({ 
        status: 'OK', 
        message: 'Enhanced AI Herbalist Server',
        geminiConfigured: !!apiKey,
        timestamp: new Date().toISOString()
    });
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/ai-herbalist', (req, res) => {
    res.sendFile(path.join(__dirname, 'ai-herbalist.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`
🎯 Enhanced AI Server running on http://localhost:${PORT}
🔍 Health: http://localhost:${PORT}/health

🚀 Using Gemini 2.5 Flash for dynamic responses
🌿 Remedies are now dynamic and specific to each condition!
    `);
});
