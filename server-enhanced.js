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
const CACHE_TTL_MS = 15 * 60 * 1000;

function getGeminiApiKey() {
    return (
        process.env.GEMINI_API_KEY ||
        process.env.GOOGLE_API_KEY ||
        process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
        ''
    ).trim();
}

function buildSymptomChatPrompt(userInput, conversationHistory, language) {
    const safeHistory = Array.isArray(conversationHistory)
        ? conversationHistory.slice(-8).map((entry) => ({
            role: entry?.role === 'assistant' ? 'assistant' : 'user',
            message: String(entry?.message || '').slice(0, 600)
        }))
        : [];

    return `You are Vatika's symptom support herbal assistant. You are not a doctor and you must never claim a certain medical diagnosis.

Reply in ${language}. If the user's style is mixed, match it naturally.

Your job:
1. Understand the patient's symptoms.
2. Use the patient details provided to create a clean symptom summary.
3. Offer gentle herbal remedies only for mild situations.
4. Give simple medicine-style usage guidance for each herbal remedy.
5. Recommend seeing a doctor when symptoms sound severe, prolonged, worsening, increasing, or uncertain.
6. Never promise a cure.

Red flags include chest pain, breathing trouble, fainting, severe weakness, confusion, seizures, blood in vomit or stool, severe allergic reactions, pregnancy complications, and very high or persistent fever.

Return ONLY valid JSON:
{
  "language": "${language}",
  "summary": "Short summary of the patient's current problem",
  "assistantMessage": "Empathetic helpful reply in the selected language",
  "followUpQuestions": [],
  "possibleConcern": "Non-diagnostic description",
  "herbalSupport": [
    {
      "name": "Herbal remedy name",
      "why": "Why it may help",
      "howToUse": "Simple medicine-style guidance with amount and frequency",
      "avoidWhen": "Who should avoid it"
    }
  ],
  "selfCare": ["tip 1", "tip 2"],
  "doctorRecommendation": {
    "shouldSeeDoctor": true,
    "urgency": "urgent | soon | monitor",
    "reason": "Why doctor support may be needed"
  },
  "safetyNote": "Short safety note in the selected language"
}

Rules:
- Assume the provided intake details are the main patient history.
- Keep followUpQuestions empty unless the user continues chatting after the initial intake.
- If age, main symptoms, duration, severity, and one relevant symptom detail are present, treat that as enough information for a best-effort answer.
- Do not reply with only "more information is needed" when the case sounds like a common mild problem.
- Keep herbalSupport empty or very light only when the case is genuinely unclear or risky.
- If the pattern sounds risky, say doctorRecommendation.shouldSeeDoctor true.
- Herbal support must be framed as supportive care, not a replacement for medical treatment.
- Clearly advise a doctor visit if symptoms increase, become severe, or do not improve.

Conversation history:
${JSON.stringify(safeHistory, null, 2)}

Latest patient message:
${userInput}`;
}

function buildSymptomFallback(userInput, language) {
    const details = String(userInput || '');
    const lower = details.toLowerCase();
    const isSkin = /(pimple|acne|rash|itch|skin|face)/.test(lower);
    const isCold = /(cough|cold|throat|fever|flu|runny nose|sneez)/.test(lower);
    const isDigestive = /(stomach|gas|acidity|vomit|diarrhea|constipation|digest)/.test(lower);

    const messages = {
        English: {
            assistantMessage: isSkin
                ? 'This sounds like a mild skin breakout based on the details shared. I have prepared a cautious summary, gentle herbal support, and warning signs to watch.'
                : isCold
                    ? 'This sounds like a mild upper-respiratory complaint based on the details shared. I have prepared a cautious summary, herbal support, and warning signs to watch.'
                    : isDigestive
                        ? 'This sounds like a mild digestive complaint based on the details shared. I have prepared a cautious summary, herbal support, and warning signs to watch.'
                        : 'Based on the details shared, I have prepared a cautious summary, gentle herbal support, and warning signs to watch.',
            possibleConcern: isSkin
                ? 'Possible mild acne or irritated skin.'
                : isCold
                    ? 'Possible mild seasonal cold or throat irritation.'
                    : isDigestive
                        ? 'Possible mild digestive irritation.'
                        : 'Possible mild self-limited complaint.',
            selfCare: [
                'Rest and stay hydrated.',
                'Avoid taking many remedies together at the same time.'
            ],
            safetyNote: 'Seek urgent medical help if you have chest pain, trouble breathing, fainting, severe dehydration, or rapidly worsening symptoms. Visit a doctor if symptoms increase.'
        },
        Hindi: {
            assistantMessage: isSkin
                ? 'Di hui details ke hisaab se yeh halka acne ya skin breakout lag raha hai. Maine ek short summary, herbal support aur warning signs taiyar kiye hain.'
                : isCold
                    ? 'Di hui details ke hisaab se yeh halka cold ya throat issue lag raha hai. Maine short summary, herbal support aur warning signs taiyar kiye hain.'
                    : isDigestive
                        ? 'Di hui details ke hisaab se yeh halka digestive issue lag raha hai. Maine short summary, herbal support aur warning signs taiyar kiye hain.'
                        : 'Di hui details ke hisaab se maine ek short summary, herbal support aur warning signs taiyar kiye hain.',
            possibleConcern: isSkin
                ? 'Halka acne ya irritated skin ho sakta hai.'
                : isCold
                    ? 'Halka seasonal cold ya throat irritation ho sakta hai.'
                    : isDigestive
                        ? 'Halka digestive irritation ho sakta hai.'
                        : 'Halka self-limited issue ho sakta hai.',
            selfCare: [
                'Aaram karein aur paryapt pani piyen.',
                'Ek saath bahut saare nuskhe na lein.'
            ],
            safetyNote: 'Agar chest pain, saans ki dikkat, behoshi, severe dehydration ya symptoms tez badh rahe hon to turant doctor se sampark karein. Symptoms badhne par doctor ko dikhayein.'
        },
        Hinglish: {
            assistantMessage: isSkin
                ? 'Di hui details ke hisaab se yeh mild acne ya skin breakout lag raha hai. Maine short summary, herbal support aur warning signs prepare kiye hain.'
                : isCold
                    ? 'Di hui details ke hisaab se yeh mild cold ya throat issue lag raha hai. Maine short summary, herbal support aur warning signs prepare kiye hain.'
                    : isDigestive
                        ? 'Di hui details ke hisaab se yeh mild digestive issue lag raha hai. Maine short summary, herbal support aur warning signs prepare kiye hain.'
                        : 'Di hui details ke hisaab se maine short summary, herbal support aur warning signs prepare kiye hain.',
            possibleConcern: isSkin
                ? 'Mild acne ya irritated skin ho sakta hai.'
                : isCold
                    ? 'Mild seasonal cold ya throat irritation ho sakta hai.'
                    : isDigestive
                        ? 'Mild digestive irritation ho sakta hai.'
                        : 'Mild self-limited issue ho sakta hai.',
            selfCare: [
                'Rest lo aur hydration maintain karo.',
                'Ek saath bahut saare nuskhe mat lo.'
            ],
            safetyNote: 'Agar chest pain, breathing issue, fainting, severe dehydration ya rapidly worsening symptoms ho to doctor ko urgently dikhao. Symptoms increase hon to doctor visit karo.'
        }
    };

    const selected = messages[language] || messages.English;

    const herbalSupport = isSkin ? [
        {
            name: 'Neem support',
            why: 'Neem is traditionally used for oily or acne-prone skin support.',
            howToUse: 'Use diluted neem water as a gentle face rinse once daily. Do not rub harshly.',
            avoidWhen: 'Avoid if it irritates your skin or causes burning.'
        },
        {
            name: 'Turmeric spot support',
            why: 'Turmeric may help calm mild inflammation.',
            howToUse: 'Use a very small diluted turmeric paste as a short spot application, then wash off. Use carefully to avoid staining or irritation.',
            avoidWhen: 'Avoid on broken skin or if irritation increases.'
        }
    ] : isCold ? [
        {
            name: 'Tulsi ginger tea',
            why: 'Tulsi and ginger are commonly used for mild throat and cold support.',
            howToUse: 'Take a warm cup 1 to 2 times daily in small amounts.',
            avoidWhen: 'Avoid if it worsens acidity or causes discomfort.'
        }
    ] : isDigestive ? [
        {
            name: 'Ajwain water',
            why: 'Ajwain is traditionally used for mild bloating and gas support.',
            howToUse: 'Take a small warm amount after meals once or twice daily.',
            avoidWhen: 'Avoid if symptoms are severe, persistent, or associated with repeated vomiting.'
        }
    ] : [
        {
            name: 'Tulsi support',
            why: 'Tulsi is a gentle traditional herb for general mild wellness support.',
            howToUse: 'Use a small warm infusion once daily.',
            avoidWhen: 'Stop if it worsens symptoms.'
        }
    ];

    return JSON.stringify({
        language,
        summary: isSkin
            ? 'Mild facial pimples or acne-like skin irritation based on the details shared.'
            : isCold
                ? 'Mild cold, cough, or throat-related symptoms based on the details shared.'
                : isDigestive
                    ? 'Mild digestive discomfort based on the details shared.'
                    : 'Mild symptom complaint based on the details shared.',
        assistantMessage: selected.assistantMessage,
        followUpQuestions: [],
        possibleConcern: selected.possibleConcern,
        herbalSupport,
        selfCare: selected.selfCare,
        doctorRecommendation: {
            shouldSeeDoctor: false,
            urgency: 'monitor',
            reason: language === 'Hindi' ? 'Agar takleef badhe, failne lage, ya theek na ho to doctor ko dikhayein.' : language === 'Hinglish' ? 'Agar takleef badhe, spread ho, ya theek na ho to doctor ko dikhao.' : 'Please visit a doctor if the symptoms increase, spread, become severe, or do not improve.'
        },
        safetyNote: selected.safetyNote
    });
}

function buildCacheKey(userInput, type, options = {}) {
    const parts = [type, options.language || 'default', String(userInput || '').trim()];

    if (type === 'chatbot') {
        const safeHistory = Array.isArray(options.conversationHistory)
            ? options.conversationHistory.slice(-6).map((entry) => ({
                role: entry?.role === 'assistant' ? 'assistant' : 'user',
                message: String(entry?.message || '').slice(0, 160)
            }))
            : [];

        parts.push(JSON.stringify(safeHistory));
    }

    return parts.join(':').substring(0, 800);
}

function getModelCandidates(type) {
    if (type === 'chatbot' || type === 'remedy') {
        return ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-pro-002'];
    }

    return ['gemini-2.0-flash', 'gemini-2.5-flash', 'gemini-1.5-pro-002'];
}

function getGenerationConfig(type) {
    if (type === 'chatbot') {
        return {
            temperature: 0.35,
            topP: 0.85,
            topK: 32,
            maxOutputTokens: 1400
        };
    }

    if (type === 'remedy') {
        return {
            temperature: 0.55,
            topP: 0.9,
            topK: 40,
            maxOutputTokens: 1800
        };
    }

    return {
        temperature: 0.6,
        topP: 0.9,
        topK: 40,
        maxOutputTokens: 1600
    };
}

// Enhanced AI Response Function
async function getAIResponse(userInput, type, options = {}) {
    try {
        const cacheKey = buildCacheKey(userInput, type, options);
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
        const modelNames = getModelCandidates(type);
        const generationConfig = getGenerationConfig(type);
        
        let lastError = null;
        for (const modelName of modelNames) {
            try {
                console.log(`🔄 Trying model: ${modelName}`);
                const model = genAI.getGenerativeModel({ 
                    model: modelName,
                    generationConfig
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

Provide planting guide for: ${userInput}`,

                    chatbot: buildSymptomChatPrompt(
                        userInput,
                        options.conversationHistory,
                        options.language || 'English'
                    )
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
                    setTimeout(() => cache.delete(cacheKey), CACHE_TTL_MS);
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
                            setTimeout(() => cache.delete(cacheKey), CACHE_TTL_MS);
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
            }),

            chatbot: buildSymptomFallback(userInput, options.language || 'English')
        };
        
        const fallbackResponse = fallbacks[type] || fallbacks.herb;
        cache.set(cacheKey, fallbackResponse);
        setTimeout(() => cache.delete(cacheKey), CACHE_TTL_MS);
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
        const { userInput, queryType, conversationHistory, language } = req.body;
        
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
        
        const response = await getAIResponse(userInput, type, {
            conversationHistory,
            language
        });
        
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
