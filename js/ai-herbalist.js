class AIHerbalist {
    constructor() {
        this.languageStorageKey = 'vatika-chatbot-language';
        this.apiUrl = `${window.location.origin}/api/query`;
        this.chatHistory = [];
        this.intakeAnswers = {};
        this.initialAssessmentDone = false;
        this.chatOpen = false;
        this.isFullscreen = false;
        this.intakeQuestions = [];
        this.dynamicQuestions = [];
        this.currentQuestionIndex = 0;
        this.init();
    }

    init() {
        this.intakeQuestions = this.getLocalizedIntakeQuestions(this.getSelectedLanguage());
        this.addEnterKeySupport('herbInput', () => this.fetchHerb());
        this.addEnterKeySupport('remedyInput', () => this.fetchRemedy());
        this.addEnterKeySupport('plantInput', () => this.fetchPlant());
        this.addEnterKeySupport('chatbotInput', (event) => this.handleChatbotEnter(event));
        this.bindChatbotToggle();
        this.bindLanguageSelector();
        this.seedChatbot();
    }

    getSelectedLanguage() {
        const select = document.getElementById('chatbotLanguage');
        const stored = window.localStorage.getItem(this.languageStorageKey);
        return select?.value || stored || 'English';
    }

    getLocalizedIntakeQuestions(language) {
        const questions = {
            English: [
                {
                    key: 'age',
                    question: 'What is the patient age?',
                    placeholder: 'Example: 28'
                },
                {
                    key: 'gender',
                    question: 'What is the patient gender?',
                    placeholder: 'Example: Male, Female, Other',
                    quickReplies: ['Male', 'Female', 'Other']
                },
                {
                    key: 'symptoms',
                    question: 'What symptoms are you having right now?',
                    placeholder: 'Example: sore throat, cough, mild fever'
                }
            ],
            Hindi: [
                {
                    key: 'age',
                    question: 'Rogi ki age kya hai?',
                    placeholder: 'Udaharan: 28'
                },
                {
                    key: 'gender',
                    question: 'Rogi ka gender kya hai?',
                    placeholder: 'Udaharan: Male, Female, Other',
                    quickReplies: ['Male', 'Female', 'Other']
                },
                {
                    key: 'symptoms',
                    question: 'Abhi kaun se symptoms ho rahe hain?',
                    placeholder: 'Udaharan: sore throat, cough, halka fever'
                }
            ],
            Hinglish: [
                {
                    key: 'age',
                    question: 'Patient ki age kya hai?',
                    placeholder: 'Example: 28'
                },
                {
                    key: 'gender',
                    question: 'Patient ka gender kya hai?',
                    placeholder: 'Example: Male, Female, Other',
                    quickReplies: ['Male', 'Female', 'Other']
                },
                {
                    key: 'symptoms',
                    question: 'Abhi kya symptoms ho rahe hain?',
                    placeholder: 'Example: sore throat, cough, mild fever'
                }
            ]
        };

        return questions[language] || questions.English;
    }

    getLanguageCopy(language) {
        const copy = {
            English: {
                intro: 'I will first ask a few basic questions one by one, then I will create your symptom summary, suggest gentle herbal medicine support, and tell you when a doctor visit is needed.',
                chooseLanguage: 'Choose language',
                currentStep: 'Please answer the current step.',
                followUpPlaceholder: 'Add more details or ask a follow-up question...',
                followUpPrompt: 'You can now add extra details or ask another health question.',
                genericPlaceholder: 'Type your answer here...',
                patientDetails: 'Patient Details',
                symptomSummary: 'Symptom Summary',
                herbalRemedies: 'Herbal Remedies',
                selfCareTips: 'Self-care Tips',
                doctorGuidance: 'Doctor Guidance',
                safetyNote: 'Safety Note',
                possibleConcern: 'Possible concern:',
                whyLabel: 'Why:',
                medicineUse: 'Medicine use:',
                avoidWhen: 'Avoid when:',
                recommendation: 'Recommendation:',
                doctorVisitAdvised: 'Doctor visit advised',
                carefulUse: 'Use the remedies carefully and visit a doctor if symptoms increase',
                waitingSummary: 'Waiting for more information.',
                notEnoughInfo: 'Not enough information yet',
                monitorMessage: 'Monitor the symptoms and continue sharing details.',
                safeUseNote: 'Use herbal support carefully and seek medical care if symptoms worsen.'
            },
            Hindi: {
                intro: 'Main pehle kuch basic sawaal ek ek karke poochunga, phir symptom summary, gentle herbal support, aur doctor kab dikhana hai yeh bataunga.',
                chooseLanguage: 'Bhasha chunen',
                currentStep: 'Kripya current step ka jawab dein.',
                followUpPlaceholder: 'Aur details dein ya follow-up sawal poochhein...',
                followUpPrompt: 'Ab aap aur details de sakte hain ya agla health question poochh sakte hain.',
                genericPlaceholder: 'Yahan apna jawab likhein...',
                patientDetails: 'Rogi Ki Details',
                symptomSummary: 'Lakshan Summary',
                herbalRemedies: 'Herbal Remedies',
                selfCareTips: 'Self-care Tips',
                doctorGuidance: 'Doctor Guidance',
                safetyNote: 'Safety Note',
                possibleConcern: 'Possible concern:',
                whyLabel: 'Why:',
                medicineUse: 'Medicine use:',
                avoidWhen: 'Avoid when:',
                recommendation: 'Recommendation:',
                doctorVisitAdvised: 'Doctor visit advised',
                carefulUse: 'Remedies dhyan se use karein aur symptoms badhne par doctor ko dikhayein',
                waitingSummary: 'Abhi aur jaankari ka intezar hai.',
                notEnoughInfo: 'Abhi poori jaankari nahi hai',
                monitorMessage: 'Symptoms monitor karein aur zarurat ho to aur details share karein.',
                safeUseNote: 'Herbal support dhyan se use karein aur symptoms worsen hon to medical care lein.'
            },
            Hinglish: {
                intro: 'Main pehle kuch basic sawaal one by one poochunga, phir symptom summary, gentle herbal support aur doctor kab dikhana hai woh bataunga.',
                chooseLanguage: 'Language choose karo',
                currentStep: 'Please current step ka answer do.',
                followUpPlaceholder: 'Aur details do ya follow-up question poochho...',
                followUpPrompt: 'Ab tum extra details de sakte ho ya next health question poochh sakte ho.',
                genericPlaceholder: 'Yahan apna answer type karo...',
                patientDetails: 'Patient Details',
                symptomSummary: 'Symptom Summary',
                herbalRemedies: 'Herbal Remedies',
                selfCareTips: 'Self-care Tips',
                doctorGuidance: 'Doctor Guidance',
                safetyNote: 'Safety Note',
                possibleConcern: 'Possible concern:',
                whyLabel: 'Why:',
                medicineUse: 'Medicine use:',
                avoidWhen: 'Avoid when:',
                recommendation: 'Recommendation:',
                doctorVisitAdvised: 'Doctor visit advised',
                carefulUse: 'Remedies carefully use karo aur symptoms increase hon to doctor ko dikhao',
                waitingSummary: 'Abhi aur details ka wait hai.',
                notEnoughInfo: 'Abhi enough information nahi hai',
                monitorMessage: 'Symptoms monitor karo aur zarurat ho to aur details share karo.',
                safeUseNote: 'Herbal support carefully use karo aur symptoms worsen hon to medical care lo.'
            }
        };

        return copy[language] || copy.English;
    }

    applyLanguageSelection(language, { resetChat = false } = {}) {
        const select = document.getElementById('chatbotLanguage');
        const chips = Array.from(document.querySelectorAll('.language-chip'));
        const label = document.querySelector('label[for="chatbotLanguage"]');
        const input = document.getElementById('chatbotInput');
        const questionText = document.getElementById('chatbotCurrentQuestion');
        const copy = this.getLanguageCopy(language);

        if (select) {
            select.value = language;
        }

        chips.forEach((chip) => {
            chip.classList.toggle('active', chip.dataset.language === language);
        });

        if (label) {
            label.textContent = copy.chooseLanguage;
        }

        this.intakeQuestions = this.getLocalizedIntakeQuestions(language);
        window.localStorage.setItem(this.languageStorageKey, language);

        if (resetChat) {
            this.resetChatbot();
            return;
        }

        if (questionText && !this.initialAssessmentDone) {
            questionText.textContent = this.getCurrentQuestion()?.question || copy.currentStep;
        }

        if (input && !this.initialAssessmentDone) {
            input.placeholder = this.getCurrentQuestion()?.placeholder || copy.genericPlaceholder;
        }
    }

    addEnterKeySupport(inputId, callback) {
        const input = document.getElementById(inputId);
        if (!input) return;

        input.addEventListener('keypress', (event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
                callback(event);
            }
        });
    }

    handleChatbotEnter(event) {
        event.preventDefault();
        this.sendSymptomMessage();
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

    async requestAI(payload) {
        const response = await fetch(this.apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.error || `Request failed with status ${response.status}`);
        }
        if (data.status !== 'success') {
            throw new Error(data.error || 'Unknown error occurred');
        }

        return JSON.parse(data.reply);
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
            const result = await this.requestAI({
                userInput,
                queryType: type
            });
            this[`display${this.capitalize(type)}Result`](result);
        } catch (error) {
            console.error('API Error:', error);
            this.showError(resultDiv, this.getErrorMessage(error));
        } finally {
            this.setButtonLoading(button, false);
        }
    }

    seedChatbot() {
        const transcript = document.getElementById('chatbotTranscript');
        if (!transcript || transcript.children.length) return;
        const copy = this.getLanguageCopy(this.getSelectedLanguage());

        this.appendChatMessage(
            'assistant',
            copy.intro
        );
        this.askCurrentIntakeQuestion();
    }

    bindChatbotToggle() {
        const toggle = document.getElementById('chatbotToggle');
        const panel = document.getElementById('chatbotPanel');
        const close = document.getElementById('chatbotClose');
        const fullscreen = document.getElementById('chatbotFullscreen');
        if (!toggle || !panel) return;

        toggle.addEventListener('click', () => {
            this.chatOpen = !this.chatOpen;
            panel.classList.toggle('open', this.chatOpen);
            if (this.chatOpen) {
                document.getElementById('chatbotInput')?.focus();
            }
        });

        close?.addEventListener('click', () => {
            this.chatOpen = false;
            panel.classList.remove('open');
        });

        fullscreen?.addEventListener('click', () => {
            this.isFullscreen = !this.isFullscreen;
            panel.classList.toggle('fullscreen', this.isFullscreen);
            fullscreen.classList.toggle('active', this.isFullscreen);
            fullscreen.setAttribute('aria-label', this.isFullscreen ? 'Exit fullscreen chat' : 'Toggle fullscreen chat');
            const icon = fullscreen.querySelector('i');
            if (icon) {
                icon.className = `fas ${this.isFullscreen ? 'fa-compress' : 'fa-expand'}`;
            }
        });
    }

    bindLanguageSelector() {
        const select = document.getElementById('chatbotLanguage');
        const chips = Array.from(document.querySelectorAll('.language-chip'));
        if (!select) return;

        const availableLanguages = Array.from(select.options).map((option) => option.value || option.textContent);
        const storedLanguage = window.localStorage.getItem(this.languageStorageKey);
        const initialLanguage = availableLanguages.includes(storedLanguage) ? storedLanguage : (select.value || 'English');

        this.applyLanguageSelection(initialLanguage);

        chips.forEach((chip) => {
            chip.addEventListener('click', () => {
                const language = chip.dataset.language || 'English';
                this.applyLanguageSelection(language, { resetChat: true });
            });
        });

        select.addEventListener('change', () => {
            this.applyLanguageSelection(select.value, { resetChat: true });
        });
    }

    getCurrentQuestion() {
        const allQuestions = [...this.intakeQuestions, ...this.dynamicQuestions];
        return allQuestions[this.currentQuestionIndex] || null;
    }

    buildDynamicQuestions(symptoms) {
        const text = String(symptoms || '').toLowerCase();
        const baseQuestions = [
            {
                key: 'duration',
                question: 'How long have these symptoms been present?',
                placeholder: 'Example: 2 days'
            },
            {
                key: 'severity',
                question: 'How severe are the symptoms: mild, moderate, or severe?',
                placeholder: 'Example: mild',
                quickReplies: ['Mild', 'Moderate', 'Severe']
            }
        ];

        if (/(pimple|acne|rash|itch|skin|face)/.test(text)) {
            return [
                ...baseQuestions,
                {
                    key: 'symptomDetails',
                    question: 'Are the pimples painful, itchy, red, or filled with pus? Is it spreading on the face?',
                    placeholder: 'Example: small red painful pimples on cheeks',
                    quickReplies: ['Painful', 'Itchy', 'Red', 'With pus']
                },
                {
                    key: 'triggers',
                    question: 'Did this start after oily products, sweating, periods, stress, or spicy food?',
                    placeholder: 'Example: started after oily cream and stress',
                    quickReplies: ['After oily products', 'After stress', 'During periods', 'No clear trigger']
                }
            ];
        }

        if (/(cough|cold|throat|fever|flu|runny nose|sneez)/.test(text)) {
            return [
                ...baseQuestions,
                {
                    key: 'symptomDetails',
                    question: 'Do you also have sore throat, fever, blocked nose, or body pain?',
                    placeholder: 'Example: sore throat and low fever',
                    quickReplies: ['Sore throat', 'Low fever', 'Blocked nose', 'Body pain']
                },
                {
                    key: 'triggers',
                    question: 'Any breathing trouble, chest pain, or high fever?',
                    placeholder: 'Example: no breathing trouble',
                    quickReplies: ['No', 'Breathing trouble', 'Chest pain', 'High fever']
                }
            ];
        }

        if (/(stomach|gas|acidity|vomit|diarrhea|constipation|digest)/.test(text)) {
            return [
                ...baseQuestions,
                {
                    key: 'symptomDetails',
                    question: 'Do you have burning, bloating, loose motion, constipation, or vomiting with it?',
                    placeholder: 'Example: bloating and mild acidity',
                    quickReplies: ['Bloating', 'Acidity', 'Loose motion', 'Constipation']
                },
                {
                    key: 'triggers',
                    question: 'Did it start after outside food, spicy food, or irregular meals?',
                    placeholder: 'Example: started after spicy food',
                    quickReplies: ['After outside food', 'After spicy food', 'Irregular meals', 'No clear trigger']
                }
            ];
        }

        if (/(headache|migraine|head pain)/.test(text)) {
            return [
                ...baseQuestions,
                {
                    key: 'symptomDetails',
                    question: 'Is the headache one-sided, with stress, poor sleep, eye strain, or nausea?',
                    placeholder: 'Example: one-sided headache after poor sleep',
                    quickReplies: ['One-sided', 'Stress', 'Poor sleep', 'Nausea']
                },
                {
                    key: 'triggers',
                    question: 'Any blurred vision, vomiting, or severe sudden pain?',
                    placeholder: 'Example: no blurred vision',
                    quickReplies: ['No', 'Blurred vision', 'Vomiting', 'Severe sudden pain']
                }
            ];
        }

        return [
            ...baseQuestions,
            {
                key: 'symptomDetails',
                question: 'Please share the main related details for this symptom.',
                placeholder: 'Example: when it gets worse, where it happens, and what it feels like'
            },
            {
                key: 'triggers',
                question: 'Did anything trigger it or make it worse?',
                placeholder: 'Example: after spicy food, stress, dust, or heat',
                quickReplies: ['Stress', 'Food', 'Weather', 'No clear trigger']
            }
        ];
    }

    askCurrentIntakeQuestion() {
        const question = this.getCurrentQuestion();
        const input = document.getElementById('chatbotInput');
        const questionText = document.getElementById('chatbotCurrentQuestion');
        const quickReplies = document.getElementById('chatbotQuickReplies');
        if (!question) return;

        this.appendChatMessage('assistant', question.question);
        if (questionText) {
            questionText.textContent = question.question;
        }
        if (input) {
            input.placeholder = question.placeholder || 'Type your answer here...';
        }
        if (quickReplies) {
            quickReplies.innerHTML = (question.quickReplies || [])
                .map((reply) => `<button type="button" class="quick-reply" data-value="${this.escapeHtml(reply)}">${this.escapeHtml(reply)}</button>`)
                .join('');

            quickReplies.querySelectorAll('.quick-reply').forEach((button) => {
                button.addEventListener('click', () => {
                    if (input) {
                        input.value = button.dataset.value || '';
                        input.focus();
                    }
                });
            });
        }
    }

    buildInitialAssessmentMessage() {
        return [
            `Patient age: ${this.intakeAnswers.age || 'Not shared'}`,
            `Patient gender: ${this.intakeAnswers.gender || 'Not shared'}`,
            `Main symptoms: ${this.intakeAnswers.symptoms || 'Not shared'}`,
            `Duration: ${this.intakeAnswers.duration || 'Not shared'}`,
            `Severity: ${this.intakeAnswers.severity || 'Not shared'}`,
            `Symptom details: ${this.intakeAnswers.symptomDetails || 'Not shared'}`,
            `Possible triggers or warning signs: ${this.intakeAnswers.triggers || 'Not shared'}`,
            'Please create a useful final answer now. Do not ask for more information if the details above are enough for a mild common problem. Give a short symptom summary, possible concern, supportive herbal remedies with usage, self-care, and a doctor-visit warning if symptoms increase, become severe, spread, or do not improve.'
        ].join('\n');
    }

    buildChatbotFallbackResult(language) {
        const symptomText = String(this.intakeAnswers.symptoms || '').toLowerCase();
        const severity = this.intakeAnswers.severity || 'mild';
        const isSkin = /(pimple|acne|rash|itch|skin|face)/.test(symptomText);
        const isCold = /(cough|cold|throat|fever|flu|runny nose|sneez)/.test(symptomText);
        const isDigestive = /(stomach|gas|acidity|vomit|diarrhea|constipation|digest)/.test(symptomText);

        const fallbackByLanguage = {
            English: {
                summary: isSkin
                    ? 'The details suggest a mild pimple or acne-related skin issue.'
                    : isCold
                        ? 'The details suggest a mild cold or throat-related issue.'
                        : isDigestive
                            ? 'The details suggest a mild digestive issue.'
                            : 'The details suggest a mild symptom-based issue.',
                assistantMessage: isSkin
                    ? 'Based on what you shared, this looks like a mild skin breakout. I am sharing gentle herbal support and warning signs.'
                    : isCold
                        ? 'Based on what you shared, this looks like a mild cold-type issue. I am sharing gentle herbal support and warning signs.'
                        : isDigestive
                            ? 'Based on what you shared, this looks like a mild digestive issue. I am sharing gentle herbal support and warning signs.'
                            : 'Based on what you shared, I am sharing gentle herbal support and warning signs.',
                possibleConcern: isSkin ? 'Possible mild acne or skin irritation.' : isCold ? 'Possible mild cold or throat irritation.' : isDigestive ? 'Possible mild digestive irritation.' : 'Possible mild self-limited issue.',
                selfCare: [
                    'Keep the routine simple and avoid using many remedies together.',
                    'Monitor the symptoms and stop any remedy that causes irritation.'
                ],
                doctorReason: 'Visit a doctor if the symptoms increase, spread, become severe, or do not improve.',
                safetyNote: 'This is supportive guidance only, not a medical diagnosis.'
            },
            Hindi: {
                summary: isSkin
                    ? 'Di hui details halki pimple ya acne related skin problem dikhati hain.'
                    : isCold
                        ? 'Di hui details halki cold ya throat related problem dikhati hain.'
                        : isDigestive
                            ? 'Di hui details halki digestive problem dikhati hain.'
                            : 'Di hui details halki symptom-based problem dikhati hain.',
                assistantMessage: isSkin
                    ? 'Aapki di hui details ke hisaab se yeh halka skin breakout lag raha hai. Main gentle herbal support aur warning signs de raha hoon.'
                    : isCold
                        ? 'Aapki di hui details ke hisaab se yeh halka cold type issue lag raha hai. Main gentle herbal support aur warning signs de raha hoon.'
                        : isDigestive
                            ? 'Aapki di hui details ke hisaab se yeh halka digestive issue lag raha hai. Main gentle herbal support aur warning signs de raha hoon.'
                            : 'Aapki di hui details ke hisaab se main gentle herbal support aur warning signs de raha hoon.',
                possibleConcern: isSkin ? 'Halka acne ya skin irritation ho sakta hai.' : isCold ? 'Halka cold ya throat irritation ho sakta hai.' : isDigestive ? 'Halka digestive irritation ho sakta hai.' : 'Halka issue ho sakta hai.',
                selfCare: [
                    'Bahut saare remedies ek saath na use karein.',
                    'Agar koi remedy suit na kare to use turant band karein.'
                ],
                doctorReason: 'Agar symptoms badhein, failen, severe ho jayein, ya improve na karein to doctor ko dikhayein.',
                safetyNote: 'Yeh supportive guidance hai, medical diagnosis nahi.'
            },
            Hinglish: {
                summary: isSkin
                    ? 'Di hui details mild pimple ya acne related skin issue dikhati hain.'
                    : isCold
                        ? 'Di hui details mild cold ya throat related issue dikhati hain.'
                        : isDigestive
                            ? 'Di hui details mild digestive issue dikhati hain.'
                            : 'Di hui details mild symptom-based issue dikhati hain.',
                assistantMessage: isSkin
                    ? 'Aapki details ke hisaab se yeh mild skin breakout lag raha hai. Main gentle herbal support aur warning signs share kar raha hoon.'
                    : isCold
                        ? 'Aapki details ke hisaab se yeh mild cold type issue lag raha hai. Main gentle herbal support aur warning signs share kar raha hoon.'
                        : isDigestive
                            ? 'Aapki details ke hisaab se yeh mild digestive issue lag raha hai. Main gentle herbal support aur warning signs share kar raha hoon.'
                            : 'Aapki details ke hisaab se main gentle herbal support aur warning signs share kar raha hoon.',
                possibleConcern: isSkin ? 'Mild acne ya skin irritation ho sakta hai.' : isCold ? 'Mild cold ya throat irritation ho sakta hai.' : isDigestive ? 'Mild digestive irritation ho sakta hai.' : 'Mild issue ho sakta hai.',
                selfCare: [
                    'Ek saath bahut saare remedies mat use karo.',
                    'Koi remedy suit na kare to use band karo.'
                ],
                doctorReason: 'Agar symptoms increase hon, spread hon, severe ho jayein, ya improve na karein to doctor ko dikhao.',
                safetyNote: 'Yeh supportive guidance hai, medical diagnosis nahi.'
            }
        };

        const copy = fallbackByLanguage[language] || fallbackByLanguage.English;
        const herbalSupport = isSkin ? [
            {
                name: 'Neem support',
                why: 'Traditionally used for oily or acne-prone skin support.',
                howToUse: 'Use diluted neem water as a gentle face rinse once daily.',
                avoidWhen: 'Avoid if it causes irritation or burning.'
            },
            {
                name: 'Turmeric support',
                why: 'May gently support inflamed spots.',
                howToUse: 'Use a very small diluted turmeric spot application, then wash off.',
                avoidWhen: 'Avoid on broken skin or if redness increases.'
            }
        ] : isCold ? [
            {
                name: 'Tulsi ginger tea',
                why: 'Commonly used for mild throat and cold support.',
                howToUse: 'Take a warm cup 1 to 2 times daily.',
                avoidWhen: 'Avoid if it worsens acidity.'
            }
        ] : isDigestive ? [
            {
                name: 'Ajwain water',
                why: 'Traditionally used for mild gas and bloating support.',
                howToUse: 'Take a small warm amount after meals once or twice daily.',
                avoidWhen: 'Avoid if symptoms are severe or repeated vomiting is present.'
            }
        ] : [
            {
                name: 'Tulsi support',
                why: 'A gentle traditional option for mild support.',
                howToUse: 'Use a small warm infusion once daily.',
                avoidWhen: 'Stop if symptoms worsen.'
            }
        ];

        return {
            language,
            summary: copy.summary,
            assistantMessage: copy.assistantMessage,
            followUpQuestions: [],
            possibleConcern: copy.possibleConcern,
            herbalSupport,
            selfCare: copy.selfCare,
            doctorRecommendation: {
                shouldSeeDoctor: severity.toLowerCase() === 'severe',
                urgency: severity.toLowerCase() === 'severe' ? 'soon' : 'monitor',
                reason: copy.doctorReason
            },
            safetyNote: copy.safetyNote
        };
    }

    normalizeChatbotResult(result, language) {
        const fallback = this.buildChatbotFallbackResult(language);
        const hasSummary = Boolean(result?.summary);
        const hasAssistantMessage = Boolean(result?.assistantMessage);
        const hasHerbs = Array.isArray(result?.herbalSupport) && result.herbalSupport.length > 0;

        if (hasSummary && hasAssistantMessage && hasHerbs) {
            return result;
        }

        return {
            ...fallback,
            ...result,
            summary: result?.summary || fallback.summary,
            assistantMessage: result?.assistantMessage || fallback.assistantMessage,
            possibleConcern: result?.possibleConcern || fallback.possibleConcern,
            herbalSupport: hasHerbs ? result.herbalSupport : fallback.herbalSupport,
            selfCare: Array.isArray(result?.selfCare) && result.selfCare.length ? result.selfCare : fallback.selfCare,
            doctorRecommendation: result?.doctorRecommendation?.reason
                ? result.doctorRecommendation
                : fallback.doctorRecommendation,
            safetyNote: result?.safetyNote || fallback.safetyNote
        };
    }

    async sendSymptomMessage() {
        const input = document.getElementById('chatbotInput');
        const button = document.getElementById('chatbotButton');
        const language = this.getSelectedLanguage();
        const copy = this.getLanguageCopy(language);
        const userInput = input.value.trim();

        if (!userInput) return;

        this.appendChatMessage('user', userInput);
        this.chatHistory.push({ role: 'user', message: userInput });
        input.value = '';

        const activeQuestion = this.getCurrentQuestion();
        if (activeQuestion && !this.initialAssessmentDone) {
            this.intakeAnswers[activeQuestion.key] = userInput;

            if (activeQuestion.key === 'symptoms') {
                this.dynamicQuestions = this.buildDynamicQuestions(userInput);
            }

            this.currentQuestionIndex += 1;

            if (this.getCurrentQuestion()) {
                this.askCurrentIntakeQuestion();
                input.focus();
                return;
            }
        }

        const payloadInput = this.initialAssessmentDone
            ? userInput
            : this.buildInitialAssessmentMessage();

        this.setButtonLoading(button, true);
        this.showChatbotLoading(true);

        try {
            const apiResult = await this.requestAI({
                userInput: payloadInput,
                queryType: 'chatbot',
                language,
                conversationHistory: this.chatHistory
            });
            const result = this.normalizeChatbotResult(apiResult, language);

            this.chatHistory.push({
                role: 'assistant',
                message: result.assistantMessage || 'I am here to help.'
            });
            this.initialAssessmentDone = true;
            if (input) {
                input.placeholder = copy.followUpPlaceholder;
            }
            const questionText = document.getElementById('chatbotCurrentQuestion');
            const quickReplies = document.getElementById('chatbotQuickReplies');
            if (questionText) {
                questionText.textContent = copy.followUpPrompt;
            }
            if (quickReplies) {
                quickReplies.innerHTML = '';
            }
            this.displayChatbotResult(result);
        } catch (error) {
            console.error('Chatbot Error:', error);
            this.appendChatMessage('assistant', this.getErrorMessage(error), 'error');
        } finally {
            this.showChatbotLoading(false);
            this.setButtonLoading(button, false);
            input.focus();
        }
    }

    resetChatbot() {
        const language = this.getSelectedLanguage();
        const copy = this.getLanguageCopy(language);
        const emptyState = 'Complete the symptom questions on the left. Your summary and herbal support will appear here.';
        this.chatHistory = [];
        this.intakeAnswers = {};
        this.initialAssessmentDone = false;
        this.dynamicQuestions = [];
        this.currentQuestionIndex = 0;
        this.intakeQuestions = this.getLocalizedIntakeQuestions(language);
        const transcript = document.getElementById('chatbotTranscript');
        const insights = document.getElementById('chatbotInsights');
        const input = document.getElementById('chatbotInput');
        const questionText = document.getElementById('chatbotCurrentQuestion');
        const quickReplies = document.getElementById('chatbotQuickReplies');

        if (transcript) transcript.innerHTML = '';
        if (insights) {
            insights.innerHTML = `
                <div class="chatbot-insights-empty">
                    ${this.escapeHtml(emptyState)}
                </div>
            `;
        }
        if (input) input.value = '';
        if (questionText) questionText.textContent = copy.currentStep;
        if (input) input.placeholder = copy.genericPlaceholder;
        if (quickReplies) quickReplies.innerHTML = '';

        this.seedChatbot();
    }

    displayChatbotResult(result) {
        this.appendChatMessage('assistant', result.assistantMessage || 'I am here to help.');
        this.renderChatbotInsights(result);
        const insights = document.getElementById('chatbotInsights');
        insights?.scrollTo({ top: 0, behavior: 'smooth' });
        insights?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    appendChatMessage(role, message, tone = '') {
        const transcript = document.getElementById('chatbotTranscript');
        if (!transcript) return;

        const item = document.createElement('div');
        item.className = `chat-message ${role}${tone ? ` ${tone}` : ''}`;
        item.innerHTML = `
            <div class="chat-avatar">
                <i class="fas ${role === 'assistant' ? 'fa-seedling' : 'fa-user'}"></i>
            </div>
            <div class="chat-bubble">
                <p>${this.escapeHtml(message).replace(/\n/g, '<br>')}</p>
            </div>
        `;

        transcript.appendChild(item);
        transcript.scrollTop = transcript.scrollHeight;
    }

    renderChatbotInsights(result) {
        const insights = document.getElementById('chatbotInsights');
        if (!insights) return;
        const copy = this.getLanguageCopy(this.getSelectedLanguage());

        const urgency = result.doctorRecommendation?.urgency || 'monitor';
        const urgencyClass = urgency === 'urgent' ? 'urgent' : urgency === 'soon' ? 'soon' : 'monitor';
        const herbs = Array.isArray(result.herbalSupport) ? result.herbalSupport : [];
        const selfCare = Array.isArray(result.selfCare) ? result.selfCare : [];
        const intakeSummary = [
            this.intakeAnswers.age ? `Age: ${this.intakeAnswers.age}` : '',
            this.intakeAnswers.gender ? `Gender: ${this.intakeAnswers.gender}` : '',
            this.intakeAnswers.symptoms ? `Symptoms: ${this.intakeAnswers.symptoms}` : '',
            this.intakeAnswers.duration ? `Duration: ${this.intakeAnswers.duration}` : '',
            this.intakeAnswers.severity ? `Severity: ${this.intakeAnswers.severity}` : '',
            this.intakeAnswers.symptomDetails ? `Details: ${this.intakeAnswers.symptomDetails}` : '',
            this.intakeAnswers.triggers ? `Triggers or warning signs: ${this.intakeAnswers.triggers}` : ''
        ].filter(Boolean);

        insights.innerHTML = `
            ${intakeSummary.length ? `
            <div class="chat-summary-card">
                <h3><i class="fas fa-clipboard-list"></i> ${this.escapeHtml(copy.patientDetails)}</h3>
                <ul class="chat-points">
                    ${intakeSummary.map((item) => `<li>${this.escapeHtml(item)}</li>`).join('')}
                </ul>
            </div>` : ''}
            <div class="chat-summary-card">
                <div class="summary-header">
                    <h3><i class="fas fa-notes-medical"></i> ${this.escapeHtml(copy.symptomSummary)}</h3>
                    <span class="urgency-pill ${urgencyClass}">${urgency.toUpperCase()}</span>
                </div>
                <p>${this.escapeHtml(result.summary || copy.waitingSummary)}</p>
                <p><strong>${this.escapeHtml(copy.possibleConcern)}</strong> ${this.escapeHtml(result.possibleConcern || copy.notEnoughInfo)}</p>
            </div>
            ${herbs.length ? `
            <div class="chat-summary-card">
                <h3><i class="fas fa-leaf"></i> ${this.escapeHtml(copy.herbalRemedies)}</h3>
                <div class="support-grid">
                    ${herbs.map((herb) => `
                        <article class="support-card">
                            <h4>${this.escapeHtml(herb.name || 'Herbal remedy')}</h4>
                            <p><strong>${this.escapeHtml(copy.whyLabel)}</strong> ${this.escapeHtml(herb.why || 'Supportive option')}</p>
                            <p><strong>${this.escapeHtml(copy.medicineUse)}</strong> ${this.escapeHtml(herb.howToUse || 'Use carefully')}</p>
                            <p><strong>${this.escapeHtml(copy.avoidWhen)}</strong> ${this.escapeHtml(herb.avoidWhen || 'Stop if symptoms worsen')}</p>
                        </article>
                    `).join('')}
                </div>
            </div>` : ''}
            ${selfCare.length ? `
            <div class="chat-summary-card">
                <h3><i class="fas fa-hand-holding-heart"></i> ${this.escapeHtml(copy.selfCareTips)}</h3>
                <ul class="chat-points">
                    ${selfCare.map((tip) => `<li>${this.escapeHtml(tip)}</li>`).join('')}
                </ul>
            </div>` : ''}
            <div class="chat-summary-card doctor-card ${result.doctorRecommendation?.shouldSeeDoctor ? 'doctor-needed' : ''}">
                <h3><i class="fas fa-user-doctor"></i> ${this.escapeHtml(copy.doctorGuidance)}</h3>
                <p>${this.escapeHtml(result.doctorRecommendation?.reason || copy.monitorMessage)}</p>
                <p><strong>${this.escapeHtml(copy.recommendation)}</strong> ${this.escapeHtml(result.doctorRecommendation?.shouldSeeDoctor ? copy.doctorVisitAdvised : copy.carefulUse)}</p>
            </div>
            <div class="chat-summary-card safety-card">
                <h3><i class="fas fa-shield-heart"></i> ${this.escapeHtml(copy.safetyNote)}</h3>
                <p>${this.escapeHtml(result.safetyNote || copy.safeUseNote)}</p>
            </div>
        `;
    }

    showChatbotLoading(isLoading) {
        const indicator = document.getElementById('chatbotLoading');
        if (!indicator) return;
        indicator.style.display = isLoading ? 'flex' : 'none';
    }

    displayHerbResult(herb) {
        const resultDiv = document.getElementById("herbResult");
        
        resultDiv.innerHTML = `
            <div class="herb-detail">
                <div class="herb-header">
                    <h3>${this.escapeHtml(herb.name || 'Herb details')}</h3>
                    <p class="botanical-name">${this.escapeHtml(herb.botanicalName || '')}</p>
                </div>
                
                <div class="herb-section">
                    <h4><i class="fas fa-info-circle"></i> Description</h4>
                    <p>${this.escapeHtml(herb.description || '')}</p>
                </div>

                <div class="herb-section">
                    <h4><i class="fas fa-globe-asia"></i> Habitat & Growth</h4>
                    <p><strong>Habitat:</strong> ${this.escapeHtml(herb.habitat || '')}</p>
                    <p><strong>Ecological Role:</strong> ${this.escapeHtml(herb.ecological || '')}</p>
                    <p><strong>Cultural Significance:</strong> ${this.escapeHtml(herb.cultural || '')}</p>
                </div>

                <div class="herb-section">
                    <h4><i class="fas fa-heartbeat"></i> Medicinal Uses</h4>
                    <div class="medicinal-uses">
                        ${(herb.medicinalUses || []).map(use => `
                            <div class="use-item">
                                <div class="use-icon">
                                    <i class="${this.escapeHtml(use.icon || 'fas fa-leaf')}"></i>
                                </div>
                                <div class="use-content">
                                    <strong>${this.escapeHtml(use.title || 'Use')}</strong>
                                    <p>${this.escapeHtml(use.description || '')}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="herb-section">
                    <h4><i class="fas fa-mortar-pestle"></i> How to Use</h4>
                    <p>${this.escapeHtml(herb.howToUse || '')}</p>
                </div>

                <div class="herb-section precautions">
                    <h4><i class="fas fa-exclamation-triangle"></i> Precautions</h4>
                    <p>${this.escapeHtml(herb.precautions || '')}</p>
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
                <h3>${this.escapeHtml(remedy.name || 'Natural Remedy')}</h3>
                ${remedy.symptoms ? `<p class="remedy-symptoms"><strong>For:</strong> ${this.escapeHtml(Array.isArray(remedy.symptoms) ? remedy.symptoms.join(', ') : remedy.symptoms)}</p>` : ''}
            </div>

            <div class="remedy-section">
                <h4><i class="fas fa-info-circle"></i> Description</h4>
                <p>${this.escapeHtml(remedy.description || 'Remedy description not available')}</p>
            </div>

            ${remedy.ingredients && Array.isArray(remedy.ingredients) && remedy.ingredients.length > 0 ? `
            <div class="remedy-section">
                <h4><i class="fas fa-seedling"></i> Ingredients</h4>
                <div class="ingredients-grid">
                    ${remedy.ingredients.map(ingredient => `
                        <div class="ingredient-item">
                            <i class="${this.escapeHtml(ingredient.icon || 'fas fa-leaf')}"></i>
                            <div class="ingredient-info">
                                <strong>${this.escapeHtml(ingredient.name || 'Ingredient')}</strong>
                                <span>${this.escapeHtml(ingredient.quantity || 'As needed')}</span>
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
                    ${remedy.instructions.map(step => `<li>${this.escapeHtml(step || 'Preparation step')}</li>`).join('')}
                </ol>
            </div>
            ` : ''}

            ${remedy.benefits ? `
            <div class="remedy-section">
                <h4><i class="fas fa-star"></i> Benefits</h4>
                <p>${this.escapeHtml(remedy.benefits)}</p>
            </div>
            ` : ''}

            ${remedy.frequency ? `
            <div class="remedy-section">
                <h4><i class="fas fa-clock"></i> Frequency</h4>
                <p>${this.escapeHtml(remedy.frequency)}</p>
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
                    <h3>${this.escapeHtml(plant.name || 'Plant')} - Growing Guide</h3>
                </div>

                <div class="plant-grid">
                    <div class="plant-info-item">
                        <i class="fas fa-calendar-alt"></i>
                        <div>
                            <strong>Growing Season</strong>
                            <p>${this.escapeHtml(plant.growingSeason || '')}</p>
                        </div>
                    </div>

                    <div class="plant-info-item">
                        <i class="fas fa-sun"></i>
                        <div>
                            <strong>Sunlight</strong>
                            <p>${this.escapeHtml(plant.sunlight || '')}</p>
                        </div>
                    </div>

                    <div class="plant-info-item">
                        <i class="fas fa-tint"></i>
                        <div>
                            <strong>Water</strong>
                            <p>${this.escapeHtml(plant.water || '')}</p>
                        </div>
                    </div>

                    <div class="plant-info-item">
                        <i class="fas fa-mountain"></i>
                        <div>
                            <strong>Soil</strong>
                            <p>${this.escapeHtml(plant.soil || '')}</p>
                        </div>
                    </div>

                    <div class="plant-info-item full-width">
                        <i class="fas fa-clipboard-list"></i>
                        <div>
                            <strong>Special Instructions</strong>
                            <p>${this.escapeHtml(plant.specialInstructions || '')}</p>
                        </div>
                    </div>

                    <div class="plant-info-item full-width">
                        <i class="fas fa-hourglass-half"></i>
                        <div>
                            <strong>Harvest Time</strong>
                            <p>${this.escapeHtml(plant.harvestTime || '')}</p>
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
                <p>${this.escapeHtml(message)}</p>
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
                    <p>${this.escapeHtml(message)}</p>
                </div>
            </div>
        `;
        resultDiv.style.display = 'block';
    }

    setButtonLoading(button, isLoading) {
        const buttonTexts = {
            herbButton: '<i class="fas fa-search"></i> Get Herb Details',
            remedyButton: '<i class="fas fa-mortar-pestle"></i> Find Remedies', 
            plantButton: '<i class="fas fa-tree"></i> Get Planting Guide',
            chatbotButton: '<i class="fas fa-paper-plane"></i> Send'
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
        if (error.message.includes('quota') || error.message.includes('429')) {
            return "The AI service has reached its quota right now. Please try again later or use another Gemini key.";
        }
        return error.message || "An unexpected error occurred";
    }

    escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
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
function sendSymptomMessage() { window.aiHerbalist.sendSymptomMessage(); }
function resetChatbot() { window.aiHerbalist.resetChatbot(); }
