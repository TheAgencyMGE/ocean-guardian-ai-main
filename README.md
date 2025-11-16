# OceanGuardian AI

**Combat Ocean Plastic Pollution with Artificial Intelligence**

OceanGuardian AI is a comprehensive web platform that leverages cutting-edge AI technology to help individuals and communities understand, track, and reduce ocean plastic pollution. Our mission is to make ocean conservation accessible through innovative tools and actionable insights.

## 🌊 Features

### 1. **Debris Classifier**
Upload photos of marine debris and receive instant AI-powered classification with:
- Item identification and categorization
- Environmental impact assessment
- Proper disposal recommendations
- Confidence scoring

Powered by Google Vision API and Google Gemini AI.

### 2. **Interactive Pollution Map**
Explore real-world ocean pollution hotspots on an interactive map featuring:
- Major garbage patches (Great Pacific, Atlantic, Indian Ocean)
- Cleanup initiative locations
- Beach cleanup routes
- Clickable markers with detailed information
- Satellite view powered by Mapbox

### 3. **Impact Calculator**
Calculate your personal plastic footprint and understand your environmental impact:
- Track weekly/monthly plastic consumption
- Annual pollution estimates in kg
- Sea animals affected calculations
- Comparison to average consumption
- Personalized reduction recommendations

### 4. **Alternative Finder**
Discover sustainable alternatives to common plastic products:
- Material composition details
- Environmental benefits comparison
- Cost analysis
- Where to purchase
- Longevity and durability information

### 5. **Ocean Explorer**
Journey through time and space with:
- Interactive timeline of ocean pollution history
- Plastic lifecycle visualization (factory to ocean)
- Educational insights on marine conservation
- Pollution evolution over decades

### 6. **AI Chat Assistant**
Get instant expert advice from OceanGuardian AI:
- Ocean conservation guidance
- Pollution hotspot information
- Sustainable living tips
- Marine ecosystem education
- Contextual conversation history

## 🛠️ Technologies

This project is built with modern web technologies:

- **Frontend Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **UI Components:** shadcn/ui + Radix UI
- **Styling:** Tailwind CSS
- **Mapping:** Mapbox GL JS
- **AI/ML APIs:**
  - Google Gemini API (Gemini 2.5 Flash)
  - Google Vision API
- **State Management:** TanStack Query (React Query)
- **Routing:** React Router
- **Icons:** Lucide React

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ and npm installed ([install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- API Keys for:
  - Google Gemini API
  - Google Vision API
  - Mapbox

### Installation

1. Clone the repository:
```bash
git clone <YOUR_GIT_URL>
cd ocean-guardian-ai-main
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory and add your API keys:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_VISION_API_KEY=your_vision_api_key_here
VITE_MAPBOX_API_KEY=your_mapbox_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to the local development URL (typically `http://localhost:5173`)

## 📝 Available Scripts

- `npm run dev` - Start development server with hot-reload
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🌍 Environmental Impact

OceanGuardian AI helps users:
- Understand the scale of ocean plastic pollution
- Make informed decisions about plastic consumption
- Find practical sustainable alternatives
- Take actionable steps toward ocean conservation
- Connect with global cleanup initiatives

## 📄 License

This project is open source and available for educational and conservation purposes.

## 🤝 Contributing

Contributions are welcome! Whether it's:
- Reporting bugs
- Suggesting new features
- Improving documentation
- Adding new sustainable alternatives data
- Enhancing AI prompts

Feel free to open issues or submit pull requests.

## 🔗 Resources

- [Ocean Conservancy](https://oceanconservancy.org/)
- [The Ocean Cleanup](https://theoceancleanup.com/)
- [Plastic Pollution Coalition](https://www.plasticpollutioncoalition.org/)

---

**Together, we can make a difference for our oceans.** 🌊
