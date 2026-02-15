// Remedy Data - 100 remedies with detailed information
const remedyData = [
    {
        id: "ginger-tulsi-tea",
        name: "Soothing Ginger-Tulsi-Honey Tea",
        symptoms: ["cough", "cold", "sore throat", "congestion", "respiratory infection"],
        description: "A powerful decoction to relieve chest congestion and soothe a sore throat. This traditional remedy combines the antimicrobial properties of tulsi with the anti-inflammatory benefits of ginger.",
        ingredients: [
            { name: "Tulsi (Holy Basil)", quantity: "10-12 fresh leaves", icon: "fas fa-leaf" },
            { name: "Ginger", quantity: "1-inch piece, grated", icon: "fas fa-root-alt" },
            { name: "Black Peppercorns", quantity: "4-5 whole peppercorns", icon: "fas fa-circle" },
            { name: "Honey", quantity: "1 teaspoon", icon: "fas fa-honey-pot" },
            { name: "Water", quantity: "2 cups", icon: "fas fa-tint" }
        ],
        instructions: [
            "Add Tulsi leaves, grated ginger, and peppercorns to 2 cups of water in a saucepan.",
            "Bring to a boil and then simmer for 10-15 minutes until the water is reduced to half.",
            "Strain the tea into a cup.",
            "Add 1 teaspoon of honey, stir well, and drink warm."
        ],
        benefits: "Relieves cough and cold symptoms, reduces inflammation, boosts immunity, and provides antioxidant support.",
        frequency: "Drink 2-3 times daily until symptoms improve."
    },
    {
        id: "turmeric-milk",
        name: "Golden Turmeric Milk (Haldi Doodh)",
        symptoms: ["inflammation", "arthritis", "cold", "immunity", "pain"],
        description: "A traditional Indian remedy known for its powerful anti-inflammatory and immune-boosting properties. The combination of turmeric with black pepper enhances curcumin absorption.",
        ingredients: [
            { name: "Turmeric Powder", quantity: "1 teaspoon", icon: "fas fa-root-alt" },
            { name: "Milk", quantity: "1 cup", icon: "fas fa-wine-bottle" },
            { name: "Black Pepper", quantity: "A pinch", icon: "fas fa-circle" },
            { name: "Honey", quantity: "1 teaspoon (optional)", icon: "fas fa-honey-pot" },
            { name: "Ghee", quantity: "1/2 teaspoon (optional)", icon: "fas fa-oil-can" }
        ],
        instructions: [
            "Heat milk in a saucepan until warm but not boiling.",
            "Add turmeric powder and black pepper, whisking continuously.",
            "Simmer for 5-10 minutes, allowing the turmeric to infuse into the milk.",
            "Remove from heat and add honey and ghee if using.",
            "Stir well and drink warm before bedtime."
        ],
        benefits: "Reduces inflammation, relieves joint pain, boosts immunity, improves sleep quality, and supports digestive health.",
        frequency: "Once daily, preferably in the evening."
    },
    {
        id: "mint-digestive-tea",
        name: "Mint Digestive Relief Tea",
        symptoms: ["indigestion", "bloating", "gas", "nausea", "stomach ache"],
        description: "A soothing herbal tea that calms the digestive system and relieves discomfort from indigestion, bloating, and gas.",
        ingredients: [
            { name: "Fresh Mint Leaves", quantity: "10-15 leaves", icon: "fas fa-leaf" },
            { name: "Ginger", quantity: "1/2 inch piece, sliced", icon: "fas fa-root-alt" },
            { name: "Fennel Seeds", quantity: "1/2 teaspoon", icon: "fas fa-seedling" },
            { name: "Cumin Seeds", quantity: "1/2 teaspoon", icon: "fas fa-seedling" },
            { name: "Water", quantity: "2 cups", icon: "fas fa-tint" },
            { name: "Lemon Juice", quantity: "1 teaspoon (optional)", icon: "fas fa-lemon" }
        ],
        instructions: [
            "Crush mint leaves gently to release their oils.",
            "In a saucepan, add water, mint leaves, ginger, fennel seeds, and cumin seeds.",
            "Bring to a boil, then reduce heat and simmer for 5-7 minutes.",
            "Strain into a cup and add lemon juice if desired.",
            "Sip slowly while warm."
        ],
        benefits: "Relieves digestive discomfort, reduces bloating and gas, calms stomach muscles, and improves digestion.",
        frequency: "Drink 30 minutes after meals as needed."
    },
    {
        id: "neem-skin-wash",
        name: "Neem Skin Cleansing Wash",
        symptoms: ["acne", "eczema", "skin irritation", "rashes", "fungal infection"],
        description: "An antibacterial and antifungal skin wash made from neem leaves that helps clear various skin conditions and promotes healthy skin.",
        ingredients: [
            { name: "Fresh Neem Leaves", quantity: "20-25 leaves", icon: "fas fa-leaf" },
            { name: "Water", quantity: "4 cups", icon: "fas fa-tint" },
            { name: "Turmeric Powder", quantity: "1/2 teaspoon (optional)", icon: "fas fa-root-alt" },
            { name: "Rose Water", quantity: "2 tablespoons (optional)", icon: "fas fa-tint" }
        ],
        instructions: [
            "Wash neem leaves thoroughly.",
            "Boil neem leaves in 4 cups of water for 15-20 minutes.",
            "Allow the water to cool to room temperature.",
            "Strain the liquid and discard the leaves.",
            "Add turmeric powder and rose water if using.",
            "Use as a facial wash or apply to affected areas with a cotton ball."
        ],
        benefits: "Reduces acne and inflammation, fights bacterial and fungal infections, soothes skin irritation, and promotes clear skin.",
        frequency: "Use 1-2 times daily until condition improves."
    },
    {
        id: "ashwagandha-sleep-tonic",
        name: "Ashwagandha Sleep and Stress Tonic",
        symptoms: ["insomnia", "stress", "anxiety", "fatigue", "weak immunity"],
        description: "A calming tonic that helps reduce stress, improve sleep quality, and boost overall vitality using the adaptogenic properties of ashwagandha.",
        ingredients: [
            { name: "Ashwagandha Powder", quantity: "1 teaspoon", icon: "fas fa-seedling" },
            { name: "Warm Milk", quantity: "1 cup", icon: "fas fa-wine-bottle" },
            { name: "Honey", quantity: "1 teaspoon", icon: "fas fa-honey-pot" },
            { name: "Cardamom Powder", quantity: "A pinch", icon: "fas fa-seedling" },
            { name: "Ghee", quantity: "1/2 teaspoon (optional)", icon: "fas fa-oil-can" }
        ],
        instructions: [
            "Heat milk until warm but not boiling.",
            "Add ashwagandha powder and cardamom powder, whisking continuously.",
            "Simmer for 5 minutes, stirring occasionally.",
            "Remove from heat and add honey and ghee if using.",
            "Stir well and drink warm about 30 minutes before bedtime."
        ],
        benefits: "Reduces stress and anxiety, improves sleep quality, boosts energy levels, and enhances immune function.",
        frequency: "Once daily, preferably in the evening before sleep."
    },
    {
        id: "aloe-skin-gel",
        name: "Fresh Aloe Vera Soothing Gel",
        symptoms: ["sunburn", "skin irritation", "burns", "dry skin", "minor wounds"],
        description: "A cooling, healing gel made from fresh aloe vera that provides immediate relief for various skin conditions and promotes skin regeneration.",
        ingredients: [
            { name: "Fresh Aloe Vera Leaf", quantity: "1 large leaf", icon: "fas fa-leaf" },
            { name: "Vitamin E Oil", quantity: "5-6 drops (optional)", icon: "fas fa-oil-can" },
            { name: "Lavender Essential Oil", quantity: "2-3 drops (optional)", icon: "fas fa-tint" }
        ],
        instructions: [
            "Cut a fresh aloe vera leaf from the plant.",
            "Slice open the leaf and scoop out the clear gel.",
            "Place the gel in a clean bowl and whisk until smooth.",
            "Add vitamin E oil and lavender essential oil if using.",
            "Apply directly to affected areas of skin.",
            "Store remaining gel in an airtight container in refrigerator for up to one week."
        ],
        benefits: "Soothes burns and skin irritation, promotes wound healing, moisturizes dry skin, and reduces inflammation.",
        frequency: "Apply 2-3 times daily as needed."
    },
    {
        id: "brahmi-memory-tonic",
        name: "Brahmi Memory and Focus Tonic",
        symptoms: ["poor memory", "lack of focus", "brain fog", "mental fatigue", "anxiety"],
        description: "A traditional Ayurvedic brain tonic that enhances cognitive function, improves memory, and reduces mental stress using Brahmi (Bacopa monnieri).",
        ingredients: [
            { name: "Brahmi Powder", quantity: "1/2 teaspoon", icon: "fas fa-leaf" },
            { name: "Warm Water", quantity: "1 cup", icon: "fas fa-tint" },
            { name: "Honey", quantity: "1 teaspoon", icon: "fas fa-honey-pot" },
            { name: "Ghee", quantity: "1/2 teaspoon", icon: "fas fa-oil-can" }
        ],
        instructions: [
            "Mix brahmi powder with a little warm water to form a paste.",
            "Add the remaining warm water and stir well.",
            "Add honey and ghee, mixing thoroughly.",
            "Drink on an empty stomach in the morning."
        ],
        benefits: "Improves memory and learning ability, enhances focus and concentration, reduces anxiety, and supports overall brain health.",
        frequency: "Once daily in the morning for at least 4-6 weeks for best results."
    },
    {
        id: "cinnamon-blood-sugar-tea",
        name: "Cinnamon Blood Sugar Balance Tea",
        symptoms: ["high blood sugar", "insulin resistance", "metabolic syndrome", "cravings"],
        description: "A simple tea that helps regulate blood sugar levels and improve insulin sensitivity using cinnamon, a natural blood sugar regulator.",
        ingredients: [
            { name: "Cinnamon Stick", quantity: "1-inch piece", icon: "fas fa-tree" },
            { name: "Water", quantity: "1.5 cups", icon: "fas fa-tint" },
            { name: "Lemon Juice", quantity: "1 teaspoon (optional)", icon: "fas fa-lemon" }
        ],
        instructions: [
            "Break the cinnamon stick into smaller pieces.",
            "Add cinnamon pieces to water in a saucepan.",
            "Bring to a boil, then reduce heat and simmer for 15 minutes.",
            "Remove from heat and let steep for 10 more minutes.",
            "Strain into a cup and add lemon juice if desired.",
            "Drink warm 30 minutes before meals."
        ],
        benefits: "Lowers blood sugar levels, improves insulin sensitivity, reduces sugar cravings, and supports metabolic health.",
        frequency: "Drink 2-3 times daily before meals."
    },
    
    {
        id: "cardamom-digestive-aid",
        name: "Cardamom Digestive Aid",
        symptoms: ["bad breath", "indigestion", "acid reflux", "stomach cramps", "nausea"],
        description: "A simple yet effective digestive aid using cardamom pods to relieve various digestive issues and freshen breath naturally.",
        ingredients: [
            { name: "Cardamom Pods", quantity: "2-3 pods", icon: "fas fa-seedling" }
        ],
        instructions: [
            "Take 2-3 cardamom pods after meals.",
            "Chew the pods thoroughly to release the oils and beneficial compounds.",
            "Swallow the fibrous material or spit it out if preferred."
        ],
        benefits: "Relieves indigestion and acid reflux, freshens breath, reduces stomach cramps, and improves overall digestion.",
        frequency: "After each meal as needed."
    },
    {
        id: "triphala-detox-tea",
        name: "Triphala Detox and Digestive Tea",
        symptoms: ["constipation", "poor digestion", "toxin buildup", "weak immunity", "skin issues"],
        description: "A traditional Ayurvedic formula combining three fruits that cleanses the digestive system, supports elimination, and promotes overall health.",
        ingredients: [
            { name: "Triphala Powder", quantity: "1 teaspoon", icon: "fas fa-leaf" },
            { name: "Warm Water", quantity: "1 cup", icon: "fas fa-tint" },
            { name: "Honey", quantity: "1 teaspoon (optional)", icon: "fas fa-honey-pot" }
        ],
        instructions: [
            "Add triphala powder to warm water.",
            "Stir well until the powder is completely dissolved.",
            "Add honey if desired for taste.",
            "Drink on an empty stomach either in the morning or before bedtime."
        ],
        benefits: "Gentle bowel regulation, digestive system cleansing, immune support, and antioxidant protection.",
        frequency: "Once daily, either in the morning or evening."
    },
   
     {
    "id": "ajwain-water-indigestion",
    "name": "Ajwain Water for Indigestion",
    "symptoms": ["indigestion", "stomach ache", "acidity", "heaviness"],
    "description": "A traditional Indian remedy using carom seeds (Ajwain) which contain active enzymes that improve the flow of stomach acids, providing quick relief from indigestion and stomach discomfort.",
    "ingredients": [
      { "name": "Ajwain (Carom Seeds)", "quantity": "1 tsp", "icon": "fas fa-seedling" },
      { "name": "Warm Water", "quantity": "1 glass (250ml)", "icon": "fas fa-tint" },
      { "name": "Black Salt (Kala Namak)", "quantity": "A pinch", "icon": "fas fa-gem" }
    ],
    "instructions": [
      "Lightly roast the Ajwain seeds on a pan until aromatic.",
      "Add the roasted seeds and a pinch of black salt to a glass of warm water.",
      "Stir well and drink immediately."
    ],
    "benefits": "Boosts digestion, provides instant relief from acidity and gas, and eases colic pain due to its anti-inflammatory properties.",
    "frequency": "Drink once after a heavy meal as needed."
  },
  {
    "id": "fennel-tea-heartburn",
    "name": "Fennel Seed Tea for Heartburn",
    "symptoms": ["heartburn", "acid reflux", "burning sensation"],
    "description": "A cooling and soothing tea made from fennel seeds (Saunf) that helps neutralize stomach acid, reduce inflammation, and ease the burning sensation of heartburn.",
    "ingredients": [
      { "name": "Fennel Seeds (Saunf)", "quantity": "1 tsp, lightly crushed", "icon": "fas fa-seedling" },
      { "name": "Hot Water", "quantity": "1 cup (240ml)", "icon": "fas fa-tint" },
      { "name": "Mishri (Rock Sugar)", "quantity": "Optional, to taste", "icon": "fas fa-cube" }
    ],
    "instructions": [
      "Place the lightly crushed fennel seeds in a mug.",
      "Pour boiling water over the seeds.",
      "Cover and let it steep for 10 minutes.",
      "Strain the tea and add Mishri if desired."
    ],
    "benefits": "Cools the digestive tract, reduces excess stomach acid, and acts as a carminative to prevent gas formation.",
    "frequency": "Sip a cup 20 minutes after meals or when experiencing symptoms."
  },
    {
    "id": "peppermint-tea-bloating",
    "name": "Peppermint (Pudina) Tea for Bloating",
    "symptoms": ["bloating", "stomach fullness", "trapped gas"],
    "description": "A refreshing tea made from mint leaves (Pudina) that relaxes stomach muscles due to its menthol content, allowing trapped gas to pass and reducing painful bloating.",
    "ingredients": [
      { "name": "Fresh Mint Leaves", "quantity": "10-12 leaves", "icon": "fas fa-leaf" },
      { "name": "Hot Water", "quantity": "1 cup (240ml)", "icon": "fas fa-tint" },
      { "name": "Honey or Lemon", "quantity": "Optional, to taste", "icon": "fas fa-lemon" }
    ],
    "instructions": [
      "Gently tear or muddle the fresh mint leaves and place them in a cup.",
      "Pour hot (not boiling) water over the leaves.",
      "Let it steep for 5-7 minutes.",
      "Strain and add honey or lemon if you wish."
    ],
    "benefits": "Acts as an antispasmodic, relieving muscle spasms in the intestines, promoting the expulsion of gas, and soothing the digestive system.",
    "frequency": "Drink a cup between meals, 1-2 times a day."
  },
  {
    "id": "ginger-hing-gas-relief",
    "name": "Ginger & Hing Concoction for Gas",
    "symptoms": ["gas", "flatulence", "abdominal discomfort"],
    "description": "A potent Ayurvedic combination of ginger (Adrak) and asafoetida (Hing), known for its strong anti-flatulent (carminative) properties that provide quick relief.",
    "ingredients": [
      { "name": "Dry Ginger Powder (Saunth)", "quantity": "1/2 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Asafoetida (Hing)", "quantity": "A pinch", "icon": "fas fa-mortar-pestle" },
      { "name": "Warm Water", "quantity": "1/2 cup", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "In a small glass, add the dry ginger powder and asafoetida.",
      "Pour in the warm water.",
      "Stir vigorously and drink immediately."
    ],
    "benefits": "Provides almost immediate relief from gas and flatulence by aiding digestion and helping to expel trapped air from the stomach and intestines.",
    "frequency": "Take one small glass as soon as symptoms appear."
  },
  {
    "id": "isabgol-constipation-relief",
    "name": "Psyllium Husk (Isabgol) for Constipation",
    "symptoms": ["constipation", "hard stools", "straining"],
    "description": "A gentle and natural bulk-forming laxative. Isabgol absorbs water in the gut, swelling to create a softer, bulkier stool that is easier to pass.",
    "ingredients": [
      { "name": "Psyllium Husk (Isabgol)", "quantity": "1-2 tsp", "icon": "fas fa-seedling" },
      { "name": "Warm Water or Milk", "quantity": "1 large glass (300ml)", "icon": "fas fa-glass-whiskey" }
    ],
    "instructions": [
      "Add the Isabgol to a full glass of warm water or milk.",
      "Stir quickly and drink the mixture immediately before it thickens.",
      "It is helpful to drink another glass of plain water afterward."
    ],
    "benefits": "Softens stool, adds bulk to promote regularity, and cleanses the colon without causing dependency or harsh cramps.",
    "frequency": "Take one serving at bedtime for 1-3 consecutive days."
  },
  {
    "id": "pomegranate-peel-diarrhea",
    "name": "Pomegranate Peel Tea for Diarrhea",
    "symptoms": ["diarrhea", "loose stools", "stomach cramps"],
    "description": "A powerful astringent remedy using dried pomegranate (Anar) peel, which is rich in tannins that help control loose motions and soothe intestinal inflammation.",
    "ingredients": [
      { "name": "Sun-dried Pomegranate Peel", "quantity": "A small handful", "icon": "fas fa-band-aid" },
      { "name": "Water", "quantity": "2 cups", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Add the dried pomegranate peel to 2 cups of water in a small pot.",
      "Bring to a boil, then reduce heat and simmer until the water is reduced by half.",
      "Let it cool down to a drinkable temperature.",
      "Strain and drink."
    ],
    "benefits": "Contains potent tannins and alkaloids that reduce inflammation in the gut lining, tighten the intestinal walls, and effectively help stop diarrhea.",
    "frequency": "Drink a small glass (100ml) 2-3 times a day until symptoms subside."
  },
  {
    "id": "ginger-lemon-nausea",
    "name": "Ginger & Lemon Juice for Nausea",
    "symptoms": ["nausea", "vomiting", "upset stomach"],
    "description": "A quick-acting remedy where the powerful antiemetic compounds in ginger (gingerols) combine with the refreshing nature of lemon to calm an upset stomach.",
    "ingredients": [
      { "name": "Fresh Ginger Juice", "quantity": "1 tsp", "icon": "fas fa-hand-holding-water" },
      { "name": "Fresh Lemon Juice", "quantity": "1 tsp", "icon": "fas fa-lemon" },
      { "name": "Honey", "quantity": "1/2 tsp (optional)", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Grate a small piece of fresh ginger and squeeze it to extract the juice.",
      "Mix equal parts ginger juice and lemon juice in a small spoon or cup.",
      "Add a little honey to improve the taste if desired.",
      "Sip the mixture slowly."
    ],
    "benefits": "Ginger is scientifically proven to be an effective antiemetic that helps settle the stomach, while lemon provides a calming, fresh flavor.",
    "frequency": "Take one teaspoon every few hours as needed, but do not exceed 4-5 times a day."
  },
  {
    "id": "triphala-ibs-support",
    "name": "Triphala Powder for IBS Support",
    "symptoms": ["bloating", "gas", "constipation", "diarrhea"],
    "description": "An ancient Ayurvedic formulation of three fruits (Amla, Bibhitaki, Haritaki). Triphala acts as a gut modulator, helping to regulate bowel movements and tone the digestive tract, making it beneficial for IBS.",
    "ingredients": [
      { "name": "Triphala Churna (Powder)", "quantity": "1/2 to 1 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Warm Water", "quantity": "1 cup", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Mix the Triphala powder in a cup of warm water.",
      "Stir well and let it sit for about 10 minutes to allow the powder to settle.",
      "Drink the water, leaving the dregs at the bottom.",
      "It is traditionally taken before bed."
    ],
    "benefits": "Helps balance the gut microbiome, gently cleanses the colon, and provides relief from both constipation and diarrhea by toning the bowel muscles.",
    "frequency": "Take once daily before bedtime. Start with a small dose (1/2 tsp) and see how your body reacts."
  },
  {
    "id": "chamomile-tea-cramps",
    "name": "Chamomile Tea for Stomach Cramps",
    "symptoms": ["stomach cramps", "intestinal spasms", "gas pains"],
    "description": "A gentle, soothing herbal tea known for its anti-inflammatory and antispasmodic properties, which help to relax the smooth muscles of the stomach and intestine.",
    "ingredients": [
      { "name": "Dried Chamomile Flowers", "quantity": "1 tbsp", "icon": "fas fa-spa" },
      { "name": "Hot Water", "quantity": "1 cup", "icon": "fas fa-tint" },
      { "name": "Honey", "quantity": "To taste", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Place the chamomile flowers in a tea infuser or directly in a mug.",
      "Pour hot water over the flowers and cover the mug.",
      "Let it steep for 5-10 minutes for maximum benefit.",
      "Strain and add honey to taste."
    ],
    "benefits": "Contains compounds like apigenin that bind to certain receptors in the brain to decrease anxiety and also relax muscles, easing painful spasms in the gut.",
    "frequency": "Drink 2-3 cups a day, especially when experiencing cramps."
  },
  {
    "id": "cardamom-ginger-appetizer",
    "name": "Cardamom & Ginger Appetite Stimulant",
    "symptoms": ["loss of appetite", "feeling of fullness", "poor digestion"],
    "description": "A warm, aromatic infusion that stimulates the digestive fire (agni) according to Ayurveda. Cardamom (Elaichi) is a well-known appetizer that promotes the secretion of digestive juices.",
    "ingredients": [
      { "name": "Green Cardamom Pods", "quantity": "2-3 pods, crushed", "icon": "fas fa-seedling" },
      { "name": "Fresh Ginger", "quantity": "1/2-inch piece, sliced", "icon": "fas fa-leaf" },
      { "name": "Hot Water", "quantity": "1 cup", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Add the crushed cardamom pods and ginger slices to a mug.",
      "Pour hot water over them and cover.",
      "Let the mixture steep for 10-15 minutes.",
      "Strain and sip slowly."
    ],
    "benefits": "Acts as a digestive stimulant, improves the secretion of bile and other digestive enzymes, reduces feelings of fullness, and enhances appetite.",
    "frequency": "Drink a small cup about 30 minutes before your main meals."
  },
  {
    "id": "ginger-mint-motion-sickness",
    "name": "Ginger or Mint for Motion Sickness",
    "symptoms": ["motion sickness", "travel nausea", "dizziness"],
    "description": "A simple and highly effective on-the-go remedy. Chewing a small piece of ginger or a few fresh mint leaves can quickly alleviate the symptoms of motion sickness.",
    "ingredients": [
      { "name": "Fresh Ginger", "quantity": "A small, thin slice", "icon": "fas fa-leaf" },
      { "name": "OR: Fresh Mint Leaves", "quantity": "3-4 leaves", "icon": "fas fa-leaf" }
    ],
    "instructions": [
      "Before or during travel, when you start to feel uneasy, take action.",
      "For Ginger: Peel a small piece of fresh ginger and chew on a thin slice slowly.",
      "For Mint: Simply chew on 3-4 fresh, clean mint leaves."
    ],
    "benefits": "Ginger is a powerful anti-nausea agent that settles the stomach. Mint soothes the stomach and its strong, refreshing aroma helps combat dizziness and nausea.",
    "frequency": "As needed during travel."
  },
  {
    "id": "turmeric-paste-hemorrhoids",
    "name": "Soothing Turmeric Paste for Hemorrhoids",
    "symptoms": ["pain", "swelling", "itching", "hemorrhoids"],
    "description": "An anti-inflammatory and antiseptic paste for external application ONLY. Turmeric (Haldi) contains curcumin, which helps reduce swelling, pain, and itching associated with external hemorrhoids.",
    "ingredients": [
      { "name": "Turmeric Powder (Haldi)", "quantity": "1 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Coconut Oil or Ghee", "quantity": "Enough to make a paste", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "In a small bowl, mix the turmeric powder with just enough coconut oil or ghee to form a thick, smooth paste.",
      "Gently apply a small amount of the paste directly to the affected external area.",
      "Leave it on for 20-30 minutes, or overnight if comfortable.",
      "Rinse gently with warm water."
    ],
    "benefits": "The potent anti-inflammatory properties of curcumin reduce swelling and pain, while the oil base soothes irritation and promotes healing.",
    "frequency": "Apply 1-2 times daily until symptoms improve. Discontinue if irritation occurs."
  },
  {
    "id": "tulsi-ginger-kadha-cold",
    "name": "Tulsi & Ginger Kadha for Common Cold",
    "symptoms": ["common cold", "runny nose", "sneezing", "mild body ache"],
    "description": "A traditional Ayurvedic decoction (Kadha) made with Holy Basil (Tulsi) and Ginger, known for its antiviral and antibacterial properties to fight cold symptoms and boost immunity.",
    "ingredients": [
      { "name": "Tulsi (Holy Basil) Leaves", "quantity": "10-12 leaves", "icon": "fas fa-leaf" },
      { "name": "Ginger (Adrak)", "quantity": "1-inch piece, grated", "icon": "fas fa-seedling" },
      { "name": "Black Peppercorns", "quantity": "4-5, crushed", "icon": "fas fa-circle" },
      { "name": "Water", "quantity": "2 cups", "icon": "fas fa-tint" },
      { "name": "Honey (Shahad)", "quantity": "1 tsp (optional)", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Add Tulsi leaves, grated ginger, and crushed peppercorns to 2 cups of water in a pot.",
      "Bring to a boil and then simmer on low heat until the liquid reduces to half.",
      "Strain the decoction into a cup.",
      "Let it cool slightly, then stir in honey just before drinking."
    ],
    "benefits": "Boosts immunity, relieves nasal and chest congestion, soothes the throat, and may reduce the duration and severity of a common cold.",
    "frequency": "Drink one warm cup twice a day for 3-5 days."
  },
  {
    "id": "mulethi-tea-dry-cough",
    "name": "Mulethi (Licorice) Tea for Dry Cough",
    "symptoms": ["dry cough", "tickly throat", "throat irritation", "hoarseness"],
    "description": "A soothing herbal tea from Licorice root (Mulethi), which has demulcent properties that form a protective film over the throat lining, relieving irritation and suppressing a dry, hacking cough.",
    "ingredients": [
      { "name": "Mulethi (Licorice) Root", "quantity": "1-inch stick", "icon": "fas fa-pencil-alt" },
      { "name": "Water", "quantity": "1.5 cups", "icon": "fas fa-tint" },
      { "name": "Honey (Shahad)", "quantity": "1 tsp", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Lightly crush the Mulethi stick and add it to water in a saucepan.",
      "Bring the water to a boil and simmer for 5-7 minutes.",
      "Strain the tea into a mug.",
      "Allow it to cool to a warm temperature before adding honey."
    ],
    "benefits": "Acts as a natural demulcent and expectorant, soothing the respiratory tract, reducing throat inflammation, and providing relief from persistent dry coughs.",
    "frequency": "Sip slowly 2-3 times a day, especially when the throat feels irritated."
  },
  {
    "id": "honey-pepper-wet-cough",
    "name": "Honey & Pepper Mix for Productive Cough",
    "symptoms": ["productive cough", "wet cough", "chest congestion", "mucus"],
    "description": "A simple but powerful Ayurvedic remedy combining the antibacterial properties of honey with the warming, expectorant nature of black pepper to help loosen and expel mucus from the chest.",
    "ingredients": [
      { "name": "Raw Honey (Shahad)", "quantity": "1 tbsp", "icon": "fas fa-burn" },
      { "name": "Black Pepper Powder", "quantity": "1/4 tsp", "icon": "fas fa-circle" },
      { "name": "Turmeric (Haldi) Powder", "quantity": "A pinch (optional)", "icon": "fas fa-mortar-pestle" }
    ],
    "instructions": [
      "In a small bowl or spoon, take the honey.",
      "Add the black pepper powder and optional turmeric powder.",
      "Mix well to form a thick paste.",
      "Consume the mixture slowly, allowing it to coat your throat."
    ],
    "benefits": "Helps to liquefy thick mucus (phlegm), making it easier to cough up and clear the airways, while honey's antimicrobial properties help fight infection.",
    "frequency": "Take one teaspoon 2-3 times a day. Follow with a sip of warm water."
  },
  {
    "id": "turmeric-gargle-sore-throat",
    "name": "Turmeric & Salt Water Gargle for Sore Throat",
    "symptoms": ["sore throat", "painful swallowing", "throat inflammation"],
    "description": "A time-tested antiseptic gargle. Salt is an astringent that helps draw out fluid from inflamed tissues, while turmeric's curcumin is a powerful anti-inflammatory and antimicrobial agent.",
    "ingredients": [
      { "name": "Warm Water", "quantity": "1 glass (250ml)", "icon": "fas fa-tint" },
      { "name": "Salt (Namak)", "quantity": "1/2 tsp", "icon": "fas fa-gem" },
      { "name": "Turmeric (Haldi) Powder", "quantity": "1/4 tsp", "icon": "fas fa-mortar-pestle" }
    ],
    "instructions": [
      "Pour warm (not hot) water into a glass.",
      "Add the salt and turmeric powder and stir until they are fully dissolved.",
      "Take a large sip, tilt your head back, and gargle for 30 seconds.",
      "Spit the solution out. Do not swallow it."
    ],
    "benefits": "Reduces swelling and pain, cleanses the throat of bacteria and irritants, and provides immediate soothing relief.",
    "frequency": "Gargle 3-4 times a day, especially in the morning and before bed."
  },
  {
    "id": "ajwain-steam-sinus-congestion",
    "name": "Ajwain Steam for Sinus Congestion",
    "symptoms": ["sinus congestion", "blocked nose", "sinus headache", "facial pressure"],
    "description": "An effective steam therapy where the strong aromatic compounds from Ajwain (Carom seeds) act as a natural decongestant, helping to open up blocked nasal passages and relieve sinus pressure.",
    "ingredients": [
      { "name": "Boiling Water", "quantity": "A large bowl", "icon": "fas fa-tint" },
      { "name": "Ajwain (Carom Seeds)", "quantity": "1 tbsp", "icon": "fas fa-seedling" },
      { "name": "Eucalyptus Oil (Nilgiri Tel)", "quantity": "2-3 drops (optional)", "icon": "fas fa-flask" }
    ],
    "instructions": [
      "Pour boiling water carefully into a large, heat-proof bowl.",
      "Add the Ajwain seeds and optional eucalyptus oil to the water.",
      "Lean over the bowl, keeping a safe distance from the water.",
      "Drape a towel over your head to trap the steam. Close your eyes and inhale deeply through your nose for 5-10 minutes."
    ],
    "benefits": "The steam moisturizes dry nasal passages, while the active compounds in Ajwain and eucalyptus help to thin mucus, clear blockages, and reduce inflammation.",
    "frequency": "Use 2-3 times a day when symptoms are severe."
  },
  {
    "id": "giloy-decoction-flu",
    "name": "Giloy Decoction for Flu-like Symptoms",
    "symptoms": ["flu symptoms", "fever", "body ache", "chills", "fatigue"],
    "description": "Giloy is revered in Ayurveda as 'Amrita' for its potent immunomodulatory and antipyretic (fever-reducing) properties. It helps the body fight infections and reduces fever and body aches.",
    "ingredients": [
      { "name": "Giloy Stem (fresh)", "quantity": "2-inch piece", "icon": "fas fa-code-branch" },
      { "name": "Water", "quantity": "2 cups", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Lightly crush the fresh Giloy stem to expose the inner pulp.",
      "Add the crushed stem to 2 cups of water in a saucepan.",
      "Boil and simmer until the water reduces to about half a cup.",
      "Strain the decoction and drink it while it's warm."
    ],
    "benefits": "Helps reduce fever naturally, boosts the body's defence mechanism to fight viruses, and alleviates the body aches and fatigue associated with the flu.",
    "frequency": "Drink half a cup once or twice a day for the duration of the illness."
  },
  {
    "id": "ashwagandha-milk-immunity",
    "name": "Ashwagandha Milk for Immune Support",
    "symptoms": ["weak immune system", "frequent illness", "fatigue", "stress"],
    "description": "Ashwagandha is a premier adaptogenic herb in Ayurveda. It helps the body manage stress (a key factor in weakened immunity) and supports a robust immune response. This calming milk is a nourishing way to build resilience.",
    "ingredients": [
      { "name": "Ashwagandha Powder", "quantity": "1 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Milk (dairy or almond)", "quantity": "1 cup (240ml)", "icon": "fas fa-glass-whiskey" },
      { "name": "Turmeric Powder", "quantity": "1/4 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Jaggery or Honey", "quantity": "To taste", "icon": "fas fa-cube" }
    ],
    "instructions": [
      "Gently heat the milk in a small saucepan. Do not boil.",
      "Add the Ashwagandha and turmeric powder to the warm milk.",
      "Whisk well until there are no lumps.",
      "Pour into a mug and sweeten with jaggery or honey to taste."
    ],
    "benefits": "Enhances the body's resilience to stress, improves energy levels, promotes restful sleep, and helps modulate the immune system for long-term health.",
    "frequency": "Drink one warm cup daily, preferably an hour before bedtime."
  },
  {
    "id": "neem-turmeric-acne-paste",
    "name": "Neem & Turmeric Anti-Acne Paste",
    "symptoms": ["acne", "pimples", "oily skin", "skin inflammation"],
    "description": "A powerful antiseptic and antibacterial face paste that combines the purifying properties of Neem with the anti-inflammatory benefits of Turmeric to combat acne-causing bacteria and reduce redness.",
    "ingredients": [
      { "name": "Neem Leaf Powder", "quantity": "1 tbsp", "icon": "fas fa-leaf" },
      { "name": "Turmeric (Haldi) Powder", "quantity": "1/4 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Rose Water (Gulab Jal)", "quantity": "Enough to make a paste", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "In a clean bowl, mix the Neem powder and Turmeric powder.",
      "Slowly add rose water, stirring continuously, to form a smooth, spreadable paste.",
      "Apply a thin layer to the affected areas or the entire face, avoiding eyes and lips.",
      "Leave it on for 15-20 minutes, or until it dries completely.",
      "Rinse off with cool water and pat your skin dry."
    ],
    "benefits": "Helps to kill acne-causing bacteria, control excess oil production, soothe inflammation, and prevent new breakouts.",
    "frequency": "Use 2-3 times a week for best results."
  },
  {
    "id": "aloe-vera-gel-eczema",
    "name": "Soothing Aloe Vera Gel for Eczema",
    "symptoms": ["eczema", "dermatitis", "itchy skin", "redness", "inflammation"],
    "description": "Pure Aloe Vera (Ghritkumari) gel is a natural moisturizer and anti-inflammatory agent that provides a cooling sensation and helps soothe the itching, redness, and irritation associated with eczema flare-ups.",
    "ingredients": [
      { "name": "Fresh Aloe Vera Leaf", "quantity": "1", "icon": "fas fa-leaf" }
    ],
    "instructions": [
      "Cut a mature leaf from an Aloe Vera plant.",
      "Slice it open and scoop out the clear gel using a spoon.",
      "Gently apply a generous layer of the fresh gel directly onto the affected skin.",
      "Let it air dry and absorb into the skin. There is no need to rinse it off."
    ],
    "benefits": "Hydrates dry, flaky skin, reduces inflammation, and provides immediate relief from itching and burning sensations. Note: This helps manage symptoms, it is not a cure.",
    "frequency": "Apply 2-3 times a day, especially after bathing."
  },
  {
    "id": "besan-ubtan-dry-skin",
    "name": "Moisturizing Besan Ubtan for Dry Skin",
    "symptoms": ["dry skin", "dull skin", "flakiness", "uneven skin tone"],
    "description": "A traditional Indian 'Ubtan' (paste) perfect for dry weather. Gram flour (Besan) gently cleanses while milk cream (Malai) provides deep nourishment, leaving the skin soft, supple, and glowing.",
    "ingredients": [
      { "name": "Gram Flour (Besan)", "quantity": "2 tbsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Milk Cream (Malai)", "quantity": "1 tbsp", "icon": "fas fa-tint" },
      { "name": "Turmeric (Haldi) Powder", "quantity": "A pinch", "icon": "fas fa-mortar-pestle" },
      { "name": "Honey (Shahad)", "quantity": "1 tsp (optional)", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Combine all ingredients in a bowl to form a smooth, thick paste.",
      "Apply evenly to your face and neck.",
      "Leave it on for 20 minutes.",
      "Before rinsing, gently massage with damp fingers in a circular motion to exfoliate.",
      "Wash off with lukewarm water."
    ],
    "benefits": "Cleanses without stripping natural oils, deeply moisturizes, removes dead skin cells, and imparts a healthy glow.",
    "frequency": "Use once or twice a week."
  },
  {
    "id": "sandalwood-paste-sunburn",
    "name": "Cooling Sandalwood Paste for Sunburn",
    "symptoms": ["sunburn", "minor burns", "skin redness", "burning sensation"],
    "description": "Sandalwood (Chandan) is renowned for its cooling and anti-inflammatory properties. When mixed with pure Rose Water, it creates a soothing paste that provides instant relief from the heat and sting of sunburn.",
    "ingredients": [
      { "name": "Sandalwood (Chandan) Powder", "quantity": "2 tbsp", "icon": "fas fa-tree" },
      { "name": "Pure Rose Water (Gulab Jal)", "quantity": "Enough to make a paste", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "In a bowl, slowly add rose water to the sandalwood powder.",
      "Mix until you have a smooth, lump-free paste.",
      "Gently apply a thick layer over the sunburnt area.",
      "Allow it to dry naturally for 15-20 minutes.",
      "Rinse off gently with cool water."
    ],
    "benefits": "Immediately cools the skin, reduces redness and inflammation, and helps prevent peeling.",
    "frequency": "Apply once or twice a day until the sunburn subsides."
  },
  {
    "id": "tea-tree-oil-fungal-infection",
    "name": "Tea Tree Oil for Fungal Infections",
    "symptoms": ["fungal infections", "ringworm", "athlete's foot", "itching"],
    "description": "Tea Tree oil is a potent natural antifungal and antiseptic. When diluted, it can be applied topically to combat fungal infections like ringworm and athlete's foot.",
    "ingredients": [
      { "name": "Tea Tree Essential Oil", "quantity": "3-4 drops", "icon": "fas fa-flask" },
      { "name": "Coconut Oil (Carrier Oil)", "quantity": "1 tbsp", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "NEVER apply Tea Tree oil undiluted. Always mix it with a carrier oil.",
      "Mix the drops of tea tree oil into the coconut oil.",
      "Using a cotton ball, apply the diluted oil mix to the clean, dry, affected area.",
      "Let it absorb into the skin."
    ],
    "benefits": "Effectively fights fungal growth, reduces itching, and helps heal the affected skin.",
    "frequency": "Apply twice daily. Continue for a week after symptoms disappear to prevent recurrence."
  },
  {
    "id": "amla-hair-mask-hair-loss",
    "name": "Amla Power-Mask for Hair Fall",
    "symptoms": ["hair loss", "hair thinning", "premature graying", "weak hair"],
    "description": "Amla (Indian Gooseberry) is a powerhouse of Vitamin C and antioxidants. This hair mask strengthens hair follicles, promotes growth, reduces hair fall, and adds volume and shine.",
    "ingredients": [
      { "name": "Amla Powder", "quantity": "3-4 tbsp", "icon": "fas fa-circle" },
      { "name": "Warm Water or Yogurt", "quantity": "Enough to make a paste", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "In a non-metallic bowl, mix Amla powder with enough warm water or yogurt to create a paste the consistency of yogurt.",
      "Let the paste sit for 15-20 minutes.",
      "Apply the paste to your scalp and hair, from roots to tips.",
      "Cover with a shower cap and leave it on for 30-45 minutes.",
      "Rinse thoroughly with cool water. You may not need a shampoo."
    ],
    "benefits": "Nourishes the scalp, strengthens hair from the roots to reduce breakage, improves hair texture, and can help delay premature graying.",
    "frequency": "Use once a week."
  },
  {
    "id": "lemon-coconut-oil-dandruff",
    "name": "Lemon & Coconut Oil for Dandruff",
    "symptoms": ["dandruff", "flaky scalp", "itchy scalp"],
    "description": "A simple pre-shampoo treatment. The citric acid in lemon helps to clear loose dandruff flakes, while coconut oil moisturizes the scalp to prevent dryness and further flaking.",
    "ingredients": [
      { "name": "Coconut Oil", "quantity": "2 tbsp", "icon": "fas fa-tint" },
      { "name": "Fresh Lemon Juice", "quantity": "1 tbsp", "icon": "fas fa-lemon" }
    ],
    "instructions": [
      "Slightly warm the coconut oil.",
      "Mix the fresh lemon juice into the warm oil.",
      "Part your hair and apply the mixture directly to your scalp using your fingertips or a cotton ball.",
      "Gently massage for 5 minutes.",
      "Leave it on for 30 minutes, then wash your hair with a mild shampoo."
    ],
    "benefits": "Helps to reduce dandruff flakes, soothes scalp itching, and provides essential moisture to prevent dryness.",
    "frequency": "Use once or twice a week. Do not use if you have open sores on your scalp."
  },
  {
    "id": "mustard-oil-brittle-nails",
    "name": "Warm Mustard Oil Soak for Brittle Nails",
    "symptoms": ["brittle nails", "dry cuticles", "chipping nails"],
    "description": "Mustard oil (Sarson ka Tel) is rich in essential fatty acids that nourish the nail bed and cuticles. A warm oil soak helps to improve circulation and strengthen nails, making them less prone to breaking.",
    "ingredients": [
      { "name": "Mustard Oil (Sarson ka Tel)", "quantity": "1/4 cup", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Gently warm the mustard oil in a small bowl until it's comfortably warm, not hot.",
      "Soak your fingertips in the warm oil for 10-15 minutes.",
      "After soaking, massage the oil into your nails and cuticles for another 5 minutes.",
      "Wipe off the excess oil. It is best to do this at night."
    ],
    "benefits": "Moisturizes dry, brittle nails, softens cuticles, and strengthens the nail plate to prevent chipping and splitting.",
    "frequency": "Perform this soak 2-3 times a week."
  },
  {
    "id": "ghee-chapped-lips",
    "name": "Pure Ghee for Chapped Lips",
    "symptoms": ["chapped lips", "dry lips", "cracked lips"],
    "description": "A simple, ancient Indian remedy for soft lips. Pure Desi Ghee (clarified butter) is an excellent emollient that deeply moisturizes and helps to heal dry, chapped lips, especially in dry weather.",
    "ingredients": [
      { "name": "Pure Ghee (Clarified Butter)", "quantity": "A tiny drop", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Take a very small amount of pure ghee on your fingertip.",
      "Apply it directly to your lips, ensuring they are fully coated.",
      "Gently massage for a minute."
    ],
    "benefits": "Provides intense hydration, creates a protective barrier to prevent moisture loss, and helps heal painful cracks.",
    "frequency": "Apply as needed throughout the day, and always apply a generous layer before bedtime."
  },
  {
    "id": "ginger-lemon-tea-headache",
    "name": "Ginger & Lemon Tea for Tension Headaches",
    "symptoms": ["headache", "tension headache", "dull ache"],
    "description": "A warm, soothing tea that combines the anti-inflammatory properties of ginger with the refreshing qualities of lemon. This helps to relax blood vessels and ease the tension that often causes headaches.",
    "ingredients": [
      { "name": "Fresh Ginger (Adrak)", "quantity": "1-inch piece, sliced", "icon": "fas fa-leaf" },
      { "name": "Hot Water", "quantity": "1 cup (240ml)", "icon": "fas fa-tint" },
      { "name": "Lemon Juice", "quantity": "1 tsp", "icon": "fas fa-lemon" },
      { "name": "Honey (Shahad)", "quantity": "To taste", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Add the fresh ginger slices to a cup.",
      "Pour boiling water over the ginger and let it steep for 5-10 minutes.",
      "Strain the tea to remove the ginger pieces.",
      "Stir in the fresh lemon juice and honey to taste.",
      "Sip slowly while warm."
    ],
    "benefits": "Ginger's compounds help reduce inflammation and pain, while the warmth of the tea promotes relaxation and eases muscle tension in the head and neck.",
    "frequency": "Drink a cup at the onset of a tension headache."
  },
  {
    "id": "peppermint-oil-migraine-relief",
    "name": "Peppermint Oil Application for Migraine Relief",
    "symptoms": ["migraine", "throbbing headache", "nausea"],
    "description": "The cooling sensation of peppermint (Pudina) oil can help soothe the throbbing pain of a migraine. Its active ingredient, menthol, has analgesic properties that provide a numbing effect when applied topically.",
    "ingredients": [
      { "name": "Peppermint Essential Oil", "quantity": "2-3 drops", "icon": "fas fa-flask" },
      { "name": "Coconut or Almond Oil (Carrier)", "quantity": "1 tbsp", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "IMPORTANT: Do not apply essential oil directly to the skin. Dilute it first.",
      "Mix the peppermint oil drops with the carrier oil.",
      "Gently massage a small amount of the diluted oil onto your temples, forehead, and the back of your neck.",
      "Avoid contact with eyes. Lie down in a quiet, dark room for best results."
    ],
    "benefits": "Provides a cooling, soothing sensation that can help dull migraine pain and alleviate associated nausea. This is for symptomatic relief, not a cure.",
    "frequency": "Apply at the first sign of a migraine. Can be reapplied after an hour if needed."
  },
  {
    "id": "turmeric-milk-joint-pain",
    "name": "Turmeric Milk (Golden Milk) for Joint Pain",
    "symptoms": ["joint pain", "arthritis symptoms", "inflammation", "stiffness"],
    "description": "A traditional Ayurvedic drink renowned for its potent anti-inflammatory effects. Curcumin, the active compound in turmeric (Haldi), helps to reduce inflammation at a molecular level, providing relief from chronic joint pain and stiffness.",
    "ingredients": [
      { "name": "Milk (dairy or plant-based)", "quantity": "1 cup (240ml)", "icon": "fas fa-glass-whiskey" },
      { "name": "Turmeric (Haldi) Powder", "quantity": "1/2 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Black Pepper Powder", "quantity": "A pinch", "icon": "fas fa-circle" },
      { "name": "Honey or Jaggery", "quantity": "To taste", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Gently warm the milk in a saucepan over low heat.",
      "Whisk in the turmeric and black pepper powder. The pepper is crucial as it enhances curcumin absorption.",
      "Heat for 4-5 minutes, but do not bring to a rolling boil.",
      "Pour into a mug and stir in your preferred sweetener.",
      "Drink while warm, preferably before bedtime."
    ],
    "benefits": "Regular consumption can help reduce systemic inflammation, ease joint pain associated with arthritis, and improve mobility.",
    "frequency": "Drink one cup daily for long-term benefits."
  },
  {
    "id": "mustard-oil-muscle-soreness",
    "name": "Warm Mustard Oil Massage for Muscle Soreness",
    "symptoms": ["muscle soreness", "body ache", "muscle spasms", "stiffness"],
    "description": "A traditional massage oil used in rural India to relieve aches from physical labor. Warm mustard oil (Sarson ka Tel) improves blood circulation, while garlic and ajwain infused in it have anti-inflammatory and pain-relieving properties.",
    "ingredients": [
      { "name": "Mustard Oil (Sarson ka Tel)", "quantity": "1/2 cup", "icon": "fas fa-tint" },
      { "name": "Garlic (Lehsun) Cloves", "quantity": "4-5, crushed", "icon": "fas fa-seedling" },
      { "name": "Ajwain (Carom Seeds)", "quantity": "1 tsp", "icon": "fas fa-seedling" }
    ],
    "instructions": [
      "Heat the mustard oil in a small pan on low heat.",
      "Add the crushed garlic cloves and ajwain seeds.",
      "Heat until the garlic turns light brown. Do not let it burn.",
      "Turn off the heat and let the oil cool down to a comfortably warm temperature.",
      "Strain the oil and massage it gently onto the sore muscles."
    ],
    "benefits": "The warming effect of the oil soothes tired muscles, improves circulation to speed up recovery, and reduces pain and stiffness.",
    "frequency": "Massage as needed, especially after strenuous activity or before sleeping."
  },
  {
    "id": "ajwain-jaggery-menstrual-cramps",
    "name": "Ajwain & Jaggery Tea for Menstrual Cramps",
    "symptoms": ["menstrual cramps", "period pain", "abdominal bloating"],
    "description": "A traditional remedy to ease menstrual discomfort. Ajwain (Carom seeds) has antispasmodic properties that help relax uterine muscles, while Jaggery (Gud) provides energy and helps prevent anemia.",
    "ingredients": [
      { "name": "Water", "quantity": "1.5 cups", "icon": "fas fa-tint" },
      { "name": "Ajwain (Carom Seeds)", "quantity": "1 tsp", "icon": "fas fa-seedling" },
      { "name": "Jaggery (Gud)", "quantity": "1-2 tsp, grated", "icon": "fas fa-cube" }
    ],
    "instructions": [
      "Bring the water to a boil in a small saucepan.",
      "Add the ajwain seeds and grated jaggery.",
      "Let it simmer for 5-7 minutes.",
      "Strain the tea into a cup and drink it while it is warm."
    ],
    "benefits": "Provides relief from menstrual cramps, helps in cleaning the uterus, and gives a gentle warming effect to the body.",
    "frequency": "Drink 1-2 times a day during the first two days of your period."
  },
  {
    "id": "clove-oil-toothache",
    "name": "Clove Application for Toothache",
    "symptoms": ["toothache", "gum pain", "tooth sensitivity"],
    "description": "The most well-known and effective home remedy for toothache. Clove (Laung) contains eugenol, a natural anesthetic and antiseptic that numbs the pain and fights germs.",
    "ingredients": [
      { "name": "Whole Clove (Laung)", "quantity": "1", "icon": "fas fa-seedling" },
      { "name": "OR: Clove Oil", "quantity": "1-2 drops", "icon": "fas fa-flask" },
      { "name": "Cotton Ball", "quantity": "A small piece", "icon": "fas fa-cannabis" }
    ],
    "instructions": [
      "Method 1 (Whole Clove): Place a whole clove between the aching tooth and your cheek. Bite down gently to release its oil. Keep it there for 15-20 minutes.",
      "Method 2 (Clove Oil): Put 1-2 drops of clove oil on a small piece of cotton.",
      "Place the cotton directly on the aching tooth, avoiding contact with your tongue and gums as it can sting.",
      "Hold it in place for 10-15 minutes."
    ],
    "benefits": "Provides rapid, temporary relief from dental pain by numbing the nerve.",
    "frequency": "Use as needed for pain relief, but see a dentist as soon as possible."
  },
  {
    "id": "turmeric-poultice-sprain",
    "name": "Turmeric & Oil Poultice for Sprains",
    "symptoms": ["sprains", "strains", "swelling", "minor injury pain"],
    "description": "A traditional anti-inflammatory paste (Lepa) applied topically to reduce swelling and pain from minor sprains and strains. Turmeric's curcumin is absorbed through the skin to act on the inflammation.",
    "ingredients": [
      { "name": "Turmeric (Haldi) Powder", "quantity": "2 tbsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Castor or Mustard Oil", "quantity": "Enough to make a paste", "icon": "fas fa-tint" },
      { "name": "Salt (optional)", "quantity": "1/2 tsp", "icon": "fas fa-gem" }
    ],
    "instructions": [
      "Gently warm the oil in a small pan.",
      "Add the turmeric powder and optional salt, and stir to make a thick, warm paste.",
      "Check the temperature to ensure it's not too hot to apply.",
      "Spread the warm paste over the affected area and cover it with a piece of cloth or bandage to hold it in place.",
      "Leave it on for a few hours or overnight."
    ],
    "benefits": "Significantly reduces swelling, bruising, and pain associated with minor musculoskeletal injuries.",
    "frequency": "Apply once a day for 2-3 days."
  },
  {
    "id": "tulsi-tea-stress-relief",
    "name": "Holy Basil (Tulsi) Tea for Stress Relief",
    "symptoms": ["stress", "anxiety", "mental fatigue", "feeling overwhelmed"],
    "description": "Holy Basil, or Tulsi, is a revered adaptogenic herb in Ayurveda. Drinking its tea helps the body adapt to stress, lowers cortisol levels, and promotes a sense of calm and clarity, making it perfect for unwinding after a long day.",
    "ingredients": [
      { "name": "Fresh Tulsi Leaves", "quantity": "8-10 leaves", "icon": "fas fa-leaf" },
      { "name": "Water", "quantity": "1.5 cups", "icon": "fas fa-tint" },
      { "name": "Honey or Jaggery", "quantity": "To taste", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Lightly crush or tear the fresh Tulsi leaves to release their oils.",
      "Add the leaves to water in a saucepan and bring to a gentle boil.",
      "Reduce the heat and let it simmer for 5-8 minutes.",
      "Strain the tea into a cup.",
      "Stir in honey or jaggery once the tea has cooled slightly."
    ],
    "benefits": "Helps calm the nervous system, supports mental clarity, reduces the negative effects of stress on the body, and has a soothing aroma.",
    "frequency": "Enjoy 1-2 cups daily, particularly in the evening to de-stress."
  },
  {
    "id": "ashwagandha-churna-anxiety",
    "name": "Ashwagandha Churna for Anxiety & Restlessness",
    "symptoms": ["anxiety", "nervousness", "restlessness", "stress"],
    "description": "Ashwagandha is a premier adaptogen known for its ability to stabilize the body's response to stress. It nourishes the nervous system, helping to reduce feelings of anxiety and promoting a calm, stable state of mind.",
    "ingredients": [
      { "name": "Ashwagandha Churna (Powder)", "quantity": "1/2 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Warm Water or Warm Milk", "quantity": "1/2 cup", "icon": "fas fa-glass-whiskey" },
      { "name": "Honey (Shahad)", "quantity": "1/2 tsp", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Mix the Ashwagandha powder with a little honey to form a paste.",
      "Consume the paste directly, followed by drinking the warm water or milk.",
      "Alternatively, whisk the powder directly into warm milk."
    ],
    "benefits": "Reduces cortisol (stress hormone) levels, calms an overactive mind, combats fatigue caused by anxiety, and supports overall neurological health.",
    "frequency": "Take once daily, preferably in the evening. Start with a smaller dose to assess tolerance."
  },
  {
    "id": "nutmeg-milk-insomnia",
    "name": "Warm Nutmeg Milk for Insomnia",
    "symptoms": ["insomnia", "poor sleep quality", "difficulty falling asleep"],
    "description": "A classic Ayurvedic remedy for promoting restful sleep. Nutmeg (Jaiphal) has mild sedative and nerve-calming properties that help induce sleep naturally when taken in very small quantities.",
    "ingredients": [
      { "name": "Milk (dairy or almond)", "quantity": "1 cup (240ml)", "icon": "fas fa-glass-whiskey" },
      { "name": "Nutmeg (Jaiphal) Powder", "quantity": "A tiny pinch (approx 1/8 tsp)", "icon": "fas fa-seedling" },
      { "name": "Cardamom (Elaichi) Powder", "quantity": "A pinch", "icon": "fas fa-seedling" }
    ],
    "instructions": [
      "Gently heat the milk in a saucepan until it is warm, but not boiling.",
      "Pour the warm milk into a mug.",
      "Stir in the tiny pinch of nutmeg and cardamom powder.",
      "Drink slowly 30-60 minutes before you plan to go to bed."
    ],
    "benefits": "Calms the mind, relaxes the body, and helps you fall asleep more easily and enjoy a deeper quality of sleep. Caution: Use nutmeg in very small amounts as large doses can be toxic.",
    "frequency": "Use as needed on nights when you have trouble sleeping."
  },
  {
    "id": "brahmi-tea-brain-fog",
    "name": "Brahmi Tea for Brain Fog & Poor Memory",
    "symptoms": ["brain fog", "poor memory", "lack of focus", "mental fatigue"],
    "description": "Brahmi is a legendary 'Medhya Rasayana' or brain tonic in Ayurveda. It enhances cognitive functions by nourishing the neurons, improving memory, and increasing concentration and alertness.",
    "ingredients": [
      { "name": "Brahmi Powder or Dried Leaves", "quantity": "1 tsp", "icon": "fas fa-leaf" },
      { "name": "Hot Water", "quantity": "1 cup", "icon": "fas fa-tint" },
      { "name": "Honey (Shahad)", "quantity": "To taste", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Place the Brahmi powder or leaves in a cup.",
      "Pour hot (not boiling) water over it.",
      "Cover and let it steep for 10 minutes.",
      "Strain the tea carefully. If using powder, let it settle and drink the water from the top.",
      "Stir in honey to taste."
    ],
    "benefits": "Helps to clear mental clutter, supports memory recall, improves focus, and calms the mind without causing drowsiness.",
    "frequency": "Drink one cup in the morning for several weeks for best results."
  },
  {
    "id": "saffron-milk-low-mood",
    "name": "Saffron (Kesar) Milk for Uplifting Mood",
    "symptoms": ["low mood", "mild depressive symptoms", "sadness", "lethargy"],
    "description": "Saffron is a prized spice known for its mood-lifting properties. It is believed to work on serotonin activity in the brain, helping to gently elevate one's spirits and combat feelings of lethargy and sadness.",
    "ingredients": [
      { "name": "Saffron (Kesar) Strands", "quantity": "3-4 strands", "icon": "fas fa-spa" },
      { "name": "Warm Milk", "quantity": "1 cup (240ml)", "icon": "fas fa-glass-whiskey" },
      { "name": "Almonds or Pistachios", "quantity": "Optional, crushed", "icon": "fas fa-seedling" }
    ],
    "instructions": [
      "Soak the saffron strands in 1 tablespoon of the warm milk for 10 minutes to release its color and aroma.",
      "Add the saffron-infused milk to the rest of the warm milk and stir.",
      "Add crushed nuts if desired for extra nutrition.",
      "Sip slowly while warm."
    ],
    "benefits": "Acts as a mild, natural mood elevator and provides a comforting, luxurious experience. This can support emotional well-being but is not a treatment for clinical depression.",
    "frequency": "Can be enjoyed once daily, either in the morning or evening."
  },
  {
    "id": "jatamansi-foot-soak-restlessness",
    "name": "Jatamansi Foot Soak for Restlessness",
    "symptoms": ["restlessness", "agitation", "anxiety", "insomnia"],
    "description": "Jatamansi (Spikenard) is a potent Ayurvedic herb known for its grounding and calming effects on the nervous system. A warm foot soak is a traditional method to draw down excess energy and pacify an agitated mind.",
    "ingredients": [
      { "name": "Jatamansi Powder or Root", "quantity": "1 tbsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Hot Water", "quantity": "Enough for a basin", "icon": "fas fa-tint" },
      { "name": "Epsom Salt (optional)", "quantity": "1/2 cup", "icon": "fas fa-gem" }
    ],
    "instructions": [
      "Boil the Jatamansi powder/root in 2 cups of water for 10 minutes to make a strong decoction.",
      "Fill a basin with comfortably hot water and add the Epsom salt (if using).",
      "Strain the Jatamansi decoction into the basin and stir.",
      "Soak your feet in the aromatic water for 15-20 minutes before bed.",
      "Pat your feet dry. Do not rinse."
    ],
    "benefits": "Has a powerful grounding effect, calms the mind, relieves mental and physical tension, and prepares the body for deep, restful sleep.",
    "frequency": "Use as needed when feeling particularly restless or before bed."
  },
  {
    "id": "fennel-ginger-tea-pms",
    "name": "Fennel & Ginger Tea for PMS Relief",
    "symptoms": ["pms", "bloating", "mood swings", "premenstrual cramps"],
    "description": "A soothing and aromatic tea that combines the diuretic and phytoestrogenic properties of Fennel (Saunf) with the anti-inflammatory power of Ginger. It helps to reduce bloating, ease cramps, and calm the system before a menstrual cycle begins.",
    "ingredients": [
      { "name": "Fennel Seeds (Saunf)", "quantity": "1 tsp", "icon": "fas fa-seedling" },
      { "name": "Fresh Ginger (Adrak)", "quantity": "1/2-inch, grated", "icon": "fas fa-leaf" },
      { "name": "Water", "quantity": "1.5 cups", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Lightly crush the fennel seeds to release their essential oils.",
      "Add the crushed fennel and grated ginger to water in a saucepan.",
      "Bring to a boil, then reduce heat and simmer for 5-7 minutes.",
      "Strain the tea into a cup and sip it warm."
    ],
    "benefits": "Helps to alleviate water retention and bloating, soothes the digestive system, reduces inflammation causing cramps, and has a calming effect on mood.",
    "frequency": "Drink one cup daily in the week leading up to your period."
  },
  {
    "id": "fenugreek-water-period-pain",
    "name": "Fenugreek Water for Menstrual Cramps",
    "symptoms": ["menstrual cramps", "period pain", "dysmenorrhea"],
    "description": "Fenugreek (Methi) seeds contain compounds like alkaloids that have analgesic (pain-relieving) and anti-inflammatory properties. Soaking the seeds and drinking the water helps to significantly reduce the severity of menstrual cramps.",
    "ingredients": [
      { "name": "Fenugreek (Methi) Seeds", "quantity": "1 tsp", "icon": "fas fa-seedling" },
      { "name": "Water", "quantity": "1 glass (250ml)", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Soak the fenugreek seeds in a glass of water overnight.",
      "In the morning, on an empty stomach, stir the water and drink it.",
      "You can choose to chew the softened seeds or strain them out."
    ],
    "benefits": "Acts as a natural painkiller, reduces uterine contractions and inflammation, and can also help with other symptoms like nausea and fatigue.",
    "frequency": "Start drinking this 2-3 days before your period is due and continue through the first couple of days of your cycle."
  },
  {
    "id": "cinnamon-tea-irregular-periods",
    "name": "Cinnamon Tea for Irregular Periods",
    "symptoms": ["irregular menstruation", "delayed periods", "pcos symptoms"],
    "description": "Cinnamon is a warming spice that is believed to improve blood flow to the uterus and can help regulate menstrual cycles. It may also improve insulin sensitivity, which is a key factor in regular cycles, especially for those with PCOS.",
    "ingredients": [
      { "name": "Cinnamon (Dalchini) Stick", "quantity": "1-inch piece", "icon": "fas fa-pencil-alt" },
      { "name": "Water", "quantity": "1 cup", "icon": "fas fa-tint" },
      { "name": "Honey or Lemon", "quantity": "Optional", "icon": "fas fa-lemon" }
    ],
    "instructions": [
      "Break the cinnamon stick into smaller pieces and add to a cup.",
      "Pour boiling water over the cinnamon.",
      "Cover the cup and let it steep for 10-15 minutes.",
      "Strain the water (or leave the stick in) and add honey or lemon if desired."
    ],
    "benefits": "Provides a warming effect that can help kick-start a delayed period and supports hormonal balance by improving insulin response. Requires consistent use.",
    "frequency": "Drink one cup daily on an empty stomach for several weeks to see results. Discontinue if you suspect pregnancy."
  },
  {
    "id": "coriander-water-hot-flashes",
    "name": "Coriander Water for Hot Flashes",
    "symptoms": ["menopause symptoms", "hot flashes", "night sweats", "burning sensation"],
    "description": "Coriander (Dhania) seeds are known in Ayurveda for their cooling properties. Soaking them in water releases these properties, creating a drink that helps to cool the body from within and reduce the intensity and frequency of menopausal hot flashes.",
    "ingredients": [
      { "name": "Coriander (Dhania) Seeds", "quantity": "1 tbsp", "icon": "fas fa-seedling" },
      { "name": "Water", "quantity": "1 glass (250ml)", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Add the coriander seeds to a glass of water in the evening.",
      "Cover and let them soak overnight.",
      "In the morning, stir well, strain the water, and drink it on an empty stomach."
    ],
    "benefits": "Acts as a natural coolant for the body, helps to balance hormones due to its phytoestrogen content, and reduces excessive sweating.",
    "frequency": "Drink one glass every morning."
  },
  {
    "id": "fennel-tea-lactation",
    "name": "Fennel & Fenugreek Tea for Lactation",
    "symptoms": ["boosting milk supply", "low milk supply", "lactation support"],
    "description": "Both Fennel (Saunf) and Fenugreek (Methi) are well-known galactagogues, which means they are substances that promote lactation in humans. This warm, nourishing tea is a traditional remedy given to new mothers.",
    "ingredients": [
      { "name": "Fennel (Saunf) Seeds", "quantity": "1 tsp", "icon": "fas fa-seedling" },
      { "name": "Fenugreek (Methi) Seeds", "quantity": "1/2 tsp", "icon": "fas fa-seedling" },
      { "name": "Water", "quantity": "2 cups", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Add both fennel and fenugreek seeds to the water in a saucepan.",
      "Bring to a boil, then lower the heat and simmer for about 10 minutes.",
      "The water will turn a light yellow color.",
      "Strain the tea into a mug and drink it warm."
    ],
    "benefits": "Naturally helps to increase breast milk production and can also help soothe the baby's digestion through the mother's milk.",
    "frequency": "Drink 1-2 cups throughout the day. Stay well-hydrated."
  },
  {
    "id": "barley-water-uti-support",
    "name": "Barley Water (Jau ka Pani) for UTI Support",
    "symptoms": ["urinary tract infection", "burning sensation during urination", "frequent urination"],
    "description": "Barley water is a natural diuretic that helps to flush out toxins and bacteria from the urinary tract. It also provides a soothing, cooling effect that can relieve the burning sensation associated with UTIs.",
    "ingredients": [
      { "name": "Pearl Barley (Jau)", "quantity": "1/4 cup", "icon": "fas fa-seedling" },
      { "name": "Water", "quantity": "4-5 cups", "icon": "fas fa-tint" },
      { "name": "Lemon Juice & Salt", "quantity": "To taste", "icon": "fas fa-lemon" }
    ],
    "instructions": [
      "Rinse the barley thoroughly.",
      "Add the rinsed barley to 4-5 cups of water in a pot.",
      "Bring to a boil, then reduce heat and simmer for 25-30 minutes.",
      "Strain the liquid into a jug. The cooked barley can be used in other dishes.",
      "Add a pinch of salt and a squeeze of lemon juice to the barley water for taste."
    ],
    "benefits": "Acts as a gentle diuretic to cleanse the kidneys and bladder, helps to make urine less acidic, and alleviates inflammation in the urinary tract. This is a supportive remedy; see a doctor for infection treatment.",
    "frequency": "Drink 2-3 glasses throughout the day when experiencing symptoms."
  },
  {
    "id": "ashwagandha-laddoo-vitality",
    "name": "Ashwagandha Energy Bites (Laddoo) for Vitality",
    "symptoms": ["fatigue", "low energy", "general weakness", "physical exhaustion"],
    "description": "A nourishing and rejuvenating snack made with Ashwagandha, an adaptogen that builds physical strength and endurance. Combined with dates and nuts, these energy bites combat fatigue and promote lasting vitality.",
    "ingredients": [
      { "name": "Ashwagandha Powder", "quantity": "2 tbsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Seedless Dates (Khajoor)", "quantity": "1 cup", "icon": "fas fa-seedling" },
      { "name": "Almonds & Walnuts", "quantity": "1/2 cup, crushed", "icon": "fas fa-seedling" },
      { "name": "Ghee (Clarified Butter)", "quantity": "1 tbsp", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Soak the dates in warm water for 20 minutes to soften them, then blend into a coarse paste.",
      "In a pan, lightly roast the crushed nuts in ghee until aromatic.",
      "Add the date paste and Ashwagandha powder to the pan.",
      "Mix everything well on low heat for 2-3 minutes until it forms a thick mass.",
      "Let the mixture cool slightly, then roll it into small, bite-sized balls (laddoos)."
    ],
    "benefits": "Builds 'Ojas' (vital essence), enhances physical stamina, helps the body recover from stress and exertion, and provides sustained energy without a crash.",
    "frequency": "Eat 1-2 energy bites daily, either in the morning or as a mid-day snack."
  },
  {
    "id": "ccf-tea-detoxification",
    "name": "CCF (Cumin-Coriander-Fennel) Tea for Detox",
    "symptoms": ["bodily detoxification", "sluggish digestion", "bloating", "feeling heavy"],
    "description": "A classic Ayurvedic tea that is gentle yet effective for daily detoxification. This tridoshic blend kindles the digestive fire (Agni), helping the body to process and eliminate toxins (Ama) more efficiently.",
    "ingredients": [
      { "name": "Cumin (Jeera) Seeds", "quantity": "1/2 tsp", "icon": "fas fa-seedling" },
      { "name": "Coriander (Dhania) Seeds", "quantity": "1/2 tsp", "icon": "fas fa-seedling" },
      { "name": "Fennel (Saunf) Seeds", "quantity": "1/2 tsp", "icon": "fas fa-seedling" },
      { "name": "Water", "quantity": "3 cups", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Add all three types of seeds to the water in a saucepan.",
      "Bring to a boil, then reduce the heat and let it simmer for 10-15 minutes.",
      "The tea is ready when it has a light brownish-yellow color and is aromatic.",
      "Strain the tea into a flask or cup."
    ],
    "benefits": "Improves digestion, flushes out toxins, reduces gas and bloating, and supports kidney and urinary tract health.",
    "frequency": "Sip the warm tea throughout the day for a gentle cleanse."
  },
  {
    "id": "garlic-water-blood-pressure",
    "name": "Raw Garlic for Blood Pressure Support",
    "symptoms": ["high blood pressure support", "hypertension management"],
    "description": "Garlic (Lehsun) is a well-researched natural remedy for supporting cardiovascular health. Its sulfur compounds, particularly allicin, are believed to help relax blood vessels, leading to a modest reduction in blood pressure.",
    "ingredients": [
      { "name": "Raw Garlic (Lehsun) Clove", "quantity": "1-2 small cloves", "icon": "fas fa-seedling" },
      { "name": "Water", "quantity": "1 glass", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "In the morning, before breakfast, peel 1-2 small cloves of garlic.",
      "Lightly crush the cloves to activate the allicin compound and let them sit for a minute.",
      "Swallow the crushed cloves with a full glass of water. Do not chew to avoid a strong aftertaste."
    ],
    "benefits": "May help in managing high blood pressure, improves blood circulation, and also supports healthy cholesterol levels. This must be used alongside prescribed medication and a doctor's advice.",
    "frequency": "Take once every morning consistently."
  },
  {
    "id": "arjuna-decoction-cholesterol",
    "name": "Arjuna Bark Decoction for Heart Health",
    "symptoms": ["high cholesterol support", "cardiovascular wellness"],
    "description": "The bark of the Arjuna tree is the most revered cardiotonic in Ayurveda. It is traditionally used to strengthen the heart muscle, support healthy cholesterol levels, and maintain clear arteries.",
    "ingredients": [
      { "name": "Arjuna Bark Powder", "quantity": "1 tsp", "icon": "fas fa-tree" },
      { "name": "Water", "quantity": "2 cups", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Add the Arjuna bark powder to 2 cups of water in a saucepan.",
      "Bring the mixture to a boil.",
      "Reduce the heat and let it simmer until the water is reduced to half (1 cup).",
      "Strain the decoction into a cup.",
      "Drink it while it is warm."
    ],
    "benefits": "Strengthens and tones the heart muscle, helps maintain healthy lipid levels, and supports overall cardiovascular function. Consult an Ayurvedic practitioner or doctor before use.",
    "frequency": "Drink once daily, typically in the morning."
  },
  {
    "id": "fenugreek-water-blood-sugar",
    "name": "Fenugreek Water for Blood Sugar Regulation",
    "symptoms": ["blood sugar regulation support", "prediabetes management"],
    "description": "Fenugreek (Methi) seeds are high in soluble fibre, which helps slow down the absorption of sugar in the stomach. They also appear to improve how the body uses sugar, thus supporting healthier blood glucose levels.",
    "ingredients": [
      { "name": "Fenugreek (Methi) Seeds", "quantity": "1-2 tsp", "icon": "fas fa-seedling" },
      { "name": "Water", "quantity": "1 glass (250ml)", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Soak the fenugreek seeds in a glass of water overnight.",
      "In the morning, on an empty stomach, drink the water.",
      "It is also beneficial to chew and eat the softened seeds."
    ],
    "benefits": "Helps in slowing sugar absorption, improves insulin sensitivity, and is a simple addition to a diabetes-friendly lifestyle. This is a supportive measure, not a replacement for medication.",
    "frequency": "Take once every morning."
  },
  {
    "id": "triphala-eyewash-eye-strain",
    "name": "Triphala Eyewash for Eye Strain",
    "symptoms": ["eye strain", "tired eyes", "dry eyes", "computer vision syndrome"],
    "description": "A traditional Ayurvedic practice (Kriya) to relieve eye strain and improve eye health. Triphala is a combination of three fruits and is rich in antioxidants that help soothe and rejuvenate tired eyes.",
    "ingredients": [
      { "name": "Triphala Powder", "quantity": "1/2 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Boiled and Cooled Water", "quantity": "1 cup", "icon": "fas fa-tint" },
      { "name": "Eyewash Cup", "quantity": "1", "icon": "fas fa-eye" }
    ],
    "instructions": [
      "SAFETY FIRST: Use high-quality, organic Triphala powder.",
      "Soak the Triphala powder in 1 cup of boiled water overnight in a clean glass or clay vessel.",
      "In the morning, strain the water very carefully through a fine, clean muslin cloth (at least 2-3 times) to ensure no particles remain.",
      "Fill a sterile eyewash cup with the strained liquid.",
      "Lean forward, press the cup to your eye, tilt your head back, and blink a few times. Hold for 30 seconds. Repeat for the other eye with fresh liquid."
    ],
    "benefits": "Soothes strained eye muscles, reduces redness and dryness, and provides a refreshing and clarifying sensation.",
    "frequency": "Use 2-3 times a week in the morning. Discontinue if any irritation occurs."
  },
  {
    "id": "beetroot-amla-juice-anemia",
    "name": "Beetroot-Amla Juice for Anemia Support",
    "symptoms": ["anemia support", "iron deficiency", "pale skin", "low energy"],
    "description": "A potent natural juice to help combat iron deficiency. Beetroot (Chukandar) is rich in iron, while Amla (Indian Gooseberry) is one of the richest sources of Vitamin C, which is essential for the body to absorb iron effectively.",
    "ingredients": [
      { "name": "Beetroot (Chukandar)", "quantity": "1 small, peeled", "icon": "fas fa-seedling" },
      { "name": "Amla (Indian Gooseberry)", "quantity": "1-2, deseeded", "icon": "fas fa-circle" },
      { "name": "Carrot (Gajar)", "quantity": "1 medium (optional)", "icon": "fas fa-carrot" },
      { "name": "Water", "quantity": "1/2 cup", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Chop the beetroot, amla, and optional carrot into small pieces.",
      "Add the pieces to a blender with half a cup of water.",
      "Blend until smooth.",
      "Strain the juice through a fine-mesh sieve or cheesecloth, pressing the pulp to extract all the liquid.",
      "Drink the fresh juice immediately."
    ],
    "benefits": "Helps to improve hemoglobin levels, purifies the blood, and boosts overall energy and vitality.",
    "frequency": "Drink one small glass 3-4 times a week in the morning."
  },
  {
    "id": "gokshura-decoction-kidney-stones",
    "name": "Gokshura Decoction for Kidney Stone Prevention",
    "symptoms": ["kidney stone prevention", "urinary tract health", "painful urination"],
    "description": "Gokshura (Tribulus terrestris) is a premier Ayurvedic herb for urinary and kidney health. It has diuretic properties and is believed to help break down small stones (lithotriptic) and prevent their formation by flushing the urinary tract.",
    "ingredients": [
      { "name": "Gokshura (Gokhru) Powder", "quantity": "1 tsp", "icon": "fas fa-seedling" },
      { "name": "Water", "quantity": "2 cups", "icon": "fas fa-tint" },
      { "name": "Honey (Shahad)", "quantity": "Optional", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Add the Gokshura powder to 2 cups of water in a saucepan.",
      "Bring the mixture to a boil and let it simmer on low heat.",
      "Continue simmering until the water is reduced to half (approximately 1 cup).",
      "Strain the decoction into a cup, add honey if desired, and drink it while warm."
    ],
    "benefits": "Supports kidney function, acts as a natural diuretic to cleanse the urinary system, and may help in preventing the formation of certain types of kidney stones.",
    "frequency": "Drink once daily in the morning on an empty stomach. Ensure you drink plenty of water throughout the day."
  },
  {
    "id": "pumpkin-seeds-prostate-health",
    "name": "Roasted Pumpkin Seeds for Prostate Health",
    "symptoms": ["bph symptoms", "prostate health", "frequent urination", "weak urine stream"],
    "description": "Pumpkin seeds (Kaddu ke Beej) are a rich natural source of zinc, which is crucial for maintaining a healthy prostate. They also contain phytosterols that can help reduce the symptoms of an enlarged prostate (BPH).",
    "ingredients": [
      { "name": "Raw Pumpkin Seeds", "quantity": "A handful (1/4 cup)", "icon": "fas fa-seedling" }
    ],
    "instructions": [
      "Lightly roast the raw pumpkin seeds on a dry pan over low heat until they are slightly crisp. Do not add salt.",
      "Let them cool down completely.",
      "Eat this handful of seeds as a daily snack.",
      "Alternatively, you can grind them and sprinkle them over salads or yogurt."
    ],
    "benefits": "Supports normal prostate function and size, may help alleviate urinary difficulties associated with BPH, and provides essential fatty acids.",
    "frequency": "Consume one handful daily as part of your regular diet."
  },
  {
    "id": "ashwagandha-milk-low-libido",
    "name": "Ashwagandha Milk for Low Libido & Vitality",
    "symptoms": ["low libido", "stress-induced erectile dysfunction", "low stamina"],
    "description": "Ashwagandha is a powerful adaptogen and 'Vajikarana' (aphrodisiac) herb in Ayurveda. It helps combat stress and anxiety—major culprits behind low libido—while also supporting healthy testosterone levels and improving stamina.",
    "ingredients": [
      { "name": "Ashwagandha Powder", "quantity": "1 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Warm Milk", "quantity": "1 cup", "icon": "fas fa-glass-whiskey" },
      { "name": "Honey or Jaggery", "quantity": "To taste", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "Add the Ashwagandha powder to a cup of warm (not boiling) milk.",
      "Whisk thoroughly to ensure there are no lumps.",
      "Stir in honey or jaggery to sweeten.",
      "Drink this mixture an hour before bedtime."
    ],
    "benefits": "Reduces stress and anxiety, naturally supports testosterone production, enhances vigor and vitality, and improves overall reproductive health.",
    "frequency": "Drink one cup daily for at least a month to notice benefits."
  },
  {
    "id": "shilajit-milk-ed-support",
    "name": "Shilajit with Milk for ED Support",
    "symptoms": ["erectile dysfunction support", "performance anxiety", "low energy"],
    "description": "Shilajit is a potent mineral-rich substance revered in Ayurveda as a 'Rasayana' (rejuvenator). It is known to boost energy levels, improve blood circulation, and enhance stamina, thereby supporting healthy erectile function.",
    "ingredients": [
      { "name": "Purified Shilajit Resin", "quantity": "A pea-sized amount", "icon": "fas fa-gem" },
      { "name": "Warm Milk", "quantity": "1 cup", "icon": "fas fa-glass-whiskey" }
    ],
    "instructions": [
      "Take a pea-sized amount of pure Shilajit resin.",
      "Dissolve it completely in a cup of warm milk. It will turn the milk a light brown color.",
      "Stir well and drink.",
      "Ensure you are using a high-quality, purified source of Shilajit."
    ],
    "benefits": "Acts as a powerful energy booster, improves circulation to all parts of the body, reduces performance anxiety, and supports overall sexual health and function. Consult a doctor before use.",
    "frequency": "Take once daily, either in the morning or at night."
  },
  {
    "id": "safed-musli-fertility-support",
    "name": "Safed Musli for Male Fertility Support",
    "symptoms": ["male fertility support", "sperm health", "low sperm count", "low motility"],
    "description": "Safed Musli (Chlorophytum borivilianum) is another prized 'Vajikarana' herb, often called 'White Gold'. It is traditionally used to improve sperm quality, quantity, and motility, thus supporting male fertility.",
    "ingredients": [
      { "name": "Safed Musli Powder", "quantity": "1 tsp", "icon": "fas fa-mortar-pestle" },
      { "name": "Warm Milk", "quantity": "1 cup", "icon": "fas fa-glass-whiskey" },
      { "name": "Mishri (Rock Sugar)", "quantity": "Optional, to taste", "icon": "fas fa-cube" }
    ],
    "instructions": [
      "Mix the Safed Musli powder into a cup of warm milk.",
      "Add powdered Mishri for taste if desired and stir well.",
      "Drink this mixture twice a day, once in the morning and once in the evening."
    ],
    "benefits": "Known to improve spermatogenesis (the process of sperm production), enhance libido, and act as a general health tonic. Medical consultation for fertility issues is essential.",
    "frequency": "Take twice daily for a course of 2-3 months as advised by an Ayurvedic practitioner."
  },
  {
    "id": "coriander-buttermilk-bladder-irritation",
    "name": "Buttermilk with Coriander for Bladder Irritation",
    "symptoms": ["bladder irritation", "painful urination", "burning sensation", "uti support"],
    "description": "A simple, cooling remedy perfect for the Rajasthani climate. Buttermilk (Chaas) is hydrating and probiotic, while coriander (Dhania) is a natural diuretic with cooling properties. This combination soothes the urinary tract and helps flush out irritants.",
    "ingredients": [
      { "name": "Buttermilk (Chaas)", "quantity": "1 large glass", "icon": "fas fa-glass-whiskey" },
      { "name": "Fresh Coriander Leaves", "quantity": "1 tbsp, finely chopped", "icon": "fas fa-leaf" },
      { "name": "Roasted Cumin Powder", "quantity": "A pinch", "icon": "fas fa-mortar-pestle" }
    ],
    "instructions": [
      "Pour a glass of fresh, cool buttermilk.",
      "Stir in the finely chopped coriander leaves and a pinch of roasted cumin powder.",
      "Drink it with your mid-day meal or as a refreshing afternoon beverage."
    ],
    "benefits": "Hydrates the body, cools the urinary system to reduce burning, and helps maintain a healthy pH balance in the bladder.",
    "frequency": "Drink 1-2 glasses daily, especially when experiencing irritation."
  },
  {
    "id": "fennel-cardamom-bad-breath",
    "name": "Fennel & Cardamom Mouth Freshener",
    "symptoms": ["bad breath", "halitosis", "post-meal mouth odor"],
    "description": "A simple and natural mouth freshener commonly used in India. Fennel (Saunf) has aromatic oils that combat bad odor, while Cardamom (Elaichi) has potent antiseptic properties that kill odor-causing bacteria.",
    "ingredients": [
      { "name": "Fennel Seeds (Saunf)", "quantity": "1 tsp", "icon": "fas fa-seedling" },
      { "name": "Green Cardamom Pods (Elaichi)", "quantity": "1-2 pods", "icon": "fas fa-seedling" }
    ],
    "instructions": [
      "After your meal, take the fennel seeds and cardamom pods in your mouth.",
      "Chew them slowly for a few minutes, allowing their juices and aroma to spread.",
      "You can swallow them after chewing as they also aid in digestion."
    ],
    "benefits": "Provides instant relief from bad breath, cleanses the palate, and stimulates the flow of saliva, which is the mouth's natural defense against germs.",
    "frequency": "Use as needed, especially after meals."
  },
  {
    "id": "honey-turmeric-mouth-ulcers",
    "name": "Honey & Turmeric Paste for Mouth Ulcers",
    "symptoms": ["mouth ulcers", "canker sores", "painful sores in mouth"],
    "description": "A soothing and healing paste for painful mouth sores. Honey is a natural humectant and has antimicrobial properties, while Turmeric (Haldi) is a powerful anti-inflammatory and antiseptic agent that promotes faster healing.",
    "ingredients": [
      { "name": "Honey (Shahad)", "quantity": "1 tsp", "icon": "fas fa-burn" },
      { "name": "Turmeric (Haldi) Powder", "quantity": "A thick pinch", "icon": "fas fa-mortar-pestle" }
    ],
    "instructions": [
      "Mix the turmeric powder into the honey to form a thick, smooth paste.",
      "Using a clean fingertip or a cotton swab, apply a small amount of the paste directly onto the mouth ulcer.",
      "Try to hold it in place for a few minutes before saliva washes it away. Reapply as needed."
    ],
    "benefits": "Soothes the burning sensation, reduces inflammation, protects the sore from further irritation, and accelerates the healing process.",
    "frequency": "Apply 3-4 times a day, especially after eating."
  },
  {
    "id": "guava-leaf-chew-gums",
    "name": "Guava Leaf Chew for Healthy Gums",
    "symptoms": ["gum inflammation", "gingivitis", "swollen gums", "bleeding gums"],
    "description": "A traditional remedy for strengthening gums. Fresh guava (Amrood) leaves are rich in flavonoids and have powerful anti-inflammatory, antimicrobial, and analgesic properties that help combat gum disease.",
    "ingredients": [
      { "name": "Tender Guava Leaves", "quantity": "2-3 fresh leaves", "icon": "fas fa-leaf" }
    ],
    "instructions": [
      "Wash the fresh, tender guava leaves thoroughly with clean water.",
      "Simply chew on the leaves slowly for a few minutes, allowing the juice to spread over your gums and teeth.",
      "Spit out the leaves after chewing. Do not swallow.",
      "Rinse your mouth with water afterwards."
    ],
    "benefits": "Reduces gum swelling and pain, helps to stop gum bleeding, and tightens loose gums over time.",
    "frequency": "Chew once daily in the morning after brushing."
  },
  {
    "id": "oil-pulling-oral-hygiene",
    "name": "Oil Pulling for Overall Oral Hygiene",
    "symptoms": ["plaque buildup support", "general oral hygiene", "bad breath", "dry mouth"],
    "description": "An ancient Ayurvedic practice ('Gandusha') of swishing oil in the mouth to draw out toxins, bacteria, and plaque. It helps to improve overall oral health and hygiene.",
    "ingredients": [
      { "name": "Sesame (Til) or Coconut Oil", "quantity": "1 tbsp", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "First thing in the morning, on an empty stomach, take one tablespoon of oil in your mouth.",
      "Gently swish the oil around your mouth, 'pulling' it through your teeth for 10-15 minutes. Do not gargle or swallow.",
      "The oil will become thin and milky white.",
      "Spit the oil out into a trash can (not the sink, as it can clog pipes).",
      "Rinse your mouth thoroughly with warm water, and then brush your teeth as usual."
    ],
    "benefits": "May help reduce plaque and tartar, whitens teeth naturally, moisturizes gums and lips, and kills harmful bacteria responsible for bad breath and gingivitis.",
    "frequency": "Practice daily in the morning for best results."
  },
  {
    "id": "ajwain-potli-child-cold",
    "name": "Ajwain Potli (Pouch) for a Child's Cold",
    "symptoms": ["common cold in children", "nasal congestion", "blocked nose"],
    "description": "A completely safe, external inhalation remedy for infants and young children with a cold. The aromatic fumes from roasted Ajwain (Carom seeds) and Garlic help to open up blocked nasal passages, making it easier for the child to breathe.",
    "ingredients": [
      { "name": "Ajwain (Carom Seeds)", "quantity": "2 tbsp", "icon": "fas fa-seedling" },
      { "name": "Garlic (Lehsun) Cloves", "quantity": "3-4 cloves, large", "icon": "fas fa-seedling" },
      { "name": "A small piece of clean cotton cloth", "quantity": "1", "icon": "fas fa-square" }
    ],
    "instructions": [
      "On a dry pan (tava), lightly roast the ajwain seeds and garlic cloves until they release a strong aroma. Do not burn them.",
      "Place the warm (not hot) roasted ingredients in the center of the cotton cloth.",
      "Tie the cloth up tightly with a knot to make a small pouch or 'potli'.",
      "Place this potli near the child's cot or pillow while they sleep, but safely out of their reach.",
      "The child will inhale the aromatic fumes, which helps clear congestion."
    ],
    "benefits": "Provides gentle and effective relief from nasal congestion without any ingested medicine, making it extremely safe for even the youngest infants.",
    "frequency": "Use at night or during nap times when the child has a cold."
  },
  {
    "id": "tulsi-honey-cough-syrup-kids",
    "name": "Tulsi & Honey Syrup for Child's Cough",
    "symptoms": ["cough in children", "sore throat", "chest congestion"],
    "description": "A gentle and natural cough syrup for children over one year of age. Tulsi is an excellent expectorant that helps loosen mucus, while honey soothes the irritated throat and has antibacterial properties.",
    "ingredients": [
      { "name": "Fresh Tulsi Leaves", "quantity": "10-12 leaves", "icon": "fas fa-leaf" },
      { "name": "Honey (Shahad)", "quantity": "2 tsp", "icon": "fas fa-burn" }
    ],
    "instructions": [
      "WARNING: DO NOT give honey to children under 1 year of age due to the risk of infant botulism.",
      "Wash the Tulsi leaves and crush them to extract their juice (you can use a mortar and pestle or grind them).",
      "Mix about 1 teaspoon of the fresh Tulsi juice with 2 teaspoons of honey.",
      "Give a small spoonful of this mixture to the child."
    ],
    "benefits": "Helps to relieve coughing fits, soothes a raw and itchy throat, and aids in expelling phlegm from the chest.",
    "frequency": "Give a small spoon 2-3 times a day for children older than one year."
  },
  {
    "id": "chilled-carrot-teething",
    "name": "Chilled Carrot for Teething Pain",
    "symptoms": ["teething pain", "sore gums", "irritability in infants"],
    "description": "A safe and natural teething toy that soothes a baby's sore gums. The cold temperature provides a numbing effect, and the firm texture gives satisfying counter-pressure for the baby to chew on.",
    "ingredients": [
      { "name": "A large, thick carrot", "quantity": "1", "icon": "fas fa-carrot" }
    ],
    "instructions": [
      "Wash and peel a large, thick carrot. Ensure it is too large for the baby to swallow or fit entirely in their mouth.",
      "Place the carrot in the refrigerator for at least an hour until it is chilled and firm.",
      "Give the chilled carrot to the baby to gnaw on under direct and constant adult supervision.",
      "Discard the carrot once it becomes small or soft."
    ],
    "benefits": "Provides safe, drug-free relief from the pain and discomfort of teething, while also being nutritious.",
    "frequency": "Offer to the baby as needed when they are fussy from teething. ALWAYS supervise closely."
  },
  {
    "id": "mustard-oil-massage-growing-pains",
    "name": "Warm Mustard Oil Massage for Growing Pains",
    "symptoms": ["growing pains", "leg pain in children", "muscle aches"],
    "description": "Growing pains are common aches in the legs of children, often occurring at night. A warm massage with mustard oil helps to improve blood circulation and provides a comforting, warming effect that soothes the aching muscles.",
    "ingredients": [
      { "name": "Mustard Oil (Sarson ka Tel)", "quantity": "1/4 cup", "icon": "fas fa-tint" }
    ],
    "instructions": [
      "Gently warm the mustard oil in a small bowl until it is comfortably warm to the touch.",
      "Have the child lie down comfortably.",
      "Gently but firmly massage the warm oil onto the child's legs, especially the shins, calves, and behind the knees.",
      "Use long, soothing strokes for 5-10 minutes.",
      "Wipe off any excess oil with a towel."
    ],
    "benefits": "Relaxes tense muscles, improves blood flow to the area, and provides immediate comfort and relief from pain.",
    "frequency": "Perform the massage at bedtime when the child complains of leg pain."
  }
    // Note: In a complete implementation, there would be 30 remedies total
];