// Herb Data - 30 herbs with detailed information
const herbData = [
    {
        id: "tulsi",
        name: "Tulsi (Holy Basil)",
        botanicalName: "Ocimum tenuiflorum",
        image: "fas fa-leaf",
        description: "A sacred plant in India, known for its remarkable healing properties and spiritual significance. Tulsi has been used for thousands of years in Ayurvedic medicine for its diverse therapeutic benefits.",
        habitat: "Native to the Indian subcontinent, Tulsi thrives in warm, tropical climates. It grows well in well-drained soil with plenty of sunlight.",
        ecological: "Tulsi plants help purify the air and are known to repel insects. They play an important role in traditional home gardens across India.",
        cultural: "Considered sacred in Hinduism, Tulsi is often grown in courtyards and worshipped daily. It's believed to bring purity, health, and spiritual enlightenment.",
        medicinalUses: [
            { icon: "fas fa-lungs", title: "Respiratory Health", description: "Helps clear congestion, effective against coughs and colds" },
            { icon: "fas fa-brain", title: "Stress & Anxiety", description: "Acts as an adaptogen, helping the body adapt to stress" },
            { icon: "fas fa-shield-alt", title: "Immune Support", description: "Rich in antioxidants and boosts the body's natural defenses" },
            { icon: "fas fa-fire", title: "Fever Reduction", description: "Helps reduce fever and has antimicrobial properties" }
        ],
        howToUse: "Tulsi leaves can be used fresh or dried. For tea, steep 8-10 fresh leaves in hot water for 5-10 minutes. Can also be used in cooking or as a fresh juice.",
        precautions: "Generally safe for most people. In rare cases, may cause blood thinning. Consult doctor if pregnant, breastfeeding, or taking blood-thinning medications."
    },
    {
        id: "turmeric",
        name: "Turmeric",
        botanicalName: "Curcuma longa",
        image: "fas fa-root-alt",
        description: "A golden-colored spice with powerful anti-inflammatory and antioxidant properties. Turmeric has been a cornerstone of Ayurvedic and traditional Chinese medicine for centuries.",
        habitat: "Native to Southeast Asia, turmeric requires warm temperatures and considerable rainfall to thrive. It grows from rhizomes planted in well-drained soil.",
        ecological: "Turmeric plants contribute to soil health and are part of sustainable agricultural rotations in many tropical regions.",
        cultural: "In Indian culture, turmeric is used in religious ceremonies, weddings, and as a natural dye. It symbolizes purity, fertility, and prosperity.",
        medicinalUses: [
            { icon: "fas fa-joint", title: "Anti-inflammatory", description: "Reduces inflammation throughout the body, beneficial for arthritis" },
            { icon: "fas fa-brain", title: "Brain Health", description: "May help improve memory and reduce risk of neurodegenerative diseases" },
            { icon: "fas fa-heart", title: "Heart Health", description: "Improves endothelial function and reduces risk of heart disease" },
            { icon: "fas fa-shield-virus", title: "Antioxidant", description: "Neutralizes free radicals and boosts the body's own antioxidant enzymes" }
        ],
        howToUse: "Use fresh or powdered turmeric in cooking. For medicinal use, mix 1 teaspoon turmeric powder with black pepper in warm milk or water.",
        precautions: "High doses may cause stomach upset. Those with gallbladder issues should use with caution. May interact with blood thinners."
    },
    {
        id: "ginger",
        name: "Ginger",
        botanicalName: "Zingiber officinale",
        image: "fas fa-root-alt",
        description: "A flowering plant whose rhizome is widely used as a spice and medicine. Ginger has a long history of use for relieving digestive problems.",
        habitat: "Ginger originated in Southeast Asia and is now cultivated throughout the tropics. It prefers partial shade and rich, moist soil.",
        ecological: "Ginger plants help prevent soil erosion and are often grown as part of mixed cropping systems in tropical agriculture.",
        cultural: "Used in Asian cuisine for thousands of years, ginger is also important in traditional medicine systems worldwide.",
        medicinalUses: [
            { icon: "fas fa-stomach", title: "Digestive Aid", description: "Relieves nausea, morning sickness, and digestive discomfort" },
            { icon: "fas fa-temperature-high", title: "Anti-inflammatory", description: "Reduces muscle pain and soreness" },
            { icon: "fas fa-heartbeat", title: "Circulation", description: "Improves blood circulation and may lower cholesterol" },
            { icon: "fas fa-head-side-virus", title: "Cold & Flu", description: "Helps relieve symptoms of common cold and respiratory infections" }
        ],
        howToUse: "Use fresh ginger in cooking, as tea, or in juices. For nausea, chew a small piece of fresh ginger or drink ginger tea.",
        precautions: "Generally safe. High doses may cause heartburn or mouth irritation. Consult doctor if taking blood thinners."
    },
    {
        id: "ashwagandha",
        name: "Ashwagandha",
        botanicalName: "Withania somnifera",
        image: "fas fa-seedling",
        description: "An ancient medicinal herb classified as an adaptogen, meaning it can help your body manage stress. Also known as Indian ginseng.",
        habitat: "Native to dry regions of India, Middle East, and parts of Africa. Grows well in sandy, dry soil with full sunlight.",
        ecological: "Ashwagandha is drought-resistant and plays a role in traditional agroforestry systems in arid regions.",
        cultural: "Used in Ayurveda for over 3,000 years as a rasayana (rejuvenator). Its name means 'smell of horse', referring to its unique odor and strength-giving properties.",
        medicinalUses: [
            { icon: "fas fa-brain", title: "Stress Reduction", description: "Lowers cortisol levels and reduces stress and anxiety" },
            { icon: "fas fa-bed", title: "Sleep Aid", description: "Improves sleep quality and helps with insomnia" },
            { icon: "fas fa-dumbbell", title: "Strength & Stamina", description: "Increases muscle strength and exercise performance" },
            { icon: "fas fa-venus-mars", title: "Hormone Balance", description: "Helps balance hormones and may improve fertility" }
        ],
        howToUse: "Typically taken as powder (1/2 to 1 teaspoon) mixed with warm milk or water. Also available in capsule form.",
        precautions: "Avoid during pregnancy. May interact with thyroid, blood sugar, and blood pressure medications."
    },
    {
        id: "neem",
        name: "Neem",
        botanicalName: "Azadirachta indica",
        image: "fas fa-tree",
        description: "Known as 'the village pharmacy' in India, neem has been used for centuries in traditional medicine for its wide-ranging therapeutic properties.",
        habitat: "Native to the Indian subcontinent, neem thrives in tropical and semi-tropical regions. It's drought-resistant and can grow in poor soils.",
        ecological: "Neem trees improve soil fertility, provide shade, and their leaves act as natural pesticides. They're important in agroforestry systems.",
        cultural: "Considered sacred in many Indian communities, neem is associated with healing and protection. Its branches are used in religious ceremonies.",
        medicinalUses: [
            { icon: "fas fa-bug", title: "Antimicrobial", description: "Effective against bacteria, viruses, and fungi" },
            { icon: "fas fa-teeth", title: "Oral Health", description: "Used in toothpaste and mouthwash for healthy gums and teeth" },
            { icon: "fas fa-allergies", title: "Skin Conditions", description: "Helps with acne, eczema, psoriasis, and other skin issues" },
            { icon: "fas fa-syringe", title: "Blood Purifier", description: "Traditionally used to purify blood and support liver function" }
        ],
        howToUse: "Leaves can be crushed and applied to skin, boiled for tea, or used in baths. Neem oil is used for skin and hair care.",
        precautions: "Not for internal use during pregnancy. May cause allergic reactions in sensitive individuals. Large internal doses can be toxic."
    },
    {
        id: "aloe-vera",
        name: "Aloe Vera",
        botanicalName: "Aloe barbadensis miller",
        image: "fas fa-leaf",
        description: "A succulent plant species with thick, fleshy leaves that contain a gel rich in vitamins, minerals, and antioxidants.",
        habitat: "Native to the Arabian Peninsula, aloe vera grows in arid climates and is cultivated worldwide. It thrives in well-drained sandy soil.",
        ecological: "Aloe vera plants are drought-resistant and help prevent soil erosion in dry regions. They're often grown as ornamental plants.",
        cultural: "Known as the 'plant of immortality' in ancient Egypt, aloe vera has been used for medicinal purposes for over 6,000 years.",
        medicinalUses: [
            { icon: "fas fa-burn", title: "Skin Healing", description: "Soothes burns, wounds, and skin irritations" },
            { icon: "fas fa-tooth", title: "Oral Health", description: "Reduces plaque and helps with gum inflammation" },
            { icon: "fas fa-poo", title: "Constipation Relief", description: "The latex has laxative properties" },
            { icon: "fas fa-heart", title: "Antioxidant", description: "Rich in antioxidants that fight free radical damage" }
        ],
        howToUse: "Apply fresh gel directly to skin for burns and irritations. For internal use, consume pure aloe vera juice (not the latex).",
        precautions: "Topical use is generally safe. Internal use of latex can cause cramping and diarrhea. Avoid during pregnancy."
    },
    // Additional herbs would continue here...
    {
        id: "brahmi",
        name: "Brahmi",
        botanicalName: "Bacopa monnieri",
        image: "fas fa-leaf",
        description: "A staple herb in Ayurvedic medicine, renowned for its cognitive-enhancing properties and ability to support brain function.",
        habitat: "Grows in wet, damp areas like marshes and edges of ponds throughout India, Nepal, Sri Lanka, China, and Vietnam.",
        ecological: "Brahmi plays a role in wetland ecosystems and helps maintain water quality in its natural habitat.",
        cultural: "In Ayurveda, Brahmi is considered a 'medhya rasayana' - a rejuvenator that enhances intellect and memory.",
        medicinalUses: [
            { icon: "fas fa-brain", title: "Memory Enhancement", description: "Improves memory, learning, and cognitive function" },
            { icon: "fas fa-head-side-virus", title: "Anxiety Relief", description: "Reduces anxiety and promotes calmness" },
            { icon: "fas fa-comment-medical", title: "Epilepsy Support", description: "Traditional use in managing epilepsy symptoms" },
            { icon: "fas fa-heart", title: "Antioxidant", description: "Protects cells from oxidative stress" }
        ],
        howToUse: "Typically taken as powder mixed with ghee or honey, or as tea. Also available in capsule form.",
        precautions: "May cause digestive upset in some people. Consult doctor if taking thyroid medications."
    },
    {
        id: "mint",
        name: "Mint",
        botanicalName: "Mentha spp.",
        image: "fas fa-leaf",
        description: "Aromatic perennial herbs known for their refreshing flavor and medicinal properties, particularly for digestive issues.",
        habitat: "Native to Europe and Asia, mint now grows worldwide in temperate climates. Prefers moist, shaded locations.",
        ecological: "Mint plants spread rapidly and can become invasive. They attract pollinators like bees and butterflies to gardens.",
        cultural: "Used since ancient times in culinary and medicinal applications across many cultures, from Europe to Asia.",
        medicinalUses: [
            { icon: "fas fa-stomach", title: "Digestive Aid", description: "Relieves indigestion, bloating, and irritable bowel syndrome" },
            { icon: "fas fa-head-side-cough", title: "Respiratory Relief", description: "Clears nasal congestion and soothes sore throat" },
            { icon: "fas fa-tooth", title: "Oral Health", description: "Freshens breath and has antimicrobial properties" },
            { icon: "fas fa-brain", title: "Mental Clarity", description: "The aroma can improve alertness and cognitive function" }
        ],
        howToUse: "Use fresh or dried leaves for tea. Add to foods or apply essential oil diluted with carrier oil for topical use.",
        precautions: "Generally safe. Peppermint oil should be diluted and not applied to faces of infants or young children."
    },
    {
        id: "cinnamon",
        name: "Cinnamon",
        botanicalName: "Cinnamomum verum",
        image: "fas fa-tree",
        description: "A spice obtained from the inner bark of several tree species, valued for its distinctive flavor and medicinal properties.",
        habitat: "Native to Sri Lanka and Southern India, cinnamon trees grow in tropical forests with high humidity and rainfall.",
        ecological: "Cinnamon cultivation supports biodiversity in tropical agroforestry systems and provides habitat for various species.",
        cultural: "Highly prized in ancient times, cinnamon was considered a gift fit for monarchs. It has been used for thousands of years in both culinary and medicinal applications.",
        medicinalUses: [
            { icon: "fas fa-syringe", title: "Blood Sugar Control", description: "Lowers blood sugar levels and improves insulin sensitivity" },
            { icon: "fas fa-heart", title: "Heart Health", description: "Lowers bad cholesterol and triglycerides" },
            { icon: "fas fa-shield-virus", title: "Antimicrobial", description: "Fights bacterial and fungal infections" },
            { icon: "fas fa-brain", title: "Brain Function", description: "May help protect against neurological disorders" }
        ],
        howToUse: "Add to foods, teas, or take as supplement. Ceylon cinnamon is preferred over cassia for regular consumption.",
        precautions: "High doses of cassia cinnamon may be toxic due to coumarin content. Use Ceylon cinnamon for regular medicinal use."
    },
    {
  "id": "astragalus",
  "name": "Astragalus",
  "botanicalName": "Astragalus propinquus (syn. Astragalus membranaceus)",
  "image": "fas fa-leaf",
  "description": "Astragalus is a perennial plant, about 16 to 36 inches tall, that is native to the northern and eastern parts of China, as well as Mongolia and Korea. Its root is a foundational herb in Traditional Chinese Medicine (TCM), valued for its powerful adaptogenic and immune-enhancing properties.",
  "habitat": "It thrives in grassy regions, on mountainsides, and along the edges of forests, preferring sandy, well-drained soils and plenty of sunlight.",
  "ecological": "As a member of the legume family, Astragalus plays a role in nitrogen fixation, enriching the soil it grows in and supporting the surrounding plant life.",
  "cultural": "Known as 'Huang Qi' (黄芪) in Chinese, meaning 'yellow leader,' it is considered one of the most important tonic herbs in TCM. It has been used for over 2,000 years to strengthen 'Qi' (vital life force) and protect the body from disease.",
  "medicinalUses": [
    {
      "icon": "fas fa-shield-alt",
      "title": "Immune System Support",
      "description": "Famous for its ability to bolster the immune system. It's believed to increase the production of white blood cells, helping the body fight off pathogens and prevent common illnesses like the cold and flu."
    },
    {
      "icon": "fas fa-heartbeat",
      "title": "Adaptogen & Anti-Fatigue",
      "description": "As an adaptogen, it helps the body resist physical, chemical, and emotional stressors. It is traditionally used to combat fatigue and increase overall stamina and vitality."
    },
    {
      "icon": "fas fa-heart",
      "title": "Cardiovascular Health",
      "description": "May support heart health by widening blood vessels to improve circulation, lowering blood pressure, and protecting the heart muscle from damage due to its antioxidant properties."
    }
  ],
  "howToUse": "The dried root is typically used. It can be simmered in water to make a tea or decoction, added to soups and stews for a health boost, or consumed as a powder, tincture, or standardized extract in capsules.",
  "precautions": "Generally considered safe for most adults. However, individuals with autoimmune conditions (e.g., lupus, rheumatoid arthritis) should consult a healthcare provider, as it may stimulate the immune system. It may also interact with immunosuppressant drugs."
},

    {
        id: "cardamom",
        name: "Cardamom",
        botanicalName: "Elettaria cardamomum",
        image: "fas fa-seedling",
        description: "Known as the 'Queen of Spices', cardamom is valued for its intense aroma and medicinal properties, particularly for digestive health.",
        habitat: "Native to the evergreen rainforests of Southern India, cardamom requires constant warm and humid conditions with filtered sunlight.",
        ecological: "Cardamom cultivation in forest ecosystems helps maintain canopy cover and supports biodiversity in the Western Ghats of India.",
        cultural: "Used in Indian cooking and traditional medicine for millennia. Also important in Middle Eastern coffee ceremonies and Scandinavian baking.",
        medicinalUses: [
            { icon: "fas fa-stomach", title: "Digestive Health", description: "Relieves indigestion, gas, and stomach cramps" },
            { icon: "fas fa-lungs", title: "Respiratory Health", description: "Helps with asthma, bronchitis, and cough" },
            { icon: "fas fa-tooth", title: "Oral Health", description: "Freshens breath and prevents cavities" },
            { icon: "fas fa-heart", title: "Blood Pressure", description: "May help lower blood pressure" }
        ],
        howToUse: "Chew whole pods after meals for digestion, use in cooking, or brew as tea. Essential oil can be used in aromatherapy.",
        precautions: "Generally safe in food amounts. Those with gallstones should use with caution as it may trigger colic."
    },
    {
  "id": "calendula",
  "name": "Calendula",
  "botanicalName": "Calendula officinalis",
  "image": "fas fa-leaf",
  "description": "Also known as pot marigold, Calendula is a cheerful, sun-loving flower prized for its vibrant orange and yellow petals. It's one of the most well-known and versatile herbs for topical applications, celebrated for its gentle but powerful skin-healing properties.",
  "habitat": "Native to the Mediterranean region, but it is now widely cultivated in temperate climates around the world as a garden ornamental and medicinal herb.",
  "ecological": "Its bright flowers are a valuable source of nectar for pollinators like bees and butterflies. It can also act as a trap crop for pests like aphids, protecting other garden plants.",
  "cultural": "Historically, Calendula was used by ancient Roman, Greek, and Indian cultures as a medicinal herb, a dye for fabrics, and even as a flavoring in food, earning it the nickname 'poor man's saffron.'",
  "medicinalUses": [
    {
      "icon": "fas fa-band-aid",
      "title": "Skin Healing",
      "description": "Excellent for soothing and healing skin irritations, including cuts, scrapes, burns, insect bites, and rashes. It promotes cell repair and tissue regeneration."
    },
    {
      "icon": "fas fa-bacterium-slash",
      "title": "Anti-inflammatory & Antimicrobial",
      "description": "Contains flavonoids and saponins that give it anti-inflammatory, antifungal, and antibacterial properties, helping to prevent infection and reduce swelling in wounds."
    }
  ],
  "howToUse": "Commonly used externally. The petals are infused in oil to create salves, balms, creams, and lotions. Can also be made into a tea or tincture for internal use to support the lymphatic system.",
  "precautions": "Generally very safe. However, individuals with allergies to the Asteraceae family (like ragweed, chrysanthemums) may have an allergic reaction. Best to do a patch test before widespread topical use."
},

{
  "id": "chamomile",
  "name": "Chamomile",
  "botanicalName": "Matricaria chamomilla / Chamaemelum nobile",
  "image": "fas fa-leaf",
  "description": "Chamomile is a gentle, daisy-like flower recognized worldwide for its calming and soothing effects. Its apple-like scent and mild taste make it one of the most popular herbal teas available.",
  "habitat": "Native to Europe and Western Asia, Chamomile is now cultivated globally. It thrives in open, sunny fields and is quite hardy.",
  "ecological": "Its flowers attract beneficial insects and pollinators. It is sometimes considered a 'physician plant' in gardens, as it is thought to help revive nearby ailing plants.",
  "cultural": "Used for thousands of years by the ancient Egyptians, Greeks, and Romans for its medicinal properties. The Egyptians dedicated it to their sun god, Ra, due to its healing powers and sun-like appearance.",
  "medicinalUses": [
    {
      "icon": "fas fa-moon",
      "title": "Relaxant & Sleep Aid",
      "description": "A well-known nervine that helps to calm the nervous system, reduce anxiety, and promote restful sleep. It contains an antioxidant called apigenin that binds to certain brain receptors to decrease anxiety."
    },
    {
      "icon": "fas fa-stomach",
      "title": "Digestive Support",
      "description": "Effectively soothes the stomach by relaxing the muscles of the digestive tract. It can help alleviate symptoms of indigestion, gas, bloating, and colic in infants."
    }
  ],
  "howToUse": "Most commonly consumed as a tea by infusing the dried flowers in hot water. Also available as a tincture, essential oil for aromatherapy, or as an ingredient in skin care products.",
  "precautions": "Very safe for most people. Similar to calendula, those with allergies to the Asteraceae family should exercise caution. It can have a mild blood-thinning effect, so consult a doctor if you are on anticoagulant medication."
},

{
  "id": "clove",
  "name": "Clove",
  "botanicalName": "Syzygium aromaticum",
  "image": "fas fa-leaf",
  "description": "Cloves are the aromatic dried flower buds of a tree in the Myrtaceae family. They are known for their intense, sweet, and pungent flavor and aroma, making them a staple spice in cuisines worldwide, particularly here in India and across Asia.",
  "habitat": "Native to the Maluku Islands (or Spice Islands) of Indonesia, cloves are now cultivated in tropical regions across the globe, including India, Sri Lanka, and Tanzania.",
  "ecological": "The clove tree is an evergreen that contributes to biodiversity in tropical ecosystems. Its flowers provide a source for pollinators before they are harvested.",
  "cultural": "Used for centuries in Ayurvedic medicine, Traditional Chinese Medicine, and dentistry. In ancient China, courtiers were required to chew cloves to sweeten their breath before speaking to the Emperor.",
  "medicinalUses": [
    {
      "icon": "fas fa-tooth",
      "title": "Dental Analgesic",
      "description": "Clove's main active compound, eugenol, is a powerful natural anesthetic and antiseptic. Clove oil is famously used to provide temporary relief from toothaches and gum pain."
    },
    {
      "icon": "fas fa-bacterium-slash",
      "title": "Antimicrobial & Digestive Aid",
      "description": "Cloves have strong antimicrobial properties that can help fight bacteria and fungi. They also stimulate digestion, reduce gas, and can help alleviate nausea."
    }
  ],
  "howToUse": "Used whole or ground as a spice in cooking and baking. A whole clove can be placed on an aching tooth for pain relief. Clove oil can be applied topically (diluted), and clove tea can be made to aid digestion.",
  "precautions": "Clove oil is very potent and should be diluted before applying to the skin or gums to avoid irritation. Ingesting large amounts of clove oil can be toxic, particularly for children."
},
  {
    "id": "oregano",
    "name": "Oregano",
    "botanicalName": "Origanum vulgare",
    "image": "fas fa-leaf",
    "description": "Oregano is a fragrant perennial herb from the mint family, famous for its robust, peppery flavor that is essential in Mediterranean and particularly Italian cuisine. It is also a potent medicinal herb.",
    "habitat": "Native to the temperate regions of the Mediterranean and western Asia. It thrives in warm, dry climates and well-drained soil.",
    "ecological": "Its small pinkish-purple or white flowers are highly attractive to bees and other pollinators.",
    "cultural": "The name comes from the Greek 'oros' (mountain) and 'ganos' (joy), meaning 'joy of the mountain.' Ancient Greeks believed it was created by the goddess Aphrodite as a symbol of happiness.",
    "medicinalUses": [
      {
        "icon": "fas fa-bacterium-slash",
        "title": "Potent Antimicrobial",
        "description": "The essential oil contains carvacrol and thymol, two compounds with powerful antibacterial, antiviral, and antifungal properties. It is used to combat a wide range of infections."
      },
      {
        "icon": "fas fa-shield-virus",
        "title": "Antioxidant & Immune Support",
        "description": "Extremely rich in antioxidants that protect cells from free radical damage. It can be used as a tea or steam inhalation to help with coughs, colds, and respiratory infections."
      }
    ],
    "howToUse": "The leaves are used fresh or dried in cooking. For medicinal purposes, it can be taken as a tea, tincture, or in capsules. The essential oil is very potent and must be heavily diluted for topical use and used with extreme caution internally.",
    "precautions": "Culinary use is very safe. Oregano oil is extremely concentrated and can cause skin and mucous membrane irritation if not properly diluted. Consult a professional before ingesting the essential oil."
  },
  {
    "id": "rosemary",
    "name": "Rosemary",
    "botanicalName": "Salvia rosmarinus (formerly Rosmarinus officinalis)",
    "image": "fas fa-leaf",
    "description": "Rosemary is an aromatic, evergreen shrub with needle-like leaves and small, blue flowers. It is a beloved culinary herb and a powerful medicinal plant known for stimulating the mind and body.",
    "habitat": "Native to the sunny, rocky coasts of the Mediterranean Sea. It is drought-tolerant and prefers well-drained soil and full sun.",
    "ecological": "Its flowers provide an important source of nectar for bees, especially during cooler months when other flowers may not be in bloom.",
    "cultural": "A symbol of remembrance, rosemary was worn by ancient Greek scholars to improve their memory during exams. It has long been associated with memory, loyalty, and love in weddings and funerals.",
    "medicinalUses": [
      {
        "icon": "fas fa-brain",
        "title": "Cognitive & Memory Booster",
        "description": "The aroma of rosemary has been shown to improve concentration, performance, and memory. It increases circulation to the brain, which helps to enhance mental clarity and fight mental fatigue."
      },
      {
        "icon": "fas fa-wind",
        "title": "Circulatory Stimulant & Anti-inflammatory",
        "description": "A warming and stimulating herb that improves blood flow. Topically, rosemary-infused oil can help soothe sore muscles and arthritic joint pain due to its anti-inflammatory and analgesic properties."
      }
    ],
    "howToUse": "The leaves are used fresh or dried in cooking. A tea can be made from the leaves. The essential oil is used in aromatherapy and diluted for topical application. Tinctures and capsules are also available.",
    "precautions": "Safe in culinary amounts. Large medicinal doses should be avoided during pregnancy. The essential oil should not be ingested."
  },
  {
    "id": "sage",
    "name": "Sage",
    "botanicalName": "Salvia officinalis",
    "image": "fas fa-leaf",
    "description": "Common sage is an aromatic evergreen subshrub with dusty, greyish-green leaves and a pungent, slightly peppery flavor. Its name is derived from the Latin 'salvere,' meaning 'to be saved' or 'to heal,' reflecting its long history of medicinal use.",
    "habitat": "Native to the Mediterranean region, but has naturalized in many places worldwide. It thrives in full sun and well-drained soil.",
    "ecological": "The purple-blue flowers of the sage plant are a favorite of bees, butterflies, and hummingbirds.",
    "cultural": "Sage has been used for centuries for both culinary and medicinal purposes. It was considered a sacred herb by the Romans and has been used traditionally to ward off evil, promote long life, and cleanse spaces.",
    "medicinalUses": [
      {
        "icon": "fas fa-head-side-cough",
        "title": "Sore Throat & Oral Health",
        "description": "With strong antimicrobial and anti-inflammatory properties, a gargle or tea made from sage is an excellent remedy for sore throats, gingivitis, and canker sores."
      },
      {
        "icon": "fas fa-thermometer-half",
        "title": "Reduces Sweating & Hot Flashes",
        "description": "Sage has a traditional reputation for its drying properties. It is often used by herbalists to help reduce excessive sweating and to manage hot flashes associated with menopause."
      }
    ],
    "howToUse": "The leaves are used fresh or dried in cooking. A tea or infusion is used for gargling or drinking. It is also available in tinctures and capsules.",
    "precautions": "Safe in culinary amounts. Large medicinal doses or long-term use should be avoided during pregnancy and breastfeeding. The essential oil contains thujone and should not be ingested."
  },
  {
    "id": "rose",
    "name": "Rose",
    "botanicalName": "Rosa spp.",
    "image": "fas fa-leaf",
    "description": "Rose is more than just a beautiful flower; it's a gentle but effective medicinal herb. The fragrant petals and the vitamin-C-rich fruit (rosehips) are both used for their soothing, cooling, and uplifting properties.",
    "habitat": "Roses are native to temperate regions across the Northern Hemisphere. There are thousands of cultivars, but traditional medicinal roses like Rosa damascena (Damask rose) and Rosa gallica are native to Asia and Europe.",
    "ecological": "Roses provide food and habitat for wildlife. Their flowers are a source of pollen for bees, and the rosehips are a winter food source for birds.",
    "cultural": "The rose is a universal symbol of love, beauty, and passion. It has been cultivated for thousands of years and used in perfumes, food, and ceremonies in Persian, Roman, and many other cultures.",
    "medicinalUses": [
      {
        "icon": "fas fa-spa",
        "title": "Calming & Mood-Lifting",
        "description": "The aroma of rose is a gentle nervine that helps to soothe anxiety, ease nervous tension, and uplift the spirits. It is often used in cases of grief and sadness."
      },
      {
        "icon": "fas fa-paint-brush",
        "title": "Skin Soother & Astringent",
        "description": "Rosewater and rose oil are excellent for skincare. Their anti-inflammatory and mild astringent properties help to cool, tone, and soothe irritated or sensitive skin, reducing redness and inflammation."
      }
    ],
    "howToUse": "The petals are used to make rosewater (a hydrosol), infused oils, glycerites, and teas. The rosehips are used in teas, syrups, and jams for their high vitamin C content.",
    "precautions": "Extremely safe. Ensure that any roses used for internal or skin preparations are organically grown and have not been sprayed with pesticides."
  },
  {
    "id": "cordyceps",
    "name": "Cordyceps",
    "botanicalName": "Cordyceps sinensis / Cordyceps militaris",
    "image": "fas fa-leaf",
    "description": "Cordyceps is a parasitic fungus with a long history in Traditional Chinese Medicine. It grows on insect larvae, but the varieties sold commercially are now cultivated on substrates like grain, making them vegan. It is highly valued as an adaptogen and energy tonic.",
    "habitat": "Wild Cordyceps sinensis is found at high altitudes in the Himalayan mountains of Tibet and China. Cordyceps militaris is more widespread and is the species now commonly cultivated for supplements.",
    "ecological": "In the wild, Cordyceps plays a role in managing insect populations. Its cultivation has made it a sustainable and accessible medicinal mushroom.",
    "cultural": "In TCM, it is considered a premier tonic for lung and kidney health, used to enhance vitality, longevity, and athletic prowess. It was traditionally reserved for the emperor's court due to its rarity and cost.",
    "medicinalUses": [
      {
        "icon": "fas fa-running",
        "title": "Energy & Athletic Performance",
        "description": "Known to improve the body's production of ATP (adenosine triphosphate), the primary source of energy for cells. This can enhance stamina, endurance, and oxygen utilization during exercise."
      },
      {
        "icon": "fas fa-lungs",
        "title": "Respiratory Health",
        "description": "Traditionally used to strengthen the lungs and support respiratory function. It may help improve conditions like asthma and chronic bronchitis by reducing inflammation and opening airways."
      }
    ],
    "howToUse": "The dried, powdered mushroom is used. It is typically available in capsules, as a powder to add to smoothies or drinks, or as a liquid extract.",
    "precautions": "Generally well-tolerated. Individuals with autoimmune conditions should consult a doctor, as it can stimulate the immune system. It may also interact with blood-thinning and diabetes medications."
  },
  {
    "id": "lions-mane",
    "name": "Lion's Mane",
    "botanicalName": "Hericium erinaceus",
    "image": "fas fa-leaf",
    "description": "Lion's Mane is a unique-looking medicinal mushroom that grows in a large, white, shaggy mass resembling a lion's mane. It is a renowned 'nootropic,' celebrated for its benefits to the brain and nervous system.",
    "habitat": "Found growing on dead or dying hardwood trees, particularly oak, beech, and maple, in temperate forests throughout North America, Europe, and Asia.",
    "ecological": "As a saprophytic fungus, it plays a key role in breaking down dead wood and returning nutrients to the forest ecosystem.",
    "cultural": "A long-revered food and medicine in traditional Asian cultures. Buddhist monks were said to use Lion's Mane tea to enhance focus and concentration during meditation.",
    "medicinalUses": [
      {
        "icon": "fas fa-brain",
        "title": "Cognitive & Nerve Support",
        "description": "Contains compounds (hericenones and erinacines) that are shown to stimulate the production of Nerve Growth Factor (NGF), which is crucial for the growth, maintenance, and repair of neurons."
      },
      {
        "icon": "fas fa-head-side-brain",
        "title": "Memory & Focus",
        "description": "Often used to support memory, improve mental clarity, and enhance focus. It is being studied for its potential role in protecting against age-related cognitive decline."
      }
    ],
    "howToUse": "Can be eaten as a gourmet edible mushroom (it has a seafood-like texture). For medicinal benefits, it is typically taken as a powdered extract in capsules or added to drinks.",
    "precautions": "Very safe with no known toxicity. People with mushroom allergies should avoid it. As it's a relatively new supplement in the West, consult a doctor if you have a medical condition."
  },
  {
    "id": "green-tea",
    "name": "Green Tea",
    "botanicalName": "Camellia sinensis",
    "image": "fas fa-leaf",
    "description": "Green tea is made from the unoxidized leaves and buds of the Camellia sinensis plant, the same plant used for black and oolong teas. It is one of the most widely consumed beverages in the world, prized for its health benefits.",
    "habitat": "Native to East Asia, the tea plant is a small evergreen shrub cultivated in tropical and subtropical regions around the world, particularly in China, Japan, and India.",
    "ecological": "Tea plantations, especially well-managed ones, can help prevent soil erosion on hillsides. The plant is a key part of the local ecosystem and economy in its native regions.",
    "cultural": "An integral part of many Asian cultures for centuries, from the intricate Japanese tea ceremony (Chanoyu) to daily consumption in China. It is valued for its role in hospitality, ceremony, and medicine.",
    "medicinalUses": [
      {
        "icon": "fas fa-shield-alt",
        "title": "Rich in Antioxidants",
        "description": "Packed with powerful antioxidants called polyphenols, particularly EGCG (epigallocatechin gallate), which help protect cells from oxidative damage and reduce inflammation."
      },
      {
        "icon": "fas fa-brain",
        "title": "Mental Alertness & Calm Focus",
        "description": "Contains a combination of caffeine for alertness and the amino acid L-theanine, which promotes relaxation and focus without the jitteriness often associated with coffee."
      }
    ],
    "howToUse": "The dried leaves are infused in hot (not boiling) water to make tea. Also available as a concentrated extract in capsules, or as a fine powder (matcha).",
    "precautions": "Very safe. Contains caffeine, so excessive consumption may lead to restlessness or sleep issues. Those sensitive to caffeine should limit their intake. Concentrated extracts may affect liver function in rare cases."
  },
  {
    "id": "cilantro",
    "name": "Cilantro / Coriander",
    "botanicalName": "Coriandrum sativum",
    "image": "fas fa-leaf",
    "description": "This plant gives us two distinct culinary items: the fresh, pungent leaves known as cilantro (or dhaniya here in India), and the warm, citrusy seeds known as coriander. Both parts have unique medicinal properties.",
    "habitat": "Native to Southern Europe, North Africa, and Southwestern Asia. It is now cultivated worldwide and is a staple herb in kitchens from Mexico to Thailand to right here in Rajasthan.",
    "ecological": "Its flowers are a valuable nectar source for beneficial insects like parasitic wasps and lacewings, which help control garden pests.",
    "cultural": "Coriander seeds are one of the oldest known spices, found in ancient Egyptian tombs. In Ayurveda, cilantro is considered a cooling herb, excellent for balancing Pitta dosha.",
    "medicinalUses": [
      {
        "icon": "fas fa-stomach",
        "title": "Digestive Aid & Carminative",
        "description": "Both the leaves and seeds help to soothe the digestive system, relieve gas and bloating, and prevent indigestion. Coriander seed tea is a classic remedy for an upset stomach."
      },
      {
        "icon": "fas fa-atom",
        "title": "Mild Detoxifier",
        "description": "Cilantro is reputed to have chelating properties, meaning it may help bind to heavy metals in the body and support their removal through detoxification pathways."
      }
    ],
    "howToUse": "The fresh leaves (cilantro) are used raw in chutneys, salads, and as a garnish. The dried seeds (coriander) are used whole or ground in spice blends and teas.",
    "precautions": "Extremely safe for most people. A small percentage of the population has a genetic variation that makes cilantro taste soapy."
  },
  {
    "id": "ash-tree",
    "name": "Ash Tree",
    "botanicalName": "Fraxinus excelsior / spp.",
    "image": "fas fa-leaf",
    "description": "The Ash is a large, deciduous tree common throughout Europe. While not a primary herb in modern practice, its leaves and bark have a history of use in traditional European medicine, primarily for inflammatory conditions.",
    "habitat": "Native to Europe, found from the Arctic Circle to the Mediterranean. It thrives in a variety of soils but prefers moist, well-drained conditions.",
    "ecological": "Ash trees are a keystone species in many European woodlands, providing habitat and food for a wide range of birds, insects, and mammals. The species is currently threatened by ash dieback disease.",
    "cultural": "In Norse mythology, the World Tree, Yggdrasil, was a giant ash tree. It has long been a symbol of strength, longevity, and connection between worlds.",
    "medicinalUses": [
      {
        "icon": "fas fa-joint",
        "title": "Anti-inflammatory & Analgesic",
        "description": "Traditionally used as a gentle remedy for the pain and inflammation associated with rheumatic conditions like gout and arthritis."
      },
      {
        "icon": "fas fa-tint",
        "title": "Diuretic & Astringent",
        "description": "The leaves have a mild diuretic effect, helping to flush the urinary system. This action was thought to help clear metabolic waste products contributing to joint pain."
      }
    ],
    "howToUse": "The dried leaves are typically prepared as a tea or infusion. The bark can also be used in decoctions. Its use today is uncommon.",
    "precautions": "Considered a very gentle herb. However, its use is not well-studied by modern science. As with any herb, consult a professional before use."
  },
    {
    "id": "cumin",
    "name": "Cumin",
    "botanicalName": "Cuminum cyminum",
    "image": "fas fa-leaf",
    "description": "Cumin, known locally as 'Jeera,' is one of the most essential spices in Indian cuisine. These small, boat-shaped seeds have a distinctive warm, earthy, and slightly pungent flavor that is fundamental to countless dishes, from simple dals to complex curries.",
    "habitat": "Native to the Middle East and the Indian subcontinent. It is a drought-tolerant crop that thrives in the hot, dry climate of states like ours here in Rajasthan and neighbouring Gujarat, making it a major agricultural product of the region.",
    "ecological": "As a cultivated crop, its flowers provide nectar for pollinators. It is a key part of the agricultural economy in arid and semi-arid regions.",
    "cultural": "Jeera is the soul of Indian tempering (tadka/chhaunk). The sound and aroma of jeera popping in hot ghee or oil is the start of countless meals in every household. In Ayurveda, it is prized as a powerful digestive aid that stimulates 'agni' (digestive fire).",
    "medicinalUses": [
      {
        "icon": "fas fa-stomach",
        "title": "Digestive Aid & Carminative",
        "description": "Excellent for relieving indigestion, bloating, and gas. Jeera water (water boiled with cumin seeds) is a common home remedy for an upset stomach and to improve metabolism."
      },
      {
        "icon": "fas fa-leaf-heart",
        "title": "Rich in Iron & Antioxidants",
        "description": "A surprisingly good source of dietary iron, which is vital for energy and preventing anemia. It also contains antioxidants that help neutralize harmful free radicals in the body."
      }
    ],
    "howToUse": "Used whole in tadka, or roasted and ground into a powder for spice blends like garam masala. Jeera water is a common medicinal preparation.",
    "precautions": "Extremely safe when used as a culinary spice. Medicinal amounts should be used with moderation."
  },
  {
    "id": "fennel",
    "name": "Fennel",
    "botanicalName": "Foeniculum vulgare",
    "image": "fas fa-leaf",
    "description": "Fennel, or 'Saunf,' are the small, aromatic seeds of the fennel plant, known for their pleasant, licorice-like flavor. They are a staple in Indian households, used both as a spice and a post-meal digestive aid.",
    "habitat": "Native to the shores of the Mediterranean but has been naturalized and cultivated in many parts of the world, including extensively across India.",
    "ecological": "The plant's yellow, umbel-shaped flowers are highly attractive to pollinators like bees and butterflies.",
    "cultural": "Saunf is the quintessential 'mukhwas' (mouth freshener) served in restaurants and homes across India after a meal. It is often served plain, roasted, or coated in colorful sugar. In Ayurveda, it's known for its cooling properties.",
    "medicinalUses": [
      {
        "icon": "fas fa-wind",
        "title": "Mouth Freshener & Digestive",
        "description": "Chewing fennel seeds after a meal helps to freshen breath and stimulates the secretion of digestive juices, which aids in digestion and helps to prevent gas and bloating."
      },
      {
        "icon": "fas fa-thermometer-quarter",
        "title": "Cooling & Calming",
        "description": "Fennel water is considered to have a cooling effect on the body, making it a popular drink during our hot Rajasthani summers. It is also a mild relaxant that can help soothe an upset stomach."
      }
    ],
    "howToUse": "Chewed raw or roasted after meals. Used as a key spice in pickles (achaar) and certain curries. The seeds can be boiled in water to make a soothing tea.",
    "precautions": "Very safe in culinary and moderate medicinal amounts. Concentrated extracts should be used with caution during pregnancy."
  },
  {
    "id": "black-pepper",
    "name": "Black Pepper",
    "botanicalName": "Piper nigrum",
    "image": "fas fa-leaf",
    "description": "Known as the 'King of Spices,' Black Pepper ('Kali Mirch') is one of the most traded spices in the world. It is the dried, unripe fruit of a flowering vine, prized for its pungent heat and sharp aroma provided by the compound piperine.",
    "habitat": "Native to the Malabar Coast of Southern India, it thrives in hot, humid, tropical climates. It is a climbing vine that requires support.",
    "ecological": "In its native habitat, it is part of a complex tropical ecosystem. Its cultivation supports the economies of many tropical regions.",
    "cultural": "Black pepper drove the global spice trade for centuries and was a primary reason for European exploration of the East. In Ayurveda, it is a powerful stimulating and heating herb used to clear congestion and improve digestion.",
    "medicinalUses": [
      {
        "icon": "fas fa-rocket",
        "title": "Bioavailability Enhancer",
        "description": "Piperine, its active compound, is famous for its ability to increase the absorption and effectiveness (bioavailability) of other nutrients and herbs, most notably curcumin from turmeric."
      },
      {
        "icon": "fas fa-lungs",
        "title": "Expectorant & Digestive Stimulant",
        "description": "Its heating quality helps to liquefy and expel mucus from the respiratory tract. It also stimulates hydrochloric acid in the stomach, thereby improving overall digestion."
      }
    ],
    "howToUse": "Used whole (peppercorns) or ground in virtually every type of savory dish. A common home remedy for coughs involves mixing ground pepper with honey.",
    "precautions": "Very safe as a spice. Large medicinal doses might cause gastric irritation in some individuals."
  },
  {
    "id": "asafoetida",
    "name": "Asafoetida",
    "botanicalName": "Ferula assa-foetida",
    "image": "fas fa-leaf",
    "description": "Asafoetida, or 'Hing,' is the dried latex (gum-resin) extracted from the root of a perennial herb. It has an extremely pungent, sulphurous smell when raw but develops a smooth, savory, garlic-and-onion-like flavor when cooked in oil.",
    "habitat": "Native to the deserts of Iran and mountains of Afghanistan. It is not cultivated in India, but it is an integral part of our cuisine.",
    "ecological": "The plant is well-adapted to arid, harsh climates, playing a role in its native desert ecosystem.",
    "cultural": "Hing is a magical ingredient in Indian vegetarian cooking, especially for communities like Jains who avoid onion and garlic. A tiny pinch is added to hot oil to provide a deep, savory base flavor to dals and vegetable dishes.",
    "medicinalUses": [
      {
        "icon": "fas fa-wind",
        "title": "Potent Anti-flatulent",
        "description": "Its primary medicinal use is to prevent and relieve gas and bloating. It is added to foods that are hard to digest, such as lentils and beans, to make them more digestible."
      },
      {
        "icon": "fas fa-stomach",
        "title": "Antispasmodic",
        "description": "A traditional remedy for stomach aches and intestinal cramps due to its ability to relax the muscles of the digestive tract. A paste of hing and water is sometimes applied to the navel of infants to relieve colic."
      }
    ],
    "howToUse": "A very small pinch of the powder or resin is added to hot ghee or oil at the beginning of cooking. It must be cooked to mellow its flavor.",
    "precautions": "Safe in culinary amounts. Raw asafoetida can be harsh. It is not recommended in medicinal doses for pregnant women or infants, though external application is common."
  },
  {
    "id": "mustard-seed",
    "name": "Mustard Seed",
    "botanicalName": "Brassica juncea / Brassica nigra",
    "image": "fas fa-leaf",
    "description": "Mustard seeds, known as 'Rai' or 'Sarson,' are tiny, round seeds that are a powerhouse of pungent flavor. They are a foundational spice in many regional Indian cuisines, releasing their nutty flavor when popped in hot oil.",
    "habitat": "Cultivated for centuries in temperate regions of Europe, Asia, and North India. Mustard is a major rabi (winter) crop here in Rajasthan, painting the fields yellow in the winter months.",
    "ecological": "The bright yellow flowers provide an important nectar source for bees early in the season. The crop is also used as a green manure.",
    "cultural": "The popping of Rai in hot oil is a signature of Indian tadka. Mustard oil (Sarson ka Tel) is the traditional cooking oil in North and East India, known for its high smoke point and pungent taste. It is also used for body massage in winter.",
    "medicinalUses": [
      {
        "icon": "fas fa-thermometer-full",
        "title": "Warming & Decongestant",
        "description": "Mustard has a warming quality that can help stimulate circulation. A mustard plaster (used with caution) was a traditional remedy applied to the chest to break up respiratory congestion."
      },
      {
        "icon": "fas fa-joint",
        "title": "Muscle Pain Relief",
        "description": "Mustard oil is commonly used as a massage oil to warm the area and relieve muscle soreness, stiffness, and arthritic pain due to its rubefacient (warming) properties."
      }
    ],
    "howToUse": "The seeds are used whole in tempering (tadka). They are also ground with other ingredients to make pastes and sauces. The oil is used for cooking and massage.",
    "precautions": "Seeds are safe in cooking. Mustard oil should be of high quality. Topical mustard plasters can cause skin burns if not used correctly and for a short duration."
  },
  {
    "id": "carom-seeds",
    "name": "Carom Seeds",
    "botanicalName": "Trachyspermum ammi",
    "image": "fas fa-leaf",
    "description": "Carom seeds, or 'Ajwain,' are small, oval-shaped seeds that look similar to cumin but have a strong, pungent flavor reminiscent of thyme (as they both contain thymol). They are a legendary home remedy for digestive issues in India.",
    "habitat": "Native to the eastern Mediterranean, but now widely cultivated in India, Iran, and Egypt. It's a common crop in our region.",
    "ecological": "It is an annual herb whose flowers attract pollinators.",
    "cultural": "Ajwain is the first thing an Indian mother reaches for when someone complains of a stomach ache or indigestion. It's added to heavy, fried foods like pakoras and parathas to make them easier to digest and prevent gas.",
    "medicinalUses": [
      {
        "icon": "fas fa-stomach",
        "title": "Instant Indigestion & Gas Relief",
        "description": "The active enzymes in ajwain improve the flow of stomach acids, helping to relieve indigestion, bloating, and gas. A small spoonful chewed with a pinch of salt is a common and effective remedy."
      },
      {
        "icon": "fas fa-head-side-cough",
        "title": "Cough & Cold Relief",
        "description": "Ajwain's expectorant properties help to clear nasal and chest congestion. Inhaling the steam from boiling ajwain and water is a common practice for relieving a blocked nose."
      }
    ],
    "howToUse": "Used whole in cooking. For medicinal use, the seeds are chewed raw, boiled in water to make a tea, or crushed and inhaled.",
    "precautions": "Safe in culinary amounts. Medicinal doses should be moderate. Due to its heating nature, it should be used with caution by those with acid reflux and avoided in large amounts during pregnancy."
  },
  {
    "id": "curry-leaves",
    "name": "Curry Leaves",
    "botanicalName": "Murraya koenigii",
    "image": "fas fa-leaf",
    "description": "Curry leaves ('Kadi Patta' or 'Meetha Neem') are the highly aromatic leaves of a subtropical tree. They are not related to curry powder but are an essential fresh herb in South and West Indian cuisine, lending a unique, complex flavor that cannot be replicated.",
    "habitat": "Native to India and Sri Lanka. The tree is a common sight in backyard gardens across the country, providing a ready supply of fresh leaves for daily cooking.",
    "ecological": "The tree provides food and habitat for birds and insects. Its flowers are fragrant and attract bees.",
    "cultural": "No South Indian tadka is complete without the crackle of curry leaves. Their aroma signifies authentic home cooking. In traditional medicine, they are used to support hair health and manage blood sugar levels.",
    "medicinalUses": [
      {
        "icon": "fas fa-chart-line-down",
        "title": "Blood Sugar Support",
        "description": "Traditionally used in Ayurveda to help manage diabetes. Certain compounds in the leaves may help to lower blood glucose levels by protecting insulin-producing cells."
      },
      {
        "icon": "fas fa-user-circle",
        "title": "Hair & Skin Health",
        "description": "Rich in antioxidants and nutrients that are believed to strengthen hair roots, prevent premature graying, and support healthy skin. Curry leaf infused coconut oil is a popular hair tonic."
      }
    ],
    "howToUse": "The fresh leaves are added to hot oil at the beginning of cooking. They can also be dried and powdered, though they lose some aroma. For hair care, they are infused into oils.",
    "precautions": "Extremely safe as a culinary herb. There are no known significant precautions."
  },
  {
    "id": "nutmeg-mace",
    "name": "Nutmeg & Mace",
    "botanicalName": "Myristica fragrans",
    "image": "fas fa-leaf",
    "description": "Nutmeg ('Jaiphal') is the hard, inner seed of the fruit of the nutmeg tree, while Mace ('Javitri') is the delicate, lacy, reddish covering (aril) that surrounds the seed. Both are aromatic spices with a warm, sweet, and slightly pungent flavor.",
    "habitat": "Native to the Banda Islands of Indonesia (the 'Spice Islands'). It is now grown in other tropical regions like Grenada and Kerala in South India.",
    "ecological": "The nutmeg tree is a large evergreen that is a key part of its native tropical forest ecosystem.",
    "cultural": "Both spices are key components of Garam Masala and are used to flavor royal Mughlai dishes, biryanis, and many Indian sweets (mithai). Jaiphal is often grated into milk as a traditional remedy to promote sleep.",
    "medicinalUses": [
      {
        "icon": "fas fa-moon",
        "title": "Sleep Aid & Relaxant",
        "description": "Nutmeg has mild sedative properties. A small pinch grated into a cup of warm milk is a timeless home remedy in India for promoting restful sleep and calming the mind."
      },
      {
        "icon": "fas fa-stomach",
        "title": "Digestive Soother",
        "description": "Used in small quantities, it can help relieve digestive issues like diarrhea, nausea, and indigestion by soothing the muscles of the intestine."
      }
    ],
    "howToUse": "Mace is used in whole 'blades' or ground. Nutmeg is typically grated fresh as needed. Both are used in very small quantities in cooking.",
    "precautions": "Safe in culinary amounts. In very large doses, nutmeg is a hallucinogen and is toxic, causing nausea, dizziness, and palpitations. Keep it away from children."
  },
  {
    "id": "amla",
    "name": "Amla (Indian Gooseberry)",
    "botanicalName": "Phyllanthus emblica",
    "image": "fas fa-leaf",
    "description": "Amla, the Indian Gooseberry, is a small, tart, greenish-yellow fruit that is a nutritional powerhouse. It is one of the richest known natural sources of Vitamin C and a revered 'Rasayana' (rejuvenator) in Ayurveda.",
    "habitat": "The Amla tree is native to the Indian subcontinent and is found growing wild and cultivated throughout the region. It is a deciduous tree that is considered sacred.",
    "ecological": "The tree is hardy and drought-resistant. Its fruits are a food source for birds and mammals.",
    "cultural": "Amla is considered a sacred tree in Hinduism, and the fruit is used in various rituals. It is the principal ingredient in Chyawanprash, the famous Ayurvedic health tonic. It is also a key ingredient in hair oils and powders to promote growth and prevent graying.",
    "medicinalUses": [
      {
        "icon": "fas fa-shield-virus",
        "title": "Immunity & Vitamin C",
        "description": "Its extremely high and stable Vitamin C content, along with other antioxidants, makes it a potent immune booster, helping the body fight off infections like colds and coughs."
      },
      {
        "icon": "fas fa-sync-alt",
        "title": "Rejuvenator & Anti-aging",
        "description": "As a 'Rasayana,' it is believed to promote longevity, enhance vitality, and protect all the body's tissues from cellular damage, thus having a powerful anti-aging effect."
      }
    ],
    "howToUse": "Eaten raw, juiced, pickled (Amla Murabba), or powdered. The dried powder is used in Ayurvedic formulas and can be mixed with water or honey.",
    "precautions": "Very safe. Due to its cooling nature, it may temporarily aggravate coughs or colds in some sensitive individuals if taken raw or as a juice."
  },
  {
    "id": "guduchi-giloy",
    "name": "Guduchi / Giloy",
    "botanicalName": "Tinospora cordifolia",
    "image": "fas fa-leaf",
    "description": "Giloy, also known as Guduchi, is a climbing shrub with distinctive heart-shaped leaves. In Ayurveda, it is considered one of the most divine herbs, often called 'Amrita' or the 'nectar of the gods' for its potent immune-boosting and rejuvenating properties.",
    "habitat": "Native to the tropical regions of the Indian subcontinent. It often grows by climbing up large trees, particularly Neem and Mango trees, and the Giloy that grows on Neem is considered especially potent.",
    "ecological": "It is a hardy, perennial climber that plays a role in its native forest ecosystems.",
    "cultural": "Giloy's reputation surged across India during recent health crises as a primary herb for boosting immunity and fighting fevers. It has been a cornerstone of Ayurvedic medicine for millennia, known as a master detoxifier and rejuvenator.",
    "medicinalUses": [
      {
        "icon": "fas fa-shield-virus",
        "title": "Immuno-modulator",
        "description": "A powerful immune system booster that helps the body build resistance to infections. It activates immune cells like macrophages and is effective against a wide range of pathogens."
      },
      {
        "icon": "fas fa-thermometer-empty",
        "title": "Anti-pyretic (Fever Reducer)",
        "description": "It is renowned for its ability to reduce fevers, especially those of a chronic or recurring nature. It is often used in conditions like dengue, swine flu, and malaria to manage fever."
      }
    ],
    "howToUse": "The stem is the primary part used. It can be boiled to make a decoction (kadha), or its juice can be extracted. It is widely available as a powder, in tablets (Giloy Ghanvati), and as a juice.",
    "precautions": "Generally safe. As it stimulates the immune system, people with autoimmune disorders should consult a doctor. It can also lower blood sugar, so diabetics should monitor their levels."
  },
  {
    "id": "shatavari",
    "name": "Shatavari",
    "botanicalName": "Asparagus racemosus",
    "image": "fas fa-leaf",
    "description": "Shatavari is a species of asparagus vine considered the 'Queen of Herbs' in Ayurveda. Its name translates to 'she who possesses one hundred husbands,' referring to its rejuvenating and strengthening effect on the female reproductive system. The medicinal part is its tuberous root.",
    "habitat": "Native to India and the Himalayas. It grows wild in shady, low-lying forest areas and is also cultivated for its medicinal roots.",
    "ecological": "It is a climbing plant that plays a role in the understory of its forest habitat. Its cultivation is important to meet the high demand for its use in herbal medicine.",
    "cultural": "Shatavari is the most important female tonic in Ayurvedic medicine. It is a go-to herb for women at all stages of life, from menstruation to post-menopause, to support vitality and hormonal balance.",
    "medicinalUses": [
      {
        "icon": "fas fa-female",
        "title": "Female Reproductive Tonic",
        "description": "Nourishes and supports the female reproductive system. It is used to regulate menstrual cycles, ease PMS symptoms, support fertility, and manage menopausal symptoms like hot flashes."
      },
      {
        "icon": "fas fa-baby",
        "title": "Lactation Support (Galactagogue)",
        "description": "One of the most popular herbs for promoting healthy lactation in new mothers. It is believed to increase the production of prolactin, the hormone responsible for breast milk supply."
      }
    ],
    "howToUse": "The dried root is used, typically as a powder ('churna') mixed with warm milk, ghee, or honey. It is also widely available in capsules and liquid extracts.",
    "precautions": "Generally very safe. Individuals with an allergy to asparagus should avoid it. Due to its estrogenic effects, those with estrogen-sensitive conditions should consult a doctor."
  },
  {
    "id": "moringa",
    "name": "Moringa (Drumstick Tree)",
    "botanicalName": "Moringa oleifera",
    "image": "fas fa-leaf",
    "description": "Moringa, known locally as 'Sahjan' or 'Singi,' is a fast-growing, drought-resistant tree often called the 'Miracle Tree.' Almost every part of it is useful, but the leaves and long seed pods (drumsticks) are highly valued for their incredible nutritional content.",
    "habitat": "Native to the sub-Himalayan tracts of India. It is cultivated throughout tropical and subtropical areas and thrives here in the arid climate of Rajasthan.",
    "ecological": "Its ability to grow in poor soil and dry conditions makes it a vital resource for preventing soil erosion and providing nutrition in arid regions.",
    "cultural": "The drumsticks are a common vegetable used in dishes like Sambar and various curries. The leaves are cooked as a vegetable ('sabzi'). It is widely promoted as a superfood to combat malnutrition.",
    "medicinalUses": [
      {
        "icon": "fas fa-nutritionix",
        "title": "Nutritional Powerhouse",
        "description": "The leaves are exceptionally rich in vitamins (A, B, C), minerals (iron, calcium, potassium), and protein. It is a complete food that boosts energy and combats nutritional deficiencies."
      },
      {
        "icon": "fas fa-shield-alt",
        "title": "Rich in Antioxidants",
        "description": "Contains numerous antioxidants, such as quercetin and chlorogenic acid, which help protect cells from damage, reduce inflammation, and may help lower blood pressure and blood sugar."
      }
    ],
    "howToUse": "The drumstick pods are cooked in curries and soups. The fresh leaves are cooked like spinach. The dried leaf powder is added to smoothies, water, or sprinkled on food.",
    "precautions": "The leaves and cooked pods are very safe. The root and its extracts should be avoided as they can contain toxic substances. Pregnant women should avoid large medicinal doses of the leaves."
  },
  {
    "id": "triphala",
    "name": "Triphala ('Three Fruits')",
    "botanicalName": "A formula of Emblica officinalis, Terminalia chebula, & Terminalia bellerica",
    "image": "fas fa-leaf",
    "description": "Triphala is not a single herb but a cornerstone Ayurvedic formula, a balanced blend of three fruits: Amla (Indian Gooseberry), Haritaki (Chebulic Myrobalan), and Bibhitaki (Belleric Myrobalan). Its name literally means 'three fruits.'",
    "habitat": "The three trees are all native to India and Southeast Asia and are widely found in deciduous forests.",
    "ecological": "These trees are important parts of their native forest ecosystems, providing food and shelter for wildlife.",
    "cultural": "Triphala is one of the most important and versatile formulas in Ayurveda. It is used daily by millions as a gentle detoxifier and digestive tonic, believed to balance all three doshas (Vata, Pitta, Kapha).",
    "medicinalUses": [
      {
        "icon": "fas fa-toilet-paper",
        "title": "Gentle Laxative & Colon Cleanser",
        "description": "A non-habit-forming digestive regulator that tones and strengthens the muscles of the colon, promoting smooth and regular bowel movements without causing dependency."
      },
      {
        "icon": "fas fa-sync-alt",
        "title": "Digestive Tonic & Detoxifier",
        "description": "Improves overall digestion and nutrient absorption. As a rich source of antioxidants, it supports the body's natural detoxification processes, particularly of the digestive tract."
      }
    ],
    "howToUse": "Most commonly taken as a powder ('churna') mixed with warm water, typically before bed. It is also available in tablets and capsules.",
    "precautions": "Generally very safe for long-term use. It can cause loose stools initially as the body adjusts; reducing the dose usually resolves this. It is best avoided during pregnancy or acute diarrhea."
  },
  {
    "id": "lemongrass",
    "name": "Lemongrass",
    "botanicalName": "Cymbopogon citratus",
    "image": "fas fa-leaf",
    "description": "Lemongrass, or 'Nimbu Ghas,' is a tall, clumping grass with a distinct and powerful lemon fragrance and flavor. It is a popular herb in teas and Asian cuisine and is a common sight in Indian herb gardens.",
    "habitat": "Native to tropical regions of Asia, including India and Sri Lanka. It grows easily in warm climates and is cultivated worldwide.",
    "ecological": "The dense root system is excellent for preventing soil erosion. It is a hardy plant that can thrive in various soil types.",
    "cultural": "Lemongrass chai is a beloved beverage in India, especially during monsoon and winter, for its refreshing taste and ability to soothe colds. It is also used in household fresheners and as an insect repellent.",
    "medicinalUses": [
      {
        "icon": "fas fa-mug-hot",
        "title": "Digestive & Calming Tea",
        "description": "A tea made from the leaves is excellent for soothing the stomach, relieving cramps, and reducing bloating. It has a mild calming effect on the nerves."
      },
      {
        "icon": "fas fa-bug-slash",
        "title": "Insect Repellent",
        "description": "The essential oil, citronella, is a well-known natural mosquito repellent. Planting lemongrass in the garden or using the oil can help keep insects away."
      }
    ],
    "howToUse": "The fresh or dried leaves are steeped in hot water to make tea. The lower, thicker part of the stalk is used in cooking. The essential oil is used in diffusers and topical repellents.",
    "precautions": "Very safe as a food and tea. The essential oil should be diluted before applying to the skin and should not be ingested."
  },
  {
    "id": "marigold",
    "name": "Marigold",
    "botanicalName": "Tagetes erecta",
    "image": "fas fa-leaf",
    "description": "Marigold, or 'Genda,' is one of the most recognizable and culturally significant flowers in India. Its vibrant orange and yellow blossoms are a symbol of auspiciousness, celebration, and devotion.",
    "habitat": "Native to the Americas but has been cultivated in India for centuries and is now ubiquitous. It is a hardy annual that grows easily in sunny locations.",
    "ecological": "The flowers provide nectar for pollinators. The roots are known to release a substance that can repel harmful nematodes in the soil, making it a useful companion plant in vegetable gardens.",
    "cultural": "Genda flowers are essential for our festivals and ceremonies. They are woven into long garlands ('malas') to decorate homes, temples, and vehicles during festivals like Diwali and Dussehra, and are used in all kinds of pujas and weddings.",
    "medicinalUses": [
      {
        "icon": "fas fa-band-aid",
        "title": "Skin Soothing & Wound Healing",
        "description": "Similar to Calendula, the petals have anti-inflammatory and antiseptic properties. A paste or infused oil of the petals can be applied topically to soothe minor burns, rashes, and insect bites."
      },
      {
        "icon": "fas fa-eye",
        "title": "Eye Health",
        "description": "Marigolds are a rich source of lutein and zeaxanthin, powerful antioxidants that are known to protect the eyes from damage caused by blue light and oxidative stress."
      }
    ],
    "howToUse": "For decoration, the whole flowers are used. For medicine, the petals are crushed to make a paste or infused in oil or water.",
    "precautions": "Generally safe. Ensure flowers used for medicine are free from pesticides. Some people may have a mild allergic reaction from skin contact."
  },
  {
    "id": "henna",
    "name": "Henna",
    "botanicalName": "Lawsonia inermis",
    "image": "fas fa-leaf",
    "description": "Henna, or 'Mehndi,' is a shrub whose leaves contain a natural dyeing pigment called lawsone. When the leaves are crushed into a paste, this pigment creates a temporary reddish-brown stain on the skin and hair.",
    "habitat": "Native to North Africa, the Middle East, and the Indian subcontinent. It is a drought-resistant shrub that thrives in our hot, dry climate here in Rajasthan.",
    "ecological": "It is a hardy plant adapted to arid conditions. Its fragrant white flowers attract pollinators.",
    "cultural": "Mehndi is an inseparable part of our culture, especially for women. Intricate designs are applied to the hands and feet for weddings, festivals like Karwa Chauth and Teej, and other celebrations. It is a symbol of joy, beauty, and good fortune.",
    "medicinalUses": [
      {
        "icon": "fas fa-palette",
        "title": "Natural Hair Conditioner & Colorant",
        "description": "Henna is a renowned natural hair dye that imparts a red-to-brown color. It also acts as an excellent conditioner, strengthening the hair shaft, adding shine, and reducing dandruff."
      },
      {
        "icon": "fas fa-temperature-low",
        "title": "Cooling Agent",
        "description": "Applying henna paste to the hands and feet has a significant cooling effect on the body, a property well-known and utilized in our hot desert climate to help reduce heat stress."
      }
    ],
    "howToUse": "The dried leaves are ground into a fine powder and mixed with water or other liquids to form a paste for application on skin or hair.",
    "precautions": "Natural henna is very safe. Beware of 'black henna,' which often contains a chemical dye called PPD that can cause severe allergic reactions and skin burns. Always use pure, natural henna powder."
  },
   {
    "id": "bay-leaf-indian",
    "name": "Indian Bay Leaf (Tej Patta)",
    "botanicalName": "Cinnamomum tamala",
    "image": "fas fa-leaf",
    "description": "Indian Bay Leaf, or 'Tej Patta,' is the aromatic leaf from a species of cinnamon tree. It is larger and has a different, more clove-like and cinnamon-bark aroma compared to the European bay laurel. It is used as a whole spice to infuse fragrance into dishes.",
    "habitat": "Native to the Himalayas and the hilly regions of northeastern India. It grows in a temperate to subtropical climate.",
    "ecological": "The Tej Patta tree is an evergreen that is an important part of its native forest ecosystem. Its cultivation provides a livelihood for communities in the Himalayan foothills.",
    "cultural": "Tej Patta is a mandatory ingredient in the quintessential North Indian Garam Masala blend. It is added to rich dishes like Biryani, Pulao, and Korma to lend a deep, warm, and sweet-spicy aroma. It's often one of the first whole spices added to hot oil.",
    "medicinalUses": [
      {
        "icon": "fas fa-stomach",
        "title": "Digestive Aid",
        "description": "Like other cinnamon species, Tej Patta has carminative properties that help to improve digestion, relieve gas, and reduce bloating."
      },
      {
        "icon": "fas fa-chart-line-down",
        "title": "Blood Sugar Support",
        "description": "The compounds in the leaves are believed to help improve insulin sensitivity and can play a supportive role in managing blood sugar levels, similar to cinnamon bark."
      }
    ],
    "howToUse": "The dried whole leaves are added to hot oil or cooking liquids at the beginning of the cooking process and are typically removed before serving.",
    "precautions": "Extremely safe when used as a culinary spice. The leaves themselves are not eaten, only used for flavoring."
  },
  {
    "id": "tamarind",
    "name": "Tamarind",
    "botanicalName": "Tamarindus indica",
    "image": "fas fa-leaf",
    "description": "Tamarind, or 'Imli,' is a fruit known for its unique sweet and sour taste. The sticky, brown pulp found inside its brittle pod is a primary souring agent in cuisines all over India, especially in the South.",
    "habitat": "Native to tropical Africa but has been cultivated in the Indian subcontinent for so long that it is often considered indigenous. It is a large, long-lived tree that thrives in semi-arid tropical regions.",
    "ecological": "The large, dense canopy of the tamarind tree provides excellent shade and creates a micro-habitat for various organisms. It is a very hardy, drought-resistant tree.",
    "cultural": "The tangy flavor of Imli is central to many beloved Indian dishes like Sambar, Rasam, and Panipuri water. Imli chutney is an essential condiment for snacks like samosas and chaat. It is a nostalgic flavor for every Indian.",
    "medicinalUses": [
      {
        "icon": "fas fa-toilet-paper",
        "title": "Gentle Laxative",
        "description": "The pulp has mild laxative properties due to its high content of tartaric acid, malic acid, and potassium bitartrate, which helps to relieve constipation."
      },
      {
        "icon": "fas fa-shield-alt",
        "title": "Rich in Antioxidants",
        "description": "Tamarind is a good source of antioxidants, particularly polyphenols, which help to combat oxidative stress in the body and reduce inflammation."
      }
    ],
    "howToUse": "The pulp is soaked in warm water, squeezed to extract the flavored juice, and the fibers and seeds are discarded. It is also available as a concentrated paste.",
    "precautions": "Very safe as a food. Due to its acidity, excessive consumption may be harsh on tooth enamel."
  },
  {
    "id": "mango-powder",
    "name": "Mango Powder (Amchur)",
    "botanicalName": "Mangifera indica (unripe)",
    "image": "fas fa-leaf",
    "description": "Amchur, also spelled Amchoor, is a fruity spice powder made from dried, unripe green mangoes. It has a distinctive sour, tangy, and slightly sweet flavor and is used to add a citrusy tartness to dishes without adding moisture.",
    "habitat": "Mango trees are native to the Indian subcontinent and are cultivated in tropical and subtropical regions worldwide. Amchur is produced wherever mangoes are grown.",
    "ecological": "The mango tree is a culturally and ecologically significant species, providing food and habitat for countless organisms.",
    "cultural": "Amchur is a key ingredient in North Indian cooking, particularly in Punjabi cuisine. It is used in marinades, chutneys, soups, and is a vital component of spice blends like Chaat Masala, giving snacks their characteristic tangy flavor.",
    "medicinalUses": [
      {
        "icon": "fas fa-iron",
        "title": "Rich in Iron",
        "description": "As it is a concentrated form of unripe mango, Amchur is a good source of iron and can be beneficial in combating iron-deficiency anemia."
      },
      {
        "icon": "fas fa-stomach",
        "title": "Aids Digestion",
        "description": "The sourness helps to stimulate the digestive system, combatting acidity and indigestion. It is considered to have a cooling effect on the body."
      }
    ],
    "howToUse": "The fine powder is added directly to dishes during cooking, often towards the end to preserve its flavor.",
    "precautions": "Very safe. As it is sour, it should be used in moderation by individuals with severe acidity issues."
  },
  {
    "id": "pomegranate-seed",
    "name": "Pomegranate Seed (Anardana)",
    "botanicalName": "Punica granatum",
    "image": "fas fa-leaf",
    "description": "Anardana is a spice made from the dried seeds of a wild or sour variety of pomegranate. It has an intense tangy, fruity, and slightly astringent flavor and is used to impart a sour-sweet note to foods.",
    "habitat": "Pomegranates are native to the region from modern-day Iran to Northern India. The sour varieties used for anardana often grow wild in the Himalayan foothills.",
    "ecological": "The pomegranate shrub is a hardy, drought-tolerant plant well-suited to arid and semi-arid climates.",
    "cultural": "Anardana is a specialty spice used in North Indian and Pakistani cuisine. It is essential for giving dishes like Chana Masala and some dals their characteristic tangy depth. It is also used to make chutneys and stuffings.",
    "medicinalUses": [
      {
        "icon": "fas fa-heartbeat",
        "title": "Rich in Antioxidants & Vitamins",
        "description": "Like fresh pomegranate, the dried seeds are a concentrated source of powerful antioxidants (punicalagins) and Vitamin C, which support heart health and combat cellular damage."
      },
      {
        "icon": "fas fa-stomach",
        "title": "Digestive Aid",
        "description": "Its sour and astringent properties help to stimulate appetite and can aid in cases of diarrhea and indigestion by helping to tone the digestive tract."
      }
    ],
    "howToUse": "The seeds are used whole, or more commonly, ground into a coarse powder. They can be tough, so they are often soaked before grinding.",
    "precautions": "Very safe. The seeds are tough, so powdered form is often easier to use. Be mindful of dental health when chewing whole seeds."
  },
  {
    "id": "poppy-seeds",
    "name": "Poppy Seeds (Khus Khus)",
    "botanicalName": "Papaver somniferum",
    "image": "fas fa-leaf",
    "description": "Khus Khus, or Indian poppy seeds, are tiny, kidney-shaped seeds harvested from the dried pods of the poppy plant. They have a nutty, pleasant flavor and are used as a thickening agent and to add texture to dishes.",
    "habitat": "Native to the Eastern Mediterranean, it is now cultivated in many parts of the world, with specific low-opiate varieties grown legally for culinary use in India.",
    "ecological": "It is a cultivated agricultural crop.",
    "cultural": "Khus Khus is central to many cuisines, especially Bengali ('Posto') and Mughlai. It is ground into a paste to create thick, creamy, and nutty gravies for dishes like Korma and is used in sweets and breads.",
    "medicinalUses": [
      {
        "icon": "fas fa-moon",
        "title": "Calming & Sleep-Promoting",
        "description": "Poppy seeds contain trace amounts of alkaloids and have a traditional reputation for their mild sedative effect. A drink made from poppy seed paste is sometimes used to promote sleep."
      },
      {
        "icon": "fas fa-bone",
        "title": "Rich in Minerals",
        "description": "An excellent source of minerals like calcium, magnesium, and zinc, which are crucial for bone health, metabolism, and immune function."
      }
    ],
    "howToUse": "The seeds are typically soaked and then ground into a fine paste to be used as a base for curries. They are also roasted and sprinkled on breads.",
    "precautions": "Culinary poppy seeds are safe. However, due to their origin, they can sometimes show false positives on drug tests. They are also a restricted item in some countries."
  },
  {
    "id": "star-anise",
    "name": "Star Anise",
    "botanicalName": "Illicium verum",
    "image": "fas fa-leaf",
    "description": "Star Anise is the star-shaped fruit of an evergreen tree. It has a powerful, sweet, and licorice-like flavor, much more intense than regular anise seed. It is a key spice in many Asian cuisines.",
    "habitat": "Native to northeast Vietnam and southwest China. It grows in forests in a warm, tropical climate.",
    "ecological": "The star anise tree is an important part of its native forest ecosystem.",
    "cultural": "Star Anise is a defining component of Chinese five-spice powder and Vietnamese Pho. In India, it is a key ingredient in Biryani Masala and some meat and vegetable preparations, adding a distinctive sweet and aromatic layer of flavor.",
    "medicinalUses": [
      {
        "icon": "fas fa-wind",
        "title": "Digestive & Carminative",
        "description": "Used in traditional Chinese medicine to aid digestion, relieve gas, and treat nausea. A tea made from the pods can be very soothing after a meal."
      },
      {
        "icon": "fas fa-shield-virus",
        "title": "Antiviral Properties",
        "description": "It is the primary source of shikimic acid, the chemical compound that is the starting material for the synthesis of the anti-influenza drug, Tamiflu."
      }
    ],
    "howToUse": "The whole star-shaped pod is added to dishes during cooking to infuse its flavor and is removed before serving.",
    "precautions": "Safe as a spice. It is important not to confuse it with the highly toxic Japanese Star Anise (Illicium anisatum), which looks very similar."
  },
  {
    "id": "kalonji",
    "name": "Kalonji (Nigella Sativa)",
    "botanicalName": "Nigella sativa",
    "image": "fas fa-leaf",
    "description": "Kalonji are dull, black, tear-drop shaped seeds with a pungent, slightly bitter, and peppery flavor. Often mistaken for onion seeds, they are a unique spice used in pickles, breads, and some curries.",
    "habitat": "Native to Western Asia, Southern Europe, and the Middle East. It is cultivated extensively in the Indian subcontinent.",
    "ecological": "It is an annual flowering plant whose seeds are harvested for culinary and medicinal use.",
    "cultural": "Kalonji is an essential spice in Bengali 'Panch Phoron' (five-spice blend) and is a common flavouring for naan bread. In Islamic tradition, it is highly revered and known as 'the seed of blessing,' believed to be a remedy for all diseases except death.",
    "medicinalUses": [
      {
        "icon": "fas fa-shield-alt",
        "title": "Immune & Inflammatory Support",
        "description": "The seed and its oil are rich in thymoquinone, a powerful antioxidant and anti-inflammatory compound. It is used in traditional medicine to support the immune system and reduce inflammation."
      },
      {
        "icon": "fas fa-lungs",
        "title": "Respiratory Health",
        "description": "Traditionally used to help with respiratory conditions like asthma and bronchitis, as its anti-inflammatory properties can help to soothe the airways."
      }
    ],
    "howToUse": "The whole seeds are used in tempering (tadka), sprinkled on breads, or added to pickles and chutneys. The oil is used medicinally.",
    "precautions": "Very safe in culinary amounts. The oil and medicinal doses should be used with moderation and avoided during pregnancy."
  },
  {
    "id": "arjuna",
    "name": "Arjuna",
    "botanicalName": "Terminalia arjuna",
    "image": "fas fa-leaf",
    "description": "Arjuna is a large, deciduous tree whose thick, reddish bark is the premier heart tonic in Ayurveda. It is considered a 'hridya,' a herb that nourishes and strengthens the heart both physically and emotionally.",
    "habitat": "Native to the Indian subcontinent, it is commonly found growing along riverbanks, streams, and in dry riverbeds.",
    "ecological": "The tree is an important part of riparian ecosystems, helping to stabilize riverbanks. It is also host to a species of silkworm that produces tassar silk.",
    "cultural": "Named after the hero of the Mahabharata, Arjuna, known for his strength and fortitude. In Ayurveda, the bark is symbolically and literally used to give strength to the heart, our emotional and physical core.",
    "medicinalUses": [
      {
        "icon": "fas fa-heart",
        "title": "Cardioprotective & Heart Tonic",
        "description": "Strengthens and tones the heart muscle, helps to maintain healthy blood pressure, and supports healthy cholesterol levels. It is the most important Ayurvedic herb for cardiovascular health."
      },
      {
        "icon": "fas fa-heartbeat",
        "title": "Improves Circulation",
        "description": "The bark contains antioxidants and compounds that help improve blood flow through the coronary arteries and protect the heart tissue from ischemic damage."
      }
    ],
    "howToUse": "The dried bark is used. It is traditionally prepared as a milk decoction ('ksheer paka'), where the bark powder is boiled with milk and water. It is also available in tablets and capsules.",
    "precautions": "Generally safe. However, because it directly affects the heart, it is essential to use it under the guidance of a qualified practitioner, especially if you have a pre-existing heart condition or are on medication."
  },
  {
    "id": "manjistha",
    "name": "Manjistha",
    "botanicalName": "Rubia cordifolia",
    "image": "fas fa-leaf",
    "description": "Manjistha is a perennial climbing plant whose long, reddish roots are one of the most important blood purifying ('Rakta Shodhak') and lymphatic tonic herbs in Ayurveda. The red color of the root is indicative of its affinity for the blood.",
    "habitat": "Native to the Indian subcontinent, it grows in hilly districts and scrublands. It is a climbing plant that spreads across the ground and up trees.",
    "ecological": "It is a part of the local flora in its native habitat, providing ground cover and interacting with other species in the ecosystem.",
    "cultural": "In Ayurvedic medicine, Manjistha is the classic herb for clearing stagnant blood and lymph. It is seen as a master detoxifier, working from the inside out to support clear, healthy skin.",
    "medicinalUses": [
      {
        "icon": "fas fa-tint",
        "title": "Blood Purifier & Lymphatic Tonic",
        "description": "It supports the body's natural detoxification process by helping to cleanse the blood and support the flow of the lymphatic system, which is crucial for removing waste and maintaining immunity."
      },
      {
        "icon": "fas fa-paint-brush",
        "title": "Skin Health",
        "description": "By purifying the blood and lymph, it is extremely effective for improving skin health. It is used to calm inflammatory skin conditions like acne, eczema, and psoriasis."
      }
    ],
    "howToUse": "The dried root powder is most commonly used, taken internally mixed with warm water or honey. It is also a key ingredient in many Ayurvedic oils and skincare preparations.",
    "precautions": "It may temporarily turn urine an orange or brownish color, which is harmless. It is best to avoid medicinal doses during pregnancy and breastfeeding."
  },
  {
    "id": "guggul",
    "name": "Guggul",
    "botanicalName": "Commiphora wightii",
    "image": "fas fa-leaf",
    "description": "Guggul is the fragrant, gum-resin tapped from a small, thorny tree native to the arid regions of India, including right here in Rajasthan. It has been a cornerstone of Ayurvedic medicine for thousands of years, particularly for inflammation and metabolism.",
    "habitat": "Native to the arid and semi-arid rocky tracts of North India, Pakistan, and Bangladesh. It is a very hardy plant, well-adapted to the desert climate.",
    "ecological": "Guggul is a key species in its arid ecosystem. Its sustainable harvesting is a major concern as the plant is now endangered due to over-collection.",
    "cultural": "Guggul is famous in Ayurveda and is the primary ingredient in many classic formulas (e.g., Yograj Guggulu, Triphala Guggulu). It is also burned as a sacred incense ('dhoop') to purify the home.",
    "medicinalUses": [
      {
        "icon": "fas fa-joint",
        "title": "Anti-inflammatory & Arthritis Relief",
        "description": "A powerful anti-inflammatory agent, it is one of the most important herbs for managing joint pain and stiffness associated with all forms of arthritis."
      },
      {
        "icon": "fas fa-heartbeat",
        "title": "Cholesterol & Metabolism Support",
        "description": "Well-researched for its ability to support healthy cholesterol and triglyceride levels. It also has a 'scraping' action that helps to clear toxins and supports a healthy metabolism."
      }
    ],
    "howToUse": "The purified resin is used, most commonly available in standardized tablets or capsules as part of a larger herbal formula.",
    "precautions": "Should be avoided during pregnancy and by those with acute kidney infections or hyperthyroidism. It can cause mild digestive upset in some people."
  },
  {
    "id": "punarnava",
    "name": "Punarnava",
    "botanicalName": "Boerhavia diffusa",
    "image": "fas fa-leaf",
    "description": "Punarnava is a creeping, perennial herb whose name in Sanskrit means 'one that renews the old' or 'brings back to life,' hinting at its powerful rejuvenating properties. It is a premier Ayurvedic tonic for the kidneys and liver.",
    "habitat": "It grows as a common weed across India during the monsoon season, found in wastelands and along roadsides. It is very resilient.",
    "ecological": "As a ground-covering weed, it helps to prevent soil erosion during heavy rains.",
    "cultural": "Punarnava is a celebrated 'Rasayana' (rejuvenator) in Ayurveda. It is the go-to herb for reducing swelling and water retention and is seen as a gentle cleanser that helps the body renew itself.",
    "medicinalUses": [
      {
        "icon": "fas fa-tint",
        "title": "Diuretic & Kidney Support",
        "description": "A very effective natural diuretic that helps the body flush out excess fluids without depleting essential minerals like potassium. It is used to support kidney function and reduce edema (swelling)."
      },
      {
        "icon": "fas fa-filter",
        "title": "Liver Tonic",
        "description": "It helps to protect and regenerate liver cells, supporting the liver's function in detoxification. It is beneficial in conditions of liver sluggishness."
      }
    ],
    "howToUse": "The whole plant, particularly the root, is used. It is most often taken as a powder or in a decoction ('kadha'). It is also available in tablets and liquid extracts.",
    "precautions": "Generally very safe. Due to its diuretic action, it should be used with guidance from a practitioner if you are taking blood pressure or other diuretic medications."
  },
  {
    "id": "shankhpushpi",
    "name": "Shankhpushpi",
    "botanicalName": "Convolvulus prostratus",
    "image": "fas fa-leaf",
    "description": "Shankhpushpi is a low-spreading herb with small, beautiful, conch-shaped ('shankh') flowers. It is one of the most revered 'Medhya Rasayanas' (brain tonics) in Ayurveda, known for its ability to sharpen the intellect and calm the mind.",
    "habitat": "It grows as a common weed in open, sandy, and rocky ground across India. It is a hardy plant often seen during the summer months.",
    "ecological": "As a ground cover plant, it helps to retain soil moisture and prevent erosion in its arid habitats.",
    "cultural": "In Ayurveda, Shankhpushpi is cherished as a gift for the mind. It is given to students to improve memory and concentration and to adults to relieve mental stress, anxiety, and insomnia. It is a symbol of mental clarity.",
    "medicinalUses": [
      {
        "icon": "fas fa-brain",
        "title": "Memory & Intellect Enhancer",
        "description": "Considered a powerful nootropic, it helps to improve cognitive functions like memory, learning, and concentration. It nourishes the brain and nerve tissues."
      },
      {
        "icon": "fas fa-spa",
        "title": "Anxiolytic & Calming",
        "description": "A wonderful nervine tonic that helps to calm the mind, reduce anxiety and mental fatigue, and promote restful sleep without acting as a heavy sedative."
      }
    ],
    "howToUse": "The whole plant is used. It is available as a powder ('churna') or, most famously, as a key ingredient in herbal syrups ('Sharkara').",
    "precautions": "Extremely safe with no known side effects. It may lower blood pressure slightly, so those with very low blood pressure should use it with some caution."
  },
  {
    "id": "sandalwood",
    "name": "Sandalwood (Chandan)",
    "botanicalName": "Santalum album",
    "image": "fas fa-leaf",
    "description": "Sandalwood, or 'Chandan,' is the fragrant heartwood of a slow-growing tree. It is one of the most sacred and prized materials in Indian culture, revered for its divine aroma, cooling properties, and use in skincare and spiritual practices.",
    "habitat": "Native to Southern India, particularly the state of Karnataka. It is a semi-parasitic tree that requires a host plant to thrive. Due to overharvesting, it is now an endangered and government-protected species.",
    "ecological": "It is a unique semi-parasitic tree that plays a complex role in its native forest ecosystem.",
    "cultural": "The aroma of Chandan is the scent of divinity in India. The paste is used to make a 'tilak' on the forehead for religious ceremonies, and it is a key ingredient in incense ('agarbatti'). In skincare, Chandan face packs are legendary for cooling the skin.",
    "medicinalUses": [
      {
        "icon": "fas fa-temperature-low",
        "title": "Cooling Agent & Skin Soother",
        "description": "Sandalwood is intensely cooling. A paste made from the wood is applied topically to soothe sunburns, rashes, acne, and other inflammatory skin conditions."
      },
      {
        "icon": "fas fa-spa",
        "title": "Calming & Meditative",
        "description": "The aroma of sandalwood has a calming and clarifying effect on the mind. It is used in aromatherapy and as incense during meditation to quiet mental chatter and promote a state of tranquility."
      }
    ],
    "howToUse": "The heartwood is ground on a special stone with water to make a paste. The powder is used in face packs. The essential oil is used in perfumery and aromatherapy.",
    "precautions": "Topical use is very safe. Pure sandalwood is extremely rare and expensive; be wary of synthetic fragrances. Use only sustainably and ethically sourced products."
  },
  {
    "id": "vetiver",
    "name": "Vetiver (Khus)",
    "botanicalName": "Chrysopogon zizanioides",
    "image": "fas fa-leaf",
    "description": "Vetiver, known as 'Khus,' is a tall, perennial grass, but its value lies in its dense, fibrous, and deeply aromatic roots. The roots have a rich, earthy, and sweet fragrance and are renowned for their powerful cooling properties.",
    "habitat": "Native to India. It is a hardy grass that grows wild and is also cultivated, particularly in the western and southern states. It thrives in hot climates.",
    "ecological": "Its deep, web-like root system is exceptional for preventing soil erosion and stabilizing land. It is planted on embankments for this purpose.",
    "cultural": "Here in the hot climate of Rajasthan, Khus is a lifesaver in summer. The roots are woven into mats and screens ('tatties') which are hung in doorways and windows. When sprinkled with water, the passing breeze cools and perfumes the entire home.",
    "medicinalUses": [
      {
        "icon": "fas fa-snowflake",
        "title": "Profound Cooling Agent",
        "description": "Vetiver is one of the most cooling herbs in Ayurveda. A sherbet made from the root syrup is a popular summer drink to combat heat stroke and thirst. Its aroma is also emotionally cooling and grounding."
      },
      {
        "icon": "fas fa-spa",
        "title": "Nerve Relaxant",
        "description": "The essential oil is known as the 'oil of tranquility.' It has a deep, calming effect on the nervous system and is used to relieve anxiety, stress, and insomnia."
      }
    ],
    "howToUse": "The roots are used to make syrups for drinks, woven into mats, or used in potpourri. The essential oil is used in high-end perfumery and aromatherapy.",
    "precautions": "Extremely safe. There are no known contraindications for vetiver."
  },
  {
    "id": "betel-leaf",
    "name": "Betel Leaf (Paan)",
    "botanicalName": "Piper betle",
    "image": "fas fa-leaf",
    "description": "Betel Leaf, or 'Paan,' is the heart-shaped leaf of a perennial vine. It is not typically cooked, but rather used as an edible wrapper for various fillings and is chewed for its aromatic, pungent, and mildly stimulating properties.",
    "habitat": "Native to Southeast Asia and the Indian subcontinent. It is a climbing vine that requires a tropical, humid climate and support to grow.",
    "ecological": "It is a cultivated crop that is an important part of the agricultural economy in the regions where it is grown.",
    "cultural": "Preparing and offering Paan is an act of hospitality and a deep-rooted cultural tradition in India. It is chewed after meals as a digestive and mouth freshener and plays a vital role in ceremonies and rituals, from weddings to religious pujas.",
    "medicinalUses": [
      {
        "icon": "fas fa-stomach",
        "title": "Digestive & Carminative",
        "description": "Chewing the leaf stimulates the production of saliva and digestive juices, aiding digestion, freshening the breath, and relieving gas."
      },
      {
        "icon": "fas fa-head-side-cough",
        "title": "Mild Decongestant",
        "description": "The leaf has warming properties. A common home remedy involves warming a leaf, smearing it with castor oil, and placing it on the chest to relieve cough and congestion, especially in children."
      }
    ],
    "howToUse": "The fresh leaf is used as a wrapper for areca nut (supari), slaked lime (chuna), and various spices like cardamom and clove to create a 'paan.'",
    "precautions": "The leaf itself is considered safe in moderation. However, the habit of chewing paan is often associated with tobacco and areca nut, both of which are carcinogenic and harmful to health. Chewing the leaf alone is different from this combination."
  }

];

// For the full implementation, we would continue adding herbs to reach 30 total