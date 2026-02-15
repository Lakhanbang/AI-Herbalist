// Location Data - 30 Indian locations with herbs that can be grown there
const locationData = [
    {
        id: "delhi",
        name: "Delhi",
        climate: "Semi-arid",
        temperature: "Extreme: 5°C to 45°C",
        rainfall: "Moderate (800mm annually)",
        soilType: "Alluvial, sandy loam",
        herbs: [
            {
                name: "Tulsi (Holy Basil)",
                growingSeason: "Year-round, best in warm months",
                sunlight: "Full sun to partial shade",
                water: "Moderate, allow soil to dry between watering",
                soil: "Well-drained, fertile soil",
                specialInstructions: "Protect from extreme cold in winter. Can be grown in pots and moved indoors during harsh weather.",
                harvestTime: "60-75 days after planting, regular pruning encourages growth"
            },
            {
                name: "Mint",
                growingSeason: "Spring to autumn",
                sunlight: "Partial shade to full sun",
                water: "Regular watering, keep soil moist",
                soil: "Rich, moist soil with good drainage",
                specialInstructions: "Grows aggressively, best contained in pots. Prune regularly to encourage bushier growth.",
                harvestTime: "60-70 days, can be harvested multiple times"
            },
            {
                name: "Aloe Vera",
                growingSeason: "Year-round",
                sunlight: "Full sun to partial shade",
                water: "Minimal, drought-tolerant",
                soil: "Sandy, well-draining soil",
                specialInstructions: "Protect from heavy monsoon rains. Move indoors during extreme winter cold.",
                harvestTime: "Mature leaves can be harvested after 1-2 years"
            }
        ]
    },
    {
        id: "mumbai",
        name: "Mumbai",
        climate: "Tropical",
        temperature: "Warm: 20°C to 35°C",
        rainfall: "Heavy (2200mm annually)",
        soilType: "Coastal, sandy, laterite",
        herbs: [
            {
                name: "Neem",
                growingSeason: "Year-round",
                sunlight: "Full sun",
                water: "Moderate, drought-tolerant once established",
                soil: "Well-drained soil, tolerates poor soil",
                specialInstructions: "Thrives in Mumbai's climate. Can grow into a large tree, ensure adequate space.",
                harvestTime: "Leaves can be harvested year-round, flowers in spring"
            },
            {
                name: "Turmeric",
                growingSeason: "Monsoon (June-July planting)",
                sunlight: "Partial shade to full sun",
                water: "Regular watering, avoid waterlogging",
                soil: "Rich, loamy soil with good drainage",
                specialInstructions: "Plant rhizomes in raised beds during monsoon. Harvest after 8-9 months.",
                harvestTime: "8-9 months after planting, when leaves turn yellow"
            },
            {
                name: "Cinnamon",
                growingSeason: "Year-round",
                sunlight: "Partial shade when young, full sun when mature",
                water: "Regular watering, high humidity preferred",
                soil: "Rich, moist, well-drained soil",
                specialInstructions: "Grows well in Mumbai's humid climate. Protect young plants from strong winds.",
                harvestTime: "Bark can be harvested after 2-3 years"
            }
        ]
    },
    {
        id: "chennai",
        name: "Chennai",
        climate: "Tropical wet and dry",
        temperature: "Hot: 24°C to 40°C",
        rainfall: "Seasonal (1400mm annually)",
        soilType: "Coastal alluvial, red soil",
        herbs: [
            {
                name: "Cardamom",
                growingSeason: "Year-round",
                sunlight: "Filtered sunlight, partial shade",
                water: "High humidity, regular watering",
                soil: "Rich, loamy, well-drained soil",
                specialInstructions: "Requires high humidity and filtered light. Grows well under tree cover.",
                harvestTime: "2-3 years after planting, capsules harvested when green"
            },
            {
                name: "Curry Leaves",
                growingSeason: "Year-round",
                sunlight: "Full sun to partial shade",
                water: "Moderate, drought-tolerant once established",
                soil: "Well-drained soil",
                specialInstructions: "Easy to grow in Chennai's climate. Regular pruning encourages new leaf growth.",
                harvestTime: "Leaves can be harvested year-round"
            },
            {
                name: "Aloe Vera",
                growingSeason: "Year-round",
                sunlight: "Full sun to partial shade",
                water: "Minimal watering",
                soil: "Sandy, well-draining soil",
                specialInstructions: "Thrives in Chennai's warm climate. Protect from excessive monsoon rain.",
                harvestTime: "Mature leaves after 1-2 years"
            }
        ]
    },
    {
        id: "kolkata",
        name: "Kolkata",
        climate: "Tropical wet-and-dry",
        temperature: "Warm: 15°C to 38°C",
        rainfall: "Heavy (1600mm annually)",
        soilType: "Alluvial, clayey",
        herbs: [
            {
                name: "Tulsi (Holy Basil)",
                growingSeason: "Year-round",
                sunlight: "Full sun to partial shade",
                water: "Moderate, well-drained soil",
                soil: "Fertile, well-drained soil",
                specialInstructions: "Grows well in Kolkata's climate. Protect from waterlogging during heavy rains.",
                harvestTime: "60-75 days, regular harvesting encourages growth"
            },
            {
                name: "Ginger",
                growingSeason: "Spring (March-April planting)",
                sunlight: "Partial shade",
                water: "Regular watering, high humidity",
                soil: "Rich, loamy, well-drained soil",
                specialInstructions: "Plant in raised beds to prevent waterlogging during monsoon.",
                harvestTime: "8-10 months after planting"
            },
            {
                name: "Turmeric",
                growingSeason: "Spring (March-April planting)",
                sunlight: "Partial shade to full sun",
                water: "Regular watering",
                soil: "Rich, well-drained soil",
                specialInstructions: "Similar growing requirements to ginger. Harvest before winter.",
                harvestTime: "8-9 months after planting"
            }
        ]
    },
    {
        id: "bangalore",
        name: "Bangalore",
        climate: "Moderate tropical savanna",
        temperature: "Mild: 15°C to 35°C",
        rainfall: "Moderate (900mm annually)",
        soilType: "Red loamy, laterite",
        herbs: [
            {
                name: "Brahmi",
                growingSeason: "Year-round",
                sunlight: "Partial shade",
                water: "High moisture, can grow in shallow water",
                soil: "Rich, moist soil or aquatic conditions",
                specialInstructions: "Ideal for Bangalore's climate. Can be grown in containers with constant moisture.",
                harvestTime: "60-70 days, regular pruning"
            },
            {
                name: "Ashwagandha",
                growingSeason: "Monsoon (July-August planting)",
                sunlight: "Full sun",
                water: "Moderate, drought-tolerant",
                soil: "Sandy, well-drained soil",
                specialInstructions: "Grows well in Bangalore's climate. Harvest roots after 6-7 months.",
                harvestTime: "6-7 months, when leaves turn yellow"
            },
            {
                name: "Mint",
                growingSeason: "Year-round",
                sunlight: "Partial shade to full sun",
                water: "Regular watering",
                soil: "Rich, moist soil",
                specialInstructions: "Thrives in Bangalore's moderate climate. Best grown in containers to control spread.",
                harvestTime: "60-70 days, multiple harvests possible"
            }
        ]
    },
    {
        id: "hyderabad",
        name: "Hyderabad",
        climate: "Tropical wet and dry",
        temperature: "Hot: 20°C to 40°C",
        rainfall: "Moderate (800mm annually)",
        soilType: "Red sandy, black cotton",
        herbs: [
            {
                name: "Aloe Vera",
                growingSeason: "Year-round",
                sunlight: "Full sun to partial shade",
                water: "Minimal, drought-tolerant",
                soil: "Sandy, well-draining soil",
                specialInstructions: "Ideal for Hyderabad's hot climate. Requires very little maintenance.",
                harvestTime: "Mature leaves after 1-2 years"
            },
            {
                name: "Neem",
                growingSeason: "Year-round",
                sunlight: "Full sun",
                water: "Moderate, drought-tolerant",
                soil: "Well-drained soil",
                specialInstructions: "Thrives in Hyderabad's climate. Grows into a large shade tree.",
                harvestTime: "Leaves year-round, flowers in spring"
            },
            {
                name: "Tulsi (Holy Basil)",
                growingSeason: "Year-round",
                sunlight: "Full sun to partial shade",
                water: "Moderate",
                soil: "Well-drained soil",
                specialInstructions: "Grows well with minimal care. Protect from extreme afternoon sun in summer.",
                harvestTime: "60-75 days, regular harvesting"
            }
        ]
    },
    {
        id: "pune",
        name: "Pune",
        climate: "Hot semi-arid",
        temperature: "Moderate: 12°C to 38°C",
        rainfall: "Moderate (700mm annually)",
        soilType: "Black soil, laterite",
        herbs: [
            {
                name: "Ashwagandha",
                growingSeason: "Monsoon (July planting)",
                sunlight: "Full sun",
                water: "Moderate, drought-tolerant",
                soil: "Sandy, well-drained soil",
                specialInstructions: "Ideal for Pune's climate. Grows well in the region's soil conditions.",
                harvestTime: "6-7 months, when berries turn red"
            },
            {
                name: "Mint",
                growingSeason: "Year-round except peak winter",
                sunlight: "Partial shade",
                water: "Regular watering",
                soil: "Rich, moist soil",
                specialInstructions: "Grows well in Pune's moderate climate. Container gardening recommended.",
                harvestTime: "60-70 days, multiple harvests"
            },
            {
                name: "Turmeric",
                growingSeason: "Monsoon (June-July planting)",
                sunlight: "Partial shade",
                water: "Regular watering",
                soil: "Rich, well-drained soil",
                specialInstructions: "Plant in raised beds. Harvest before winter sets in.",
                harvestTime: "8-9 months after planting"
            }
        ]
    },
    {
        id: "jaipur",
        name: "Jaipur",
        climate: "Semi-arid",
        temperature: "Extreme: 8°C to 45°C",
        rainfall: "Low (650mm annually)",
        soilType: "Sandy, loamy",
        herbs: [
            {
                name: "Aloe Vera",
                growingSeason: "Year-round",
                sunlight: "Full sun",
                water: "Minimal, very drought-tolerant",
                soil: "Sandy, well-draining soil",
                specialInstructions: "Perfect for Jaipur's dry climate. Requires almost no maintenance.",
                harvestTime: "Mature leaves after 1-2 years"
            },
            {
                name: "Cumin",
                growingSeason: "Winter (October-November planting)",
                sunlight: "Full sun",
                water: "Light watering",
                soil: "Well-drained sandy loam",
                specialInstructions: "Grows well in Jaipur's winter climate. Harvest before temperatures rise in spring.",
                harvestTime: "120-150 days after planting"
            },
            {
                name: "Fennel",
                growingSeason: "Winter (October planting)",
                sunlight: "Full sun",
                water: "Moderate watering",
                soil: "Well-drained loamy soil",
                specialInstructions: "Suitable for Jaipur's winter conditions. Harvest seeds when they turn brown.",
                harvestTime: "150-180 days after planting"
            }
        ]
    },
    {
        id: "ahmedabad",
        name: "Ahmedabad",
        climate: "Hot semi-arid",
        temperature: "Extreme: 15°C to 45°C",
        rainfall: "Low (800mm annually)",
        soilType: "Alluvial, black cotton",
        herbs: [
            {
                name: "Neem",
                growingSeason: "Year-round",
                sunlight: "Full sun",
                water: "Moderate, drought-tolerant",
                soil: "Well-drained soil",
                specialInstructions: "Thrives in Ahmedabad's hot climate. Provides excellent shade.",
                harvestTime: "Leaves year-round, flowers in spring"
            },
            {
                name: "Aloe Vera",
                growingSeason: "Year-round",
                sunlight: "Full sun to partial shade",
                water: "Minimal watering",
                soil: "Sandy, well-draining soil",
                specialInstructions: "Ideal for the hot, dry climate. Very low maintenance.",
                harvestTime: "Mature leaves after 1-2 years"
            },
            {
                name: "Coriander",
                growingSeason: "Winter (October-November planting)",
                sunlight: "Full sun to partial shade",
                water: "Regular watering",
                soil: "Well-drained loamy soil",
                specialInstructions: "Grows well in Ahmedabad's winter. Harvest leaves before flowering.",
                harvestTime: "30-45 days for leaves, 90-110 days for seeds"
            }
        ]
    },
    {
        id: "lucknow",
        name: "Lucknow",
        climate: "Humid subtropical",
        temperature: "Moderate: 8°C to 40°C",
        rainfall: "Moderate (1000mm annually)",
        soilType: "Alluvial, clayey",
        herbs: [
            {
                name: "Tulsi (Holy Basil)",
                growingSeason: "Year-round",
                sunlight: "Full sun to partial shade",
                water: "Moderate",
                soil: "Well-drained fertile soil",
                specialInstructions: "Grows well in Lucknow's climate. Protect from extreme winter cold.",
                harvestTime: "60-75 days, regular harvesting"
            },
            {
                name: "Mint",
                growingSeason: "Spring to autumn",
                sunlight: "Partial shade",
                water: "Regular watering",
                soil: "Rich, moist soil",
                specialInstructions: "Thrives in Lucknow's climate. Container gardening recommended.",
                harvestTime: "60-70 days, multiple harvests"
            },
            {
                name: "Lemongrass",
                growingSeason: "Spring to monsoon",
                sunlight: "Full sun",
                water: "Regular watering",
                soil: "Well-drained fertile soil",
                specialInstructions: "Grows well in the region. Can be grown in containers.",
                harvestTime: "4-6 months after planting, regular harvesting"
            }
        ]
    },
    {
    "id": "mumbai",
    "name": "Mumbai",
    "climate": "Tropical wet and dry",
    "temperature": "19°C to 34°C",
    "rainfall": "2420 mm annually",
    "soilType": "Coastal alluvial, lateritic",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round, thrives in monsoon",
        "sunlight": "Full sun",
        "water": "Loves water, keep soil consistently moist",
        "soil": "Well-draining loamy soil",
        "specialInstructions": "Grows in clumps. Harvest stalks from the outside of the clump.",
        "harvestTime": "When stalks are about a half-inch thick."
      },
      {
        "name": "Curry Leaves (Kadi Patta)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun to partial shade",
        "water": "Moderate watering, allow soil to dry out between waterings",
        "soil": "Well-draining soil",
        "specialInstructions": "Protect from harsh afternoon sun in peak summer.",
        "harvestTime": "Harvest leaves as needed once the plant is established."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round, especially during monsoon",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "Prefers some protection from intense direct sun. Best grown in pots.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "delhi",
    "name": "Delhi",
    "climate": "Humid subtropical and semi-arid",
    "temperature": "7°C to 45°C",
    "rainfall": "770 mm annually",
    "soilType": "Alluvial, sandy loam",
    "herbs": [
      {
        "name": "Cilantro (Dhania)",
        "growingSeason": "Cooler months (October to March)",
        "sunlight": "Full sun in winter, partial shade in heat",
        "water": "Regular watering, keep soil moist but not waterlogged",
        "soil": "Well-draining, light soil",
        "specialInstructions": "Bolts (flowers) quickly in summer heat. Sow seeds every few weeks for a continuous supply.",
        "harvestTime": "Leaves can be harvested in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter (October to February)",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-drained loamy soil",
        "specialInstructions": "A popular winter green. Harvest young for leaves or let it mature for seeds.",
        "harvestTime": "Leaves in 3-4 weeks, seeds in 3-4 months."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round, best in summer and monsoon",
        "sunlight": "Full sun to partial shade",
        "water": "Regular watering, do not overwater",
        "soil": "Well-draining loam",
        "specialInstructions": "Prune regularly to encourage bushy growth. May need protection from frost in deep winter.",
        "harvestTime": "Leaves can be harvested throughout the year."
      }
    ]
  },
  {
    "id": "bengaluru",
    "name": "Bengaluru",
    "climate": "Tropical savanna (altitude moderated)",
    "temperature": "15°C to 35°C",
    "rainfall": "970 mm annually",
    "soilType": "Red laterite and clayey",
    "herbs": [
      {
        "name": "Rosemary",
        "growingSeason": "Year-round",
        "sunlight": "Full sun (at least 6 hours)",
        "water": "Drought-tolerant; water when soil is dry.",
        "soil": "Well-draining, sandy soil",
        "specialInstructions": "The moderate climate is ideal. Ensure good air circulation to prevent mildew.",
        "harvestTime": "Harvest sprigs as needed once established."
      },
      {
        "name": "Dill (Sabbasige)",
        "growingSeason": "Year-round, best in cooler, drier months",
        "sunlight": "Full sun",
        "water": "Regular watering until established",
        "soil": "Rich, well-drained soil",
        "specialInstructions": "Aromatic herb popular in local cuisine. Does not transplant well.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Thyme",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Allow soil to dry between waterings",
        "soil": "Light, well-draining soil",
        "specialInstructions": "Thrives in Bengaluru's less humid climate compared to coastal cities.",
        "harvestTime": "Snip stems as needed."
      }
    ]
  },
  {
    "id": "kolkata",
    "name": "Kolkata",
    "climate": "Tropical wet and dry",
    "temperature": "12°C to 38°C",
    "rainfall": "1650 mm annually",
    "soilType": "Alluvial, clay",
    "herbs": [
      {
        "name": "Betel Leaf (Paan)",
        "growingSeason": "Year-round",
        "sunlight": "Shade or filtered sunlight",
        "water": "Regular watering, loves humidity",
        "soil": "Fertile, well-draining soil",
        "specialInstructions": "A climbing vine that needs support. Perfect for the humid climate.",
        "harvestTime": "Leaves can be harvested year-round."
      },
      {
        "name": "Indian Borage (Ajwain)",
        "growingSeason": "Year-round, thrives in monsoon",
        "sunlight": "Partial shade",
        "water": "Water when topsoil is dry",
        "soil": "Well-draining sandy loam",
        "specialInstructions": "Has fleshy, aromatic leaves. Very easy to grow from cuttings.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Cilantro",
        "growingSeason": "Winter (November to February)",
        "sunlight": "Full sun",
        "water": "Keep soil moist",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows best in the cooler, drier winter season.",
        "harvestTime": "4-6 weeks for leaves."
      }
    ]
  },
  {
    "id": "chennai",
    "name": "Chennai",
    "climate": "Tropical wet and dry",
    "temperature": "21°C to 38°C",
    "rainfall": "1400 mm annually",
    "soilType": "Clay, shale, and sandstone",
    "herbs": [
      {
        "name": "Curry Leaves (Karuveppilai)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought tolerant once established, but does well with regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "A staple in South Indian cooking. Prune to encourage bushiness.",
        "harvestTime": "Harvest leaflets as needed."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "Thrives in the heat and humidity.",
        "harvestTime": "Harvest leaves regularly."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade to protect from intense afternoon sun",
        "water": "Keep soil consistently moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "Best grown in containers to manage spread and moisture.",
        "harvestTime": "Harvest sprigs as needed."
      }
    ]
  },
  {
    "id": "ahmedabad",
    "name": "Ahmedabad",
    "climate": "Hot semi-arid",
    "temperature": "12°C to 45°C",
    "rainfall": "800 mm annually",
    "soilType": "Sandy loam, alluvial",
    "herbs": [
      {
        "name": "Cumin",
        "growingSeason": "Winter (October-November sowing)",
        "sunlight": "Full sun",
        "water": "Requires light watering; is drought-tolerant",
        "soil": "Sandy loam",
        "specialInstructions": "Gujarat is a major cumin-producing state. Grown for its seeds.",
        "harvestTime": "Harvest when plants turn brown, in about 3-4 months."
      },
      {
        "name": "Dill",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Grown for both leaves and seeds.",
        "harvestTime": "Leaves as needed, seeds after flowering."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular, light watering",
        "soil": "Loamy soil",
        "specialInstructions": "Cannot tolerate heat. Plant in early winter.",
        "harvestTime": "Leaves can be harvested in about a month."
      }
    ]
  },
  {
    "id": "hyderabad",
    "name": "Hyderabad",
    "climate": "Tropical wet and dry",
    "temperature": "15°C to 40°C",
    "rainfall": "800 mm annually",
    "soilType": "Red sandy soils, black cotton soil",
    "herbs": [
      {
        "name": "Roselle (Gongura)",
        "growingSeason": "Monsoon and post-monsoon (June to October)",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained sandy loam",
        "specialInstructions": "The sour leaves are a staple in Telugu cuisine. Thrives in the local climate.",
        "harvestTime": "Leaves can be harvested 6-8 weeks after planting."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "Essential for Hyderabadi biryani. Grow in pots to control its spread.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Cilantro (Kothmir)",
        "growingSeason": "Cooler months (October to February)",
        "sunlight": "Full sun in winter",
        "water": "Keep soil evenly moist",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows best in the pleasant winter weather.",
        "harvestTime": "Harvest leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "pune",
    "name": "Pune",
    "climate": "Hot semi-arid (altitude moderated)",
    "temperature": "12°C to 38°C",
    "rainfall": "720 mm annually",
    "soilType": "Black cotton soil (regur)",
    "herbs": [
      {
        "name": "Basil",
        "growingSeason": "Year-round, best in spring and monsoon",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining, fertile soil",
        "specialInstructions": "Pune's moderate climate is excellent for growing different varieties of basil.",
        "harvestTime": "Harvest leaves frequently to encourage growth."
      },
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows well in Pune's climate and adds a great fragrance to gardens.",
        "harvestTime": "When stalks are pencil-thick."
      },
      {
        "name": "Parsley",
        "growingSeason": "Winter and spring",
        "sunlight": "Full sun to light shade",
        "water": "Keep soil consistently moist",
        "soil": "Rich, moist, well-draining soil",
        "specialInstructions": "The mild winters are perfect for growing parsley.",
        "harvestTime": "Harvest outer leaves first."
      }
    ]
  },
  {
    "id": "surat",
    "name": "Surat",
    "climate": "Tropical savanna",
    "temperature": "18°C to 40°C",
    "rainfall": "1200 mm annually",
    "soilType": "Black cotton soil, alluvial",
    "herbs": [
      {
        "name": "Indian Borage (Ajwain)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Moderate watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Very easy to grow from cuttings and thrives in Surat's warm, humid climate.",
        "harvestTime": "Harvest fleshy leaves as needed."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loamy soil",
        "specialInstructions": "A revered plant that grows profusely here.",
        "harvestTime": "Harvest leaves throughout the year."
      },
      {
        "name": "Turmeric (Haldi)",
        "growingSeason": "Plant in spring, harvest in winter",
        "sunlight": "Partial shade/filtered sunlight",
        "water": "Keep soil moist throughout the growing season",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "Plant fresh rhizomes. The plant dies back in winter, which is when the rhizomes are harvested.",
        "harvestTime": "8-10 months after planting."
      }
    ]
  },
  {
    "id": "jaipur",
    "name": "Jaipur",
    "climate": "Hot semi-arid",
    "temperature": "8°C to 45°C",
    "rainfall": "625 mm annually",
    "soilType": "Sandy, desert soil (Sierozems)",
    "herbs": [
      {
        "name": "Cilantro (Dhania)",
        "growingSeason": "Winter (October to March)",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Sandy, well-draining soil",
        "specialInstructions": "Must be grown in the cooler winter months to avoid bolting.",
        "harvestTime": "4-6 weeks for leaves."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-drained soil",
        "specialInstructions": "A staple winter green in Rajasthan. Thrives in the cool, dry season.",
        "harvestTime": "Leaves are ready in 3-4 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round with care",
        "sunlight": "Partial shade",
        "water": "Requires regular watering to survive the heat",
        "soil": "Rich potting soil",
        "specialInstructions": "Needs protection from the intense summer sun. Best grown in containers.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "lucknow",
    "name": "Lucknow",
    "climate": "Humid subtropical",
    "temperature": "7°C to 42°C",
    "rainfall": "1000 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring through autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "Famous in 'Lucknawi' cuisine. Protect from frost in winter.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Keep soil moist",
        "soil": "Well-draining loam",
        "specialInstructions": "Sow seeds in autumn for a winter-long harvest.",
        "harvestTime": "4-6 weeks for leaves."
      },
      {
        "name": "Fennel (Saunf)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Grown for its aromatic seeds, common as a mouth freshener.",
        "harvestTime": "Seeds are harvested when the flower heads turn brown."
      }
    ]
  },
  {
    "id": "kanpur",
    "name": "Kanpur",
    "climate": "Humid subtropical",
    "temperature": "8°C to 43°C",
    "rainfall": "885 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Mustard",
        "growingSeason": "Winter (Rabi season)",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Loamy soil",
        "specialInstructions": "Grown for both its leaves (sarson ka saag) and seeds (oil).",
        "harvestTime": "Leaves in 4-6 weeks, seeds in 3-4 months."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained alluvial soil",
        "specialInstructions": "A winter staple in North India.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Dill (Soa)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows well in the cool winter climate.",
        "harvestTime": "Leaves as needed."
      }
    ]
  },
  {
    "id": "nagpur",
    "name": "Nagpur",
    "climate": "Tropical wet and dry",
    "temperature": "12°C to 45°C",
    "rainfall": "1100 mm annually",
    "soilType": "Black cotton soil (regur)",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering, especially in summer",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the heat but needs water.",
        "harvestTime": "Harvest stalks when pencil-thick."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "Can withstand the high summer temperatures with adequate water.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Ginger (Adrak)",
        "growingSeason": "Monsoon planting (June-July)",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, loose soil",
        "specialInstructions": "Plant rhizomes at the start of the monsoon for a winter harvest.",
        "harvestTime": "8-9 months after planting."
      }
    ]
  },
  {
    "id": "indore",
    "name": "Indore",
    "climate": "Tropical savanna",
    "temperature": "10°C to 42°C",
    "rainfall": "975 mm annually",
    "soilType": "Black cotton soil",
    "herbs": [
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Regular watering",
        "soil": "Rich soil",
        "specialInstructions": "Important for the local street food scene. Needs protection from harsh afternoon sun.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Keep moist",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows best in the pleasant winter weather.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Ashwagandha (Indian Ginseng)",
        "growingSeason": "Monsoon to winter",
        "sunlight": "Full to partial sun",
        "water": "Drought-tolerant",
        "soil": "Sandy, well-drained soil",
        "specialInstructions": "A medicinal herb that grows well in the region's climate. Grown for its roots.",
        "harvestTime": "Harvest roots 6-7 months after sowing."
      }
    ]
  },
  {
    "id": "thane",
    "name": "Thane",
    "climate": "Tropical wet and dry",
    "temperature": "18°C to 35°C",
    "rainfall": "2500 mm annually",
    "soilType": "Coastal alluvial, lateritic",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Loves water and humidity",
        "soil": "Well-draining soil",
        "specialInstructions": "Climate is identical to Mumbai, perfect for tropical herbs.",
        "harvestTime": "When stalks are pencil-thick."
      },
      {
        "name": "Turmeric (Haldi)",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The heavy monsoon is ideal for the growing season.",
        "harvestTime": "Harvest rhizomes in winter when leaves die back."
      },
      {
        "name": "Curry Leaves (Kadi Patta)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the coastal climate.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "bhopal",
    "name": "Bhopal",
    "climate": "Humid subtropical",
    "temperature": "11°C to 42°C",
    "rainfall": "1150 mm annually",
    "soilType": "Black cotton soil",
    "herbs": [
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "A winter staple for garnishing.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Loamy soil",
        "specialInstructions": "Grows quickly in the cool, dry winter.",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Needs care during the hot summer months.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "visakhapatnam",
    "name": "Visakhapatnam",
    "climate": "Tropical wet and dry",
    "temperature": "22°C to 35°C",
    "rainfall": "1200 mm annually",
    "soilType": "Coastal sand, red loamy",
    "herbs": [
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Flourishes in the coastal climate.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Roselle (Gongura)",
        "growingSeason": "Monsoon onwards",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Sandy loam",
        "specialInstructions": "Popular in Andhra cuisine, grows well here.",
        "harvestTime": "Leaves ready in 6-8 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Needs protection from the strong coastal sun.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "pimpri-chinchwad",
    "name": "Pimpri-Chinchwad",
    "climate": "Hot semi-arid (altitude moderated)",
    "temperature": "12°C to 38°C",
    "rainfall": "720 mm annually",
    "soilType": "Black cotton soil (regur)",
    "herbs": [
      {
        "name": "Basil",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining, fertile soil",
        "specialInstructions": "Climate is identical to Pune, ideal for various herbs.",
        "harvestTime": "Harvest leaves to encourage growth."
      },
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Does well in the warm climate.",
        "harvestTime": "When stalks are pencil-thick."
      },
      {
        "name": "Parsley",
        "growingSeason": "Winter and spring",
        "sunlight": "Full sun to light shade",
        "water": "Keep soil consistently moist",
        "soil": "Rich, moist, well-draining soil",
        "specialInstructions": "The mild winters are perfect for growing.",
        "harvestTime": "Harvest outer leaves first."
      }
    ]
  },
  {
    "id": "patna",
    "name": "Patna",
    "climate": "Humid subtropical",
    "temperature": "9°C to 40°C",
    "rainfall": "1100 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Rich alluvial soil",
        "specialInstructions": "A winter essential.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Needs care during peak summer heat.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Mustard (Sarson)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Alluvial soil",
        "specialInstructions": "Grown for leaves (saag).",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "vadodara",
    "name": "Vadodara",
    "climate": "Hot semi-arid",
    "temperature": "15°C to 42°C",
    "rainfall": "930 mm annually",
    "soilType": "Alluvial, sandy loam",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the heat.",
        "harvestTime": "Harvest stalks when ready."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Keep soil moist",
        "soil": "Sandy loam",
        "specialInstructions": "Plant in October for winter harvest.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Needs plenty of water during the hot summer.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "ghaziabad",
    "name": "Ghaziabad",
    "climate": "Humid subtropical and semi-arid",
    "temperature": "7°C to 45°C",
    "rainfall": "760 mm annually",
    "soilType": "Alluvial, sandy loam",
    "herbs": [
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter (October to February)",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-drained loamy soil",
        "specialInstructions": "Climate is same as Delhi. A popular winter green.",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Sow seeds every few weeks for a continuous supply through winter.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "May die back in winter frosts but regrows in spring.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "ludhiana",
    "name": "Ludhiana",
    "climate": "Humid subtropical",
    "temperature": "5°C to 42°C",
    "rainfall": "800 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Mustard (Sarson)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Loamy soil",
        "specialInstructions": "The heart of Punjab, perfect for growing 'sarson ka saag'.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Rich alluvial soil",
        "specialInstructions": "A staple for Punjabi cuisine.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-drained soil",
        "specialInstructions": "Another popular winter green.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "agra",
    "name": "Agra",
    "climate": "Hot semi-arid",
    "temperature": "7°C to 45°C",
    "rainfall": "700 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Regular watering to combat heat",
        "soil": "Rich soil",
        "specialInstructions": "Needs protection from extreme summer sun and winter frost.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Keep soil moist",
        "soil": "Alluvial soil",
        "specialInstructions": "Grows best in the cool, dry winter.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mustard (Sarson)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Loamy soil",
        "specialInstructions": "Grows well in the region.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "nashik",
    "name": "Nashik",
    "climate": "Hot semi-arid",
    "temperature": "10°C to 39°C",
    "rainfall": "810 mm annually",
    "soilType": "Black cotton soil",
    "herbs": [
      {
        "name": "Rosemary",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Well-draining soil",
        "specialInstructions": "The dry climate is well-suited for Mediterranean herbs.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Thyme",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Allow soil to dry out",
        "soil": "Sandy, well-draining soil",
        "specialInstructions": "Another Mediterranean herb that thrives here.",
        "harvestTime": "Harvest before flowering."
      },
      {
        "name": "Parsley",
        "growingSeason": "Winter and spring",
        "sunlight": "Full sun",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "Grows well during the pleasant winters.",
        "harvestTime": "Harvest outer leaves."
      }
    ]
  },
  {
    "id": "faridabad",
    "name": "Faridabad",
    "climate": "Humid subtropical and semi-arid",
    "temperature": "7°C to 45°C",
    "rainfall": "750 mm annually",
    "soilType": "Alluvial, sandy loam",
    "herbs": [
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Climate is the same as Delhi/Ghaziabad. Perfect for winter greens.",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Keep moist",
        "soil": "Alluvial soil",
        "specialInstructions": "Plant in October.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "Needs protection from winter frost.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "meerut",
    "name": "Meerut",
    "climate": "Humid subtropical",
    "temperature": "7°C to 43°C",
    "rainfall": "850 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Protect from frost.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Mustard (Sarson)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Loamy soil",
        "specialInstructions": "Grows very well in the fertile plains.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Keep moist",
        "soil": "Well-drained alluvial soil",
        "specialInstructions": "A staple in every kitchen garden.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "rajkot",
    "name": "Rajkot",
    "climate": "Hot semi-arid",
    "temperature": "12°C to 44°C",
    "rainfall": "620 mm annually",
    "soilType": "Black cotton soil",
    "herbs": [
      {
        "name": "Cumin (Jeera)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Sandy loam",
        "specialInstructions": "Grows well in the arid climate of Saurashtra.",
        "harvestTime": "Seeds in 3-4 months."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Black soil",
        "specialInstructions": "Grown for leaves (methi ni bhaji).",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Must be grown in winter.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "kalyan-dombivali",
    "name": "Kalyan-Dombivali",
    "climate": "Tropical wet and dry",
    "temperature": "18°C to 35°C",
    "rainfall": "2500 mm annually",
    "soilType": "Coastal alluvial, lateritic",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Loves water and humidity",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the Mumbai Metropolitan Region's climate.",
        "harvestTime": "When stalks are pencil-thick."
      },
      {
        "name": "Turmeric (Haldi)",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The heavy monsoon is ideal.",
        "harvestTime": "Harvest rhizomes in winter."
      },
      {
        "name": "Curry Leaves (Kadi Patta)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Flourishes in the coastal climate.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "vasai-virar",
    "name": "Vasai-Virar",
    "climate": "Tropical wet and dry",
    "temperature": "18°C to 35°C",
    "rainfall": "2500 mm annually",
    "soilType": "Coastal alluvial, lateritic",
    "herbs": [
      {
        "name": "Indian Borage (Ajwain)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows easily in the humid conditions.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Perfect for pots on balconies.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "Thrives in this climate.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "varanasi",
    "name": "Varanasi",
    "climate": "Humid subtropical",
    "temperature": "9°C to 42°C",
    "rainfall": "1050 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Betel Leaf (Paan)",
        "growingSeason": "Year-round",
        "sunlight": "Filtered sunlight/shade",
        "water": "Regular watering",
        "soil": "Fertile, well-draining soil",
        "specialInstructions": "Varanasi is famous for its paan. The plant loves humidity.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Keep soil moist",
        "soil": "Alluvial soil",
        "specialInstructions": "A winter staple.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Needs care during peak summer.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "srinagar",
    "name": "Srinagar",
    "climate": "Humid subtropical (warm-summer)",
    "temperature": "-2°C to 30°C",
    "rainfall": "710 mm annually",
    "soilType": "Alluvial, Loam (Karewas)",
    "herbs": [
      {
        "name": "Saffron (Kesar)",
        "growingSeason": "Autumn flowering",
        "sunlight": "Full sun",
        "water": "Dry during summer dormancy, wet in autumn/spring",
        "soil": "Well-drained, calcareous soil",
        "specialInstructions": "Iconic to Kashmir. Corms are planted in summer, flowers harvested in autumn.",
        "harvestTime": "Stigmas are harvested from flowers in October-November."
      },
      {
        "name": "Lavender",
        "growingSeason": "Summer",
        "sunlight": "Full sun",
        "water": "Drought-tolerant once established",
        "soil": "Well-drained, sandy soil",
        "specialInstructions": "The temperate climate is ideal for growing high-quality lavender.",
        "harvestTime": "Harvest flowers just as they open."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Late spring to summer",
        "sunlight": "Full sun to partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "The local variety is used for 'noon chai'. Goes dormant in winter.",
        "harvestTime": "Harvest throughout the summer."
      }
    ]
  },
  {
    "id": "aurangabad",
    "name": "Aurangabad",
    "climate": "Hot semi-arid",
    "temperature": "14°C to 41°C",
    "rainfall": "730 mm annually",
    "soilType": "Black cotton soil",
    "herbs": [
      {
        "name": "Coriander (Kothimbir)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Best grown in the cooler season.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Black soil",
        "specialInstructions": "Grows quickly in winter.",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Handles the heat well with sufficient water.",
        "harvestTime": "Harvest stalks when ready."
      }
    ]
  },
  {
    "id": "dhanbad",
    "name": "Dhanbad",
    "climate": "Humid subtropical",
    "temperature": "12°C to 42°C",
    "rainfall": "1300 mm annually",
    "soilType": "Red and lateritic",
    "herbs": [
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows well in the warm, humid climate.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Keep moist",
        "soil": "Loamy soil",
        "specialInstructions": "Plant in October for winter use.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Needs protection from peak summer heat.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "amritsar",
    "name": "Amritsar",
    "climate": "Hot semi-arid",
    "temperature": "4°C to 43°C",
    "rainfall": "680 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Mustard (Sarson)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Alluvial soil",
        "specialInstructions": "Essential for Punjabi cuisine, grows perfectly in the region.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Keep moist",
        "soil": "Well-drained soil",
        "specialInstructions": "Grows profusely in the cool winter.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Loamy soil",
        "specialInstructions": "Another winter favorite.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "navi-mumbai",
    "name": "Navi Mumbai",
    "climate": "Tropical wet and dry",
    "temperature": "18°C to 35°C",
    "rainfall": "2500 mm annually",
    "soilType": "Coastal alluvial, lateritic",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Loves water and humidity",
        "soil": "Well-draining soil",
        "specialInstructions": "Same climate as Mumbai, ideal for tropical herbs.",
        "harvestTime": "When stalks are pencil-thick."
      },
      {
        "name": "Turmeric (Haldi)",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The heavy monsoon season is perfect for its growth cycle.",
        "harvestTime": "Harvest rhizomes in winter when the plant dies back."
      },
      {
        "name": "Curry Leaves (Kadi Patta)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-draining soil",
        "specialInstructions": "A must-have for local Maharashtrian cuisine, thrives here.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "allahabad",
    "name": "Allahabad (Prayagraj)",
    "climate": "Humid subtropical",
    "temperature": "9°C to 43°C",
    "rainfall": "1020 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Rich alluvial soil",
        "specialInstructions": "Grows best in the cool, dry winter season.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Needs protection from the intense summer heat and winter frost.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Culturally significant and grows well, but needs care in extreme weather.",
        "harvestTime": "Harvest leaves throughout the year."
      }
    ]
  },
  {
    "id": "ranchi",
    "name": "Ranchi",
    "climate": "Humid subtropical (altitude moderated)",
    "temperature": "10°C to 38°C",
    "rainfall": "1430 mm annually",
    "soilType": "Red and lateritic",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "The moderate climate of the plateau is excellent for its growth.",
        "harvestTime": "Harvest stalks when ready."
      },
      {
        "name": "Rosemary",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Well-draining soil",
        "specialInstructions": "The less extreme humidity and good drainage suit it well.",
        "harvestTime": "Harvest sprigs as needed."
      },
      {
        "name": "Ginger (Adrak)",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, loose soil",
        "specialInstructions": "The plateau's climate is favorable for ginger cultivation.",
        "harvestTime": "8-9 months after planting."
      }
    ]
  },
  {
    "id": "howrah",
    "name": "Howrah",
    "climate": "Tropical wet and dry",
    "temperature": "12°C to 38°C",
    "rainfall": "1650 mm annually",
    "soilType": "Alluvial, clay",
    "herbs": [
      {
        "name": "Betel Leaf (Paan)",
        "growingSeason": "Year-round",
        "sunlight": "Shade or filtered sunlight",
        "water": "Regular watering, loves humidity",
        "soil": "Fertile, well-draining soil",
        "specialInstructions": "Climate is identical to Kolkata, perfect for this climbing vine.",
        "harvestTime": "Leaves can be harvested year-round."
      },
      {
        "name": "Indian Borage (Ajwain)",
        "growingSeason": "Year-round, thrives in monsoon",
        "sunlight": "Partial shade",
        "water": "Water when topsoil is dry",
        "soil": "Well-draining sandy loam",
        "specialInstructions": "Thrives in the high humidity.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Coriander",
        "growingSeason": "Winter (November to February)",
        "sunlight": "Full sun",
        "water": "Keep soil moist",
        "soil": "Well-draining soil",
        "specialInstructions": "Must be grown in the cooler, drier winter season.",
        "harvestTime": "4-6 weeks for leaves."
      }
    ]
  },
  {
    "id": "coimbatore",
    "name": "Coimbatore",
    "climate": "Tropical wet and dry",
    "temperature": "20°C to 36°C",
    "rainfall": "600 mm annually",
    "soilType": "Black cotton soil, red loamy",
    "herbs": [
      {
        "name": "Curry Leaves (Karuveppilai)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought tolerant but does better with regular water",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows exceptionally well in this region.",
        "harvestTime": "Harvest leaflets as needed."
      },
      {
        "name": "Turmeric (Manjal)",
        "growingSeason": "Plant in spring/summer, harvest in winter",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The region is known for turmeric cultivation.",
        "harvestTime": "8-10 months after planting."
      },
      {
        "name": "Coriander (Kothamalli)",
        "growingSeason": "Year-round, but best in slightly cooler months",
        "sunlight": "Partial shade during peak heat",
        "water": "Keep soil moist",
        "soil": "Well-draining soil",
        "specialInstructions": "Successive sowings are recommended.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "jabalpur",
    "name": "Jabalpur",
    "climate": "Humid subtropical",
    "temperature": "11°C to 42°C",
    "rainfall": "1250 mm annually",
    "soilType": "Black cotton soil, alluvial",
    "herbs": [
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "A winter essential.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Black soil",
        "specialInstructions": "Grows quickly in the cool season.",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "Needs protection from summer heat stress.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "gwalior",
    "name": "Gwalior",
    "climate": "Hot semi-arid",
    "temperature": "7°C to 45°C",
    "rainfall": "860 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Alluvial soil",
        "specialInstructions": "Grows best in the cool, dry winter.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Regular watering to combat heat",
        "soil": "Rich soil",
        "specialInstructions": "Needs protection from extreme heat and frost.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-drained soil",
        "specialInstructions": "A popular and easy-to-grow winter green.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "vijayawada",
    "name": "Vijayawada",
    "climate": "Tropical wet and dry",
    "temperature": "20°C to 42°C",
    "rainfall": "1030 mm annually",
    "soilType": "Alluvial, black cotton soil",
    "herbs": [
      {
        "name": "Roselle (Gongura)",
        "growingSeason": "Monsoon onwards",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Sandy loam",
        "specialInstructions": "A staple of Andhra cuisine, it thrives in the hot climate.",
        "harvestTime": "Leaves are ready in 6-8 weeks."
      },
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows into a small tree and is very low maintenance.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Turmeric",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The regional climate is very suitable for turmeric cultivation.",
        "harvestTime": "8-10 months after planting."
      }
    ]
  },
  {
    "id": "jodhpur",
    "name": "Jodhpur",
    "climate": "Hot desert",
    "temperature": "9°C to 43°C",
    "rainfall": "360 mm annually",
    "soilType": "Desert soil, sandy",
    "herbs": [
      {
        "name": "Cumin (Jeera)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Very drought-tolerant",
        "soil": "Sandy soil",
        "specialInstructions": "The arid climate is perfect for growing cumin for seeds.",
        "harvestTime": "Seeds in 3-4 months."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering is crucial",
        "soil": "Well-draining soil",
        "specialInstructions": "Can only be grown in the short, cool winter season.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round with extreme care",
        "sunlight": "Shade is essential",
        "water": "Frequent watering needed",
        "soil": "Rich potting soil",
        "specialInstructions": "Very difficult to maintain in the desert heat. Must be in pots in a shaded location.",
        "harvestTime": "Harvest sparingly."
      }
    ]
  },
  {
    "id": "madurai",
    "name": "Madurai",
    "climate": "Tropical wet and dry",
    "temperature": "22°C to 38°C",
    "rainfall": "840 mm annually",
    "soilType": "Red loamy, black cotton soil",
    "herbs": [
      {
        "name": "Jasmine (Madurai Malli)",
        "growingSeason": "Year-round, peak in summer",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Though a flower, it's a significant crop used as an aromatic herb. Famed for its unique fragrance.",
        "harvestTime": "Flowers are picked in the early morning."
      },
      {
        "name": "Curry Leaves (Karuveppilai)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the hot climate.",
        "harvestTime": "Harvest leaflets as needed."
      },
      {
        "name": "Coriander (Kothamalli)",
        "growingSeason": "Cooler months",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Well-draining soil",
        "specialInstructions": "Needs protection from the intense heat.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "raipur",
    "name": "Raipur",
    "climate": "Tropical wet and dry",
    "temperature": "15°C to 45°C",
    "rainfall": "1350 mm annually",
    "soilType": "Red and yellow soils (Entisols)",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows very well in the 'rice bowl' of India.",
        "harvestTime": "Harvest stalks when ready."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "Can handle the heat with adequate water.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Roselle (Ambaadi)",
        "growingSeason": "Monsoon onwards",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "The sour leaves are used in local chutneys and dals.",
        "harvestTime": "Leaves in 6-8 weeks."
      }
    ]
  },
  {
    "id": "kota",
    "name": "Kota",
    "climate": "Hot semi-arid",
    "temperature": "11°C to 44°C",
    "rainfall": "780 mm annually",
    "soilType": "Alluvial, black cotton soil",
    "herbs": [
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "The region is a major producer of coriander seeds.",
        "harvestTime": "Leaves in 4-6 weeks, seeds in 3-4 months."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Black soil",
        "specialInstructions": "Another important winter crop in the region.",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Garlic",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The Hadoti region is known for garlic production.",
        "harvestTime": "Harvest bulbs when the tops start to yellow and fall over."
      }
    ]
  },
  {
    "id": "guwahati",
    "name": "Guwahati",
    "climate": "Humid subtropical",
    "temperature": "10°C to 35°C",
    "rainfall": "1700 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "King Chilli (Bhut Jolokia)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining, rich soil",
        "specialInstructions": "While a pepper, it's a cornerstone aromatic/flavoring. The region is its native habitat.",
        "harvestTime": "Harvest when peppers turn a vibrant red."
      },
      {
        "name": "Vietnamese Coriander (Me-mong)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Loves moisture",
        "soil": "Rich, moist soil",
        "specialInstructions": "A common herb in Assamese cuisine with a spicy, pungent flavor.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Ginger",
        "growingSeason": "Spring planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, loamy soil",
        "specialInstructions": "The high rainfall and humidity are perfect for ginger.",
        "harvestTime": "8-9 months after planting."
      }
    ]
  },
  {
    "id": "chandigarh",
    "name": "Chandigarh",
    "climate": "Humid subtropical",
    "temperature": "6°C to 40°C",
    "rainfall": "1100 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Rich, well-drained soil",
        "specialInstructions": "A staple for any kitchen garden in the region.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Goes dormant in winter but comes back strong in spring.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-drained soil",
        "specialInstructions": "Easy to grow in pots or garden beds during winter.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "solapur",
    "name": "Solapur",
    "climate": "Hot semi-arid",
    "temperature": "16°C to 42°C",
    "rainfall": "760 mm annually",
    "soilType": "Black cotton soil",
    "herbs": [
      {
        "name": "Coriander (Kothimbir)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Black soil",
        "specialInstructions": "Best grown in the cooler, drier months.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-drained soil",
        "specialInstructions": "Grows quickly in winter.",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Dill (Shepu)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-drained soil",
        "specialInstructions": "A common leafy green used in Maharashtrian cuisine.",
        "harvestTime": "Leaves as needed."
      }
    ]
  },
  {
    "id": "hubli-dharwad",
    "name": "Hubli-Dharwad",
    "climate": "Tropical wet and dry",
    "temperature": "15°C to 38°C",
    "rainfall": "840 mm annually",
    "soilType": "Black cotton soil, lateritic",
    "herbs": [
      {
        "name": "Dill (Sabbasige)",
        "growingSeason": "Cooler months",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Popular in North Karnataka cuisine.",
        "harvestTime": "Leaves as needed."
      },
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "A very low-maintenance and essential herb.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Coriander (Kottambari)",
        "growingSeason": "Cooler months",
        "sunlight": "Full sun",
        "water": "Keep soil moist",
        "soil": "Black soil",
        "specialInstructions": "Grows well in the pleasant winters.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "bareilly",
    "name": "Bareilly",
    "climate": "Humid subtropical",
    "temperature": "8°C to 41°C",
    "rainfall": "1100 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Known for its use in 'zarda' and other local dishes.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Alluvial soil",
        "specialInstructions": "A winter garden staple.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mustard (Sarson)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Loamy soil",
        "specialInstructions": "Grows well in the fertile Gangetic plains.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "mysore",
    "name": "Mysore",
    "climate": "Tropical savanna",
    "temperature": "16°C to 35°C",
    "rainfall": "800 mm annually",
    "soilType": "Red loamy",
    "herbs": [
      {
        "name": "Rosemary",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Well-draining soil",
        "specialInstructions": "The moderate and pleasant climate is ideal for Mediterranean herbs.",
        "harvestTime": "Harvest sprigs as needed."
      },
      {
        "name": "Basil",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "Many varieties can be grown here successfully.",
        "harvestTime": "Harvest leaves regularly."
      },
      {
        "name": "Dill (Sabbasige)",
        "growingSeason": "Cooler months",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Flourishes in the mild weather.",
        "harvestTime": "Leaves as needed."
      }
    ]
  },
  {
    "id": "moradabad",
    "name": "Moradabad",
    "climate": "Humid subtropical",
    "temperature": "8°C to 42°C",
    "rainfall": "1000 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Alluvial soil",
        "specialInstructions": "Grows best in the cool winter.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Important for the local 'Mughlai' cuisine.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-drained soil",
        "specialInstructions": "A quick and easy winter green.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "gurgaon",
    "name": "Gurgaon (Gurugram)",
    "climate": "Humid subtropical and semi-arid",
    "temperature": "7°C to 45°C",
    "rainfall": "720 mm annually",
    "soilType": "Alluvial, sandy loam",
    "herbs": [
      {
        "name": "Basil",
        "growingSeason": "Summer and Monsoon",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining potting mix",
        "specialInstructions": "Perfect for container gardening on apartment balconies.",
        "harvestTime": "Harvest leaves regularly."
      },
      {
        "name": "Rosemary",
        "growingSeason": "Year-round with care",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Sandy, well-draining soil",
        "specialInstructions": "Needs protection from extreme rain during monsoon. Good drainage is key.",
        "harvestTime": "Harvest sprigs as needed."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Easy to grow in small pots or trays in winter.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "aligarh",
    "name": "Aligarh",
    "climate": "Hot semi-arid",
    "temperature": "8°C to 43°C",
    "rainfall": "750 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Alluvial soil",
        "specialInstructions": "A winter staple.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Needs protection from extreme heat and frost.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Mustard (Sarson)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Loamy soil",
        "specialInstructions": "Grows well in the region.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "jalandhar",
    "name": "Jalandhar",
    "climate": "Hot semi-arid",
    "temperature": "5°C to 42°C",
    "rainfall": "750 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Mustard (Sarson)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Alluvial soil",
        "specialInstructions": "The fertile plains of Punjab are perfect for this crop.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Grows profusely in the cool winters.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Loamy soil",
        "specialInstructions": "A key part of the winter diet.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "tiruchirappalli",
    "name": "Tiruchirappalli",
    "climate": "Tropical savanna",
    "temperature": "22°C to 39°C",
    "rainfall": "880 mm annually",
    "soilType": "Red loamy, alluvial",
    "herbs": [
      {
        "name": "Curry Leaves (Karuveppilai)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows into a hardy tree in the local climate.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "Thrives in the heat.",
        "harvestTime": "Harvest leaves regularly."
      },
      {
        "name": "Coriander (Kothamalli)",
        "growingSeason": "Cooler months",
        "sunlight": "Partial shade to protect from heat",
        "water": "Keep soil moist",
        "soil": "Well-draining soil",
        "specialInstructions": "Best grown from October to February.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "bhubaneswar",
    "name": "Bhubaneswar",
    "climate": "Tropical savanna",
    "temperature": "15°C to 40°C",
    "rainfall": "1550 mm annually",
    "soilType": "Lateritic",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows very well in the warm, humid climate.",
        "harvestTime": "Harvest stalks when ready."
      },
      {
        "name": "Turmeric",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The climate is very conducive to growing turmeric.",
        "harvestTime": "8-10 months after planting."
      },
      {
        "name": "Indian Borage (Ajwain)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the humidity.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "salem",
    "name": "Salem",
    "climate": "Hot semi-arid",
    "temperature": "20°C to 38°C",
    "rainfall": "1030 mm annually",
    "soilType": "Red loamy, black soil",
    "herbs": [
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows very well in this region.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Turmeric",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The region is suitable for turmeric cultivation.",
        "harvestTime": "8-10 months after planting."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round with care",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Needs protection from the peak afternoon sun.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "warangal",
    "name": "Warangal",
    "climate": "Tropical wet and dry",
    "temperature": "18°C to 42°C",
    "rainfall": "1000 mm annually",
    "soilType": "Red loamy, black soil",
    "herbs": [
      {
        "name": "Roselle (Gongura)",
        "growingSeason": "Monsoon onwards",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Sandy loam",
        "specialInstructions": "A staple in Telangana cuisine, thrives here.",
        "harvestTime": "Leaves in 6-8 weeks."
      },
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Low maintenance and essential for local dishes.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Needs protection from the harsh summer sun.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "dehradun",
    "name": "Dehradun",
    "climate": "Humid subtropical",
    "temperature": "5°C to 36°C",
    "rainfall": "2200 mm annually",
    "soilType": "Alluvial, clay loam",
    "herbs": [
      {
        "name": "Stevia",
        "growingSeason": "Spring to autumn",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "The Doon valley's climate is well-suited for the cultivation of this natural sweetener.",
        "harvestTime": "Harvest leaves just before flowering for maximum sweetness."
      },
      {
        "name": "Lemongrass",
        "growingSeason": "Spring to autumn",
        "sunlight": "Full sun",
        "water": "Loves the high rainfall",
        "soil": "Well-draining soil",
        "specialInstructions": "Goes dormant in winter but grows vigorously in summer and monsoon.",
        "harvestTime": "Harvest stalks as needed."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "The pleasant climate is ideal for mint.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "bhiwandi",
    "name": "Bhiwandi",
    "climate": "Tropical wet and dry",
    "temperature": "18°C to 35°C",
    "rainfall": "2500 mm annually",
    "soilType": "Coastal alluvial, lateritic",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Loves water and humidity",
        "soil": "Well-draining soil",
        "specialInstructions": "Same climate as Mumbai/Thane, perfect for tropical herbs.",
        "harvestTime": "When stalks are pencil-thick."
      },
      {
        "name": "Turmeric (Haldi)",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The heavy monsoon is ideal for its growth.",
        "harvestTime": "Harvest rhizomes in winter."
      },
      {
        "name": "Curry Leaves (Kadi Patta)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Flourishes in the coastal climate.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "saharanpur",
    "name": "Saharanpur",
    "climate": "Humid subtropical",
    "temperature": "7°C to 41°C",
    "rainfall": "1000 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Alluvial soil",
        "specialInstructions": "Grows best in the cool winter.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Goes dormant in winter frost.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Mustard (Sarson)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Loamy soil",
        "specialInstructions": "Grows well in the fertile plains.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "gorakhpur",
    "name": "Gorakhpur",
    "climate": "Humid subtropical",
    "temperature": "9°C to 40°C",
    "rainfall": "1200 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Turmeric",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The high rainfall and fertile soil are excellent for turmeric.",
        "harvestTime": "8-10 months after planting."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Alluvial soil",
        "specialInstructions": "A winter staple.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Thrives in the humid conditions outside of peak summer.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "guntur",
    "name": "Guntur",
    "climate": "Tropical wet and dry",
    "temperature": "20°C to 42°C",
    "rainfall": "900 mm annually",
    "soilType": "Black cotton soil, red loamy",
    "herbs": [
      {
        "name": "Chilli Peppers",
        "growingSeason": "Year-round, main season post-monsoon",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "While a pepper, Guntur is world-famous for it, and it's used as the primary flavoring 'herb' in Andhra cuisine.",
        "harvestTime": "Harvest when peppers reach desired color."
      },
      {
        "name": "Roselle (Gongura)",
        "growingSeason": "Monsoon onwards",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Sandy loam",
        "specialInstructions": "Thrives in the hot climate.",
        "harvestTime": "Leaves in 6-8 weeks."
      },
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "A hardy, low-maintenance choice.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "bikaner",
    "name": "Bikaner",
    "climate": "Hot desert",
    "temperature": "5°C to 46°C",
    "rainfall": "300 mm annually",
    "soilType": "Desert soil, sandy",
    "herbs": [
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round with extreme care",
        "sunlight": "Shade is essential",
        "water": "Frequent watering needed",
        "soil": "Rich potting soil",
        "specialInstructions": "Very challenging. Must be grown in pots in a cool, shaded spot to survive the heat.",
        "harvestTime": "Harvest sparingly."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter only",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Sandy, well-draining soil",
        "specialInstructions": "Can only be grown during the short, mild winter.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter only",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Sandy soil",
        "specialInstructions": "A popular winter green that can handle the soil type.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "amravati",
    "name": "Amravati",
    "climate": "Tropical wet and dry",
    "temperature": "15°C to 45°C",
    "rainfall": "870 mm annually",
    "soilType": "Black cotton soil",
    "herbs": [
      {
        "name": "Coriander (Kothimbir)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Black soil",
        "specialInstructions": "Best grown in the cooler season.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-drained soil",
        "specialInstructions": "Grows quickly in winter.",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Dill (Shepu)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-drained soil",
        "specialInstructions": "A common leafy green used in local cuisine.",
        "harvestTime": "Leaves as needed."
      }
    ]
  },
  {
    "id": "noida",
    "name": "Noida",
    "climate": "Humid subtropical and semi-arid",
    "temperature": "7°C to 45°C",
    "rainfall": "750 mm annually",
    "soilType": "Alluvial, sandy loam",
    "herbs": [
      {
        "name": "Basil",
        "growingSeason": "Summer and Monsoon",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining potting mix",
        "specialInstructions": "Perfect for urban container gardening.",
        "harvestTime": "Harvest leaves regularly."
      },
      {
        "name": "Rosemary",
        "growingSeason": "Year-round with care",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Sandy, well-draining soil",
        "specialInstructions": "Protect from heavy monsoon rains. Excellent drainage is vital.",
        "harvestTime": "Harvest sprigs as needed."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Easy to grow in small pots during winter.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "jamshedpur",
    "name": "Jamshedpur",
    "climate": "Tropical wet and dry",
    "temperature": "12°C to 42°C",
    "rainfall": "1400 mm annually",
    "soilType": "Red and lateritic",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the warm, rainy climate.",
        "harvestTime": "Harvest stalks when ready."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "Grows well here.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Ginger",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, loose soil",
        "specialInstructions": "The climate is favorable for ginger cultivation.",
        "harvestTime": "8-9 months after planting."
      }
    ]
  },
  {
    "id": "bhilai",
    "name": "Bhilai",
    "climate": "Tropical wet and dry",
    "temperature": "15°C to 45°C",
    "rainfall": "1300 mm annually",
    "soilType": "Red and yellow soils",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows well in the region, similar to Raipur.",
        "harvestTime": "Harvest stalks when ready."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "Can handle the heat with adequate water.",
        "harvestTime": "Harvest leaves as needed."
      },
      {
        "name": "Roselle (Ambaadi)",
        "growingSeason": "Monsoon onwards",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "The sour leaves are used in local cuisine.",
        "harvestTime": "Leaves in 6-8 weeks."
      }
    ]
  },
  {
    "id": "cuttack",
    "name": "Cuttack",
    "climate": "Tropical savanna",
    "temperature": "15°C to 40°C",
    "rainfall": "1500 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the warm, humid climate.",
        "harvestTime": "Harvest stalks when ready."
      },
      {
        "name": "Turmeric",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The climate is very suitable for growing turmeric.",
        "harvestTime": "8-10 months after planting."
      },
      {
        "name": "Coriander",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Keep moist",
        "soil": "Alluvial soil",
        "specialInstructions": "Best grown in the cooler, drier winter months.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "kochi",
    "name": "Kochi (Cochin)",
    "climate": "Tropical monsoon",
    "temperature": "23°C to 33°C",
    "rainfall": "3000 mm annually",
    "soilType": "Coastal alluvial, lateritic",
    "herbs": [
      {
        "name": "Black Pepper",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Loves high rainfall and humidity",
        "soil": "Well-draining, humus-rich soil",
        "specialInstructions": "A vine native to this region. The 'king of spices' thrives here. Needs support to climb.",
        "harvestTime": "Berries are harvested when they start to turn red."
      },
      {
        "name": "Ginger",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, loamy soil",
        "specialInstructions": "The high rainfall is perfect for growing ginger.",
        "harvestTime": "8-9 months after planting."
      },
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun to partial shade",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "An essential part of Kerala cuisine.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "uttar-pradesh--ghaziabad",
    "name": "Uttar Pradesh - Ghaziabad",
    "climate": "Humid subtropical and semi-arid",
    "temperature": "7°C to 45°C",
    "rainfall": "760 mm annually",
    "soilType": "Alluvial, sandy loam",
    "herbs": [
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter (October to February)",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-drained loamy soil",
        "specialInstructions": "A popular winter green.",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Sow seeds every few weeks for a continuous supply through winter.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "May die back in winter frosts but regrows in spring.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "salem-tamil-nadu",
    "name": "Salem, Tamil Nadu",
    "climate": "Hot semi-arid",
    "temperature": "20°C to 38°C",
    "rainfall": "1030 mm annually",
    "soilType": "Red loamy, black soil",
    "herbs": [
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows very well in this region.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Turmeric",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The region is suitable for turmeric cultivation.",
        "harvestTime": "8-10 months after planting."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round with care",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Needs protection from the peak afternoon sun.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "bhavnagar",
    "name": "Bhavnagar",
    "climate": "Hot semi-arid",
    "temperature": "15°C to 42°C",
    "rainfall": "700 mm annually",
    "soilType": "Black cotton soil, coastal alluvial",
    "herbs": [
      {
        "name": "Cumin (Jeera)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Sandy loam",
        "specialInstructions": "Grows well in the arid climate of the region.",
        "harvestTime": "Seeds in 3-4 months."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Black soil",
        "specialInstructions": "Grown for leaves (methi ni bhaji).",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Must be grown in winter to avoid bolting.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "jammu",
    "name": "Jammu",
    "climate": "Humid subtropical",
    "temperature": "7°C to 42°C",
    "rainfall": "1200 mm annually",
    "soilType": "Alluvial",
    "herbs": [
      {
        "name": "Basil",
        "growingSeason": "Summer and Monsoon",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the hot summers.",
        "harvestTime": "Harvest leaves regularly."
      },
      {
        "name": "Anardana (Pomegranate)",
        "growingSeason": "Summer",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Well-draining soil",
        "specialInstructions": "While a fruit, the dried seeds (anardana) are a key souring agent and spice in Dogri cuisine. The region is known for it.",
        "harvestTime": "Fruits ripen in summer."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Spring to autumn",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Essential for chutneys.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "siliguri",
    "name": "Siliguri",
    "climate": "Humid subtropical",
    "temperature": "10°C to 35°C",
    "rainfall": "3300 mm annually",
    "soilType": "Alluvial, sandy loam (Terai)",
    "herbs": [
      {
        "name": "Ginger",
        "growingSeason": "Spring planting",
        "sunlight": "Partial shade",
        "water": "Loves high rainfall",
        "soil": "Rich, loamy soil",
        "specialInstructions": "The Himalayan foothills climate is perfect for ginger.",
        "harvestTime": "8-9 months after planting."
      },
      {
        "name": "Turmeric",
        "growingSeason": "Spring planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows well in the rainy season.",
        "harvestTime": "8-10 months after planting."
      },
      {
        "name": "Coriander",
        "growingSeason": "Post-monsoon and winter",
        "sunlight": "Full sun",
        "water": "Keep moist",
        "soil": "Alluvial soil",
        "specialInstructions": "Best grown when the heavy rains subside.",
        "harvestTime": "Leaves in 4-6 weeks."
      }
    ]
  },
  {
    "id": "jamnagar",
    "name": "Jamnagar",
    "climate": "Hot semi-arid",
    "temperature": "15°C to 40°C",
    "rainfall": "550 mm annually",
    "soilType": "Coastal alluvial, black soil",
    "herbs": [
      {
        "name": "Cumin (Jeera)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Sandy loam",
        "specialInstructions": "Grows well in the arid climate of Saurashtra.",
        "harvestTime": "Seeds in 3-4 months."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "A key winter crop.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Garlic",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The region is known for garlic cultivation.",
        "harvestTime": "Harvest bulbs when tops yellow."
      }
    ]
  },
  {
    "id": "thiruvananthapuram",
    "name": "Thiruvananthapuram",
    "climate": "Tropical savanna",
    "temperature": "23°C to 33°C",
    "rainfall": "1800 mm annually",
    "soilType": "Lateritic, coastal alluvial",
    "herbs": [
      {
        "name": "Black Pepper",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Loves high humidity and rainfall",
        "soil": "Well-draining, rich soil",
        "specialInstructions": "A native vine that thrives in the Kerala climate.",
        "harvestTime": "Harvest berries when they begin to turn red."
      },
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "A staple in every household garden.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Ginger",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, loamy soil",
        "specialInstructions": "The rainy season is ideal for its growth.",
        "harvestTime": "8-9 months after planting."
      }
    ]
  },
  {
    "id": "guntur-andhra-pradesh",
    "name": "Guntur, Andhra Pradesh",
    "climate": "Tropical wet and dry",
    "temperature": "20°C to 42°C",
    "rainfall": "900 mm annually",
    "soilType": "Black cotton soil, red loamy",
    "herbs": [
      {
        "name": "Chilli Peppers",
        "growingSeason": "Year-round, main season post-monsoon",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Guntur is world-famous for its chillies, the primary flavoring 'herb' in Andhra cuisine.",
        "harvestTime": "Harvest when peppers reach desired color."
      },
      {
        "name": "Roselle (Gongura)",
        "growingSeason": "Monsoon onwards",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Sandy loam",
        "specialInstructions": "Thrives in the hot climate.",
        "harvestTime": "Leaves in 6-8 weeks."
      },
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "A hardy, low-maintenance choice.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "bhubaneswar-odisha",
    "name": "Bhubaneswar, Odisha",
    "climate": "Tropical savanna",
    "temperature": "15°C to 40°C",
    "rainfall": "1550 mm annually",
    "soilType": "Lateritic",
    "herbs": [
      {
        "name": "Lemongrass",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining soil",
        "specialInstructions": "Grows very well in the warm, humid climate.",
        "harvestTime": "Harvest stalks when ready."
      },
      {
        "name": "Turmeric",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "The climate is very conducive to growing turmeric.",
        "harvestTime": "8-10 months after planting."
      },
      {
        "name": "Indian Borage (Ajwain)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the humidity.",
        "harvestTime": "Harvest leaves as needed."
      }
    ]
  },
  {
    "id": "mangalore",
    "name": "Mangalore",
    "climate": "Tropical monsoon",
    "temperature": "23°C to 34°C",
    "rainfall": "3800 mm annually",
    "soilType": "Lateritic",
    "herbs": [
      {
        "name": "Black Pepper",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Loves extreme rainfall and humidity",
        "soil": "Well-draining, rich soil",
        "specialInstructions": "Thrives in the coastal Karnataka climate. Needs support.",
        "harvestTime": "Harvest berries as they ripen."
      },
      {
        "name": "Indian Borage (Sambarballi)",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "Known locally as 'sambarballi' and used in home remedies. Grows easily.",
        "harvestTime": "Harvest fleshy leaves as needed."
      },
      {
        "name": "Turmeric",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Lateritic soil",
        "specialInstructions": "The heavy monsoon season is perfect for its cultivation.",
        "harvestTime": "Harvest rhizomes in winter."
      }
    ]
  },
  {
    "id": "kolhapur",
    "name": "Kolhapur",
    "climate": "Tropical savanna (altitude moderated)",
    "temperature": "15°C to 38°C",
    "rainfall": "1050 mm annually",
    "soilType": "Black cotton soil, lateritic",
    "herbs": [
      {
        "name": "Coriander (Kothimbir)",
        "growingSeason": "Year-round, best in cooler months",
        "sunlight": "Full sun to partial shade",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Essential for the famous Kolhapuri cuisine.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Garlic",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Rich, well-draining soil",
        "specialInstructions": "A key ingredient in Kolhapuri masalas.",
        "harvestTime": "Harvest bulbs when tops yellow."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Black soil",
        "specialInstructions": "Grows well in the pleasant winter.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "vellore",
    "name": "Vellore",
    "climate": "Hot semi-arid",
    "temperature": "18°C to 40°C",
    "rainfall": "1000 mm annually",
    "soilType": "Red loamy",
    "herbs": [
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Well-draining soil",
        "specialInstructions": "Thrives in the intense heat.",
        "harvestTime": "Harvest as needed."
      },
      {
        "name": "Holy Basil (Tulsi)",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-draining loam",
        "specialInstructions": "Needs adequate water to withstand the summer heat.",
        "harvestTime": "Harvest leaves regularly."
      },
      {
        "name": "Mint (Pudina)",
        "growingSeason": "Year-round with care",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich soil",
        "specialInstructions": "Must be protected from the harsh afternoon sun.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "udaipur",
    "name": "Udaipur",
    "climate": "Hot semi-arid",
    "temperature": "11°C to 40°C",
    "rainfall": "670 mm annually",
    "soilType": "Red and yellow soils, clay loam",
    "herbs": [
      {
        "name": "Rosemary",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Well-draining, rocky soil",
        "specialInstructions": "The Aravalli hills' climate is surprisingly good for Mediterranean herbs.",
        "harvestTime": "Harvest sprigs as needed."
      },
      {
        "name": "Coriander (Dhania)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Regular watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Grows well in the pleasant winter.",
        "harvestTime": "Leaves in 4-6 weeks."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Loamy soil",
        "specialInstructions": "A popular winter green.",
        "harvestTime": "Leaves in 3-4 weeks."
      }
    ]
  },
  {
    "id": "malappuram",
    "name": "Malappuram",
    "climate": "Tropical monsoon",
    "temperature": "22°C to 34°C",
    "rainfall": "2900 mm annually",
    "soilType": "Lateritic",
    "herbs": [
      {
        "name": "Black Pepper",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Loves high rainfall",
        "soil": "Well-draining, rich soil",
        "specialInstructions": "Thrives in the Kerala climate. Needs a tree or post to climb.",
        "harvestTime": "Harvest berries as they ripen."
      },
      {
        "name": "Ginger",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, loamy soil",
        "specialInstructions": "The heavy rains are ideal for cultivation.",
        "harvestTime": "8-9 months after planting."
      },
      {
        "name": "Curry Leaves",
        "growingSeason": "Year-round",
        "sunlight": "Full sun",
        "water": "Moderate",
        "soil": "Well-draining soil",
        "specialInstructions": "A staple in every local kitchen.",
        "harvestTime": "Harvest as needed."
      }
    ]
  },
  {
    "id": "sri-ganganagar",
    "name": "Sri Ganganagar",
    "climate": "Hot desert",
    "temperature": "4°C to 45°C",
    "rainfall": "250 mm annually",
    "soilType": "Desert soil, alluvial (irrigated)",
    "herbs": [
      {
        "name": "Cumin (Jeera)",
        "growingSeason": "Winter",
        "sunlight": "Full sun",
        "water": "Drought-tolerant",
        "soil": "Sandy soil",
        "specialInstructions": "Perfect for the arid climate, though it benefits from canal irrigation.",
        "harvestTime": "Seeds in 3-4 months."
      },
      {
        "name": "Fenugreek (Methi)",
        "growingSeason": "Winter only",
        "sunlight": "Full sun",
        "water": "Moderate, regular watering",
        "soil": "Sandy soil",
        "specialInstructions": "Grown as a cash crop in winter under irrigation.",
        "harvestTime": "Leaves in 3-4 weeks."
      },
      {
        "name": "Dill (Suva)",
        "growingSeason": "Winter only",
        "sunlight": "Full sun",
        "water": "Moderate watering",
        "soil": "Well-drained soil",
        "specialInstructions": "Another winter crop that does well with irrigation.",
        "harvestTime": "Leaves and seeds as needed."
      }
    ]
  },
  {
    "id": "kannur",
    "name": "Kannur",
    "climate": "Tropical monsoon",
    "temperature": "23°C to 33°C",
    "rainfall": "3400 mm annually",
    "soilType": "Lateritic, coastal alluvial",
    "herbs": [
      {
        "name": "Black Pepper",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "Loves extreme rainfall",
        "soil": "Well-draining, rich soil",
        "specialInstructions": "The Malabar coast is the native home of pepper. It thrives here.",
        "harvestTime": "Harvest berries as they ripen."
      },
      {
        "name": "Turmeric",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Lateritic soil",
        "specialInstructions": "The heavy monsoon is ideal for cultivation.",
        "harvestTime": "Harvest rhizomes in winter."
      },
      {
        "name": "Ginger",
        "growingSeason": "Monsoon planting",
        "sunlight": "Partial shade",
        "water": "Keep soil moist",
        "soil": "Rich, loamy soil",
        "specialInstructions": "Another spice that excels in this climate.",
        "harvestTime": "8-9 months after planting."
      }
    ]
  },
  {
    "id": "kollam",
    "name": "Kollam",
    "climate": "Tropical monsoon",
    "temperature": "23°C to 33°C",
    "rainfall": "2800 mm annually",
    "soilType": "Lateritic, coastal alluvial",
    "herbs": [
      {
        "name": "Clove",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "High rainfall and humidity",
        "soil": "Rich, loamy soil",
        "specialInstructions": "A tropical tree that grows well in the Western Ghats region. The harvested 'herb' is the dried flower bud.",
        "harvestTime": "Buds are harvested when they turn pink."
      },
      {
        "name": "Nutmeg",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "High rainfall",
        "soil": "Well-draining lateritic soil",
        "specialInstructions": "Another spice tree that thrives in Kerala's climate.",
        "harvestTime": "Fruits are harvested when they split open."
      },
      {
        "name": "Black Pepper",
        "growingSeason": "Year-round",
        "sunlight": "Partial shade",
        "water": "High rainfall",
        "soil": "Well-draining, rich soil",
        "specialInstructions": "The climate is perfect for this native vine.",
        "harvestTime": "Harvest berries as they ripen."
      }
    ]
  }

    
];