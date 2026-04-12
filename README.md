## Vatika - Nature's Pharmacy

Vatika is a comprehensive herbal medicine website that provides detailed information about medicinal herbs, natural remedies for common health issues, and personalized planting guides. The name "Vatika" comes from Sanskrit, meaning a garden or grove - a place where nature's healing powers flourish.

##  Key Features

- Herb Directory: Browse 20+ medicinal herbs with detailed information including botanical names, habitats, medicinal uses, preparation methods, and precautions
- Remedy Finder: Search natural remedies for common health issues like headaches, coughs, indigestion, and more
- Planting Guide: Get customized herb growing advice based on your location and climate
- AI-Powered Search: Integration with Google Gemini for intelligent herb, remedy, and planting responses
- Interactive Design: Modern, responsive interface with smooth animations and mobile support
- Educational Content: Scientifically-backed information about herbal medicine and traditional healing practices

## Struncture

vatika/
│
│   ├──  index.html
│   ├──  README.md
│   ├──  requirements.txt
│   └──  LICENSE
│   └──  about.html
|   └──  ai-herbalist.html
|   └──  disclaimer.html
|   └──  herb_detail.html
|   └──  plantguide.html
|   └──  remedies.html
├──  css/
│  ├── style.css
│
├──  js/
│   ├──  ai-herbalist.js
│   ├──  herbData.js
│   ├──  locationData.js
│   ├──  ml-search.js
│   └──  remedyData.js
|   └──  main.js
│
├──  images/
│ 
|──  api/
|    ├──  groq-integration.md
|    ├──  rate-limits.md
|    ├──  error-handling.md
|    
|── package-lock.json
|── package.json
|── server.js
|── server-enhanced.js
|── .env.example

## Setup

1. Install dependencies:
   `npm install`
2. Create a `.env` file from `.env.example`
3. Add one of these variables with your real Gemini key:
   `GEMINI_API_KEY`
   `GOOGLE_API_KEY`
   `GOOGLE_GENERATIVE_AI_API_KEY`
4. Start the app:
   `npm start`

The site and API will run on `http://localhost:3000`, and the AI page is available at `http://localhost:3000/ai-herbalist.html`.

## Deploy

Recommended: Render

1. Push this project to GitHub.
2. Create a new Web Service on Render and connect the repo.
3. Render will detect `render.yaml` automatically.
4. Add environment variable:
   `GEMINI_API_KEY=your_real_key`
5. Deploy.


Live: https://ai-herbalist.onrender.com/


Render settings used by this project:
- Build command: `npm install`
- Start command: `npm start`
- Runtime: `Node`

Important:
- Do not commit your real `.env` file.
- `.env.example` should only contain placeholders.
- If a real Gemini key was ever committed anywhere, rotate it before deploying.


![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
![alt text](image-3.png)
