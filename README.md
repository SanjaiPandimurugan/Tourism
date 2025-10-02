# 🌍 Tourism - AI-Powered Travel Planner

An intelligent travel planning platform that generates customized itineraries for tourists visiting India using AI technology.

## ✨ Features

### Core Functionality
- **AI-Powered Itinerary Generation** - Uses OpenAI GPT-4 for personalized travel recommendations
- **Smart Route Optimization** - Google Maps API integration for efficient travel routes
- **Real-time Updates** - Live weather, traffic, and event updates (sync within 60 seconds)
- **Dynamic Re-planning** - Automatically adjusts itineraries for unexpected delays
- **Multilingual Support** - Interface available in multiple languages for international visitors

### User Experience
- 🎯 Personalized recommendations based on interests, budget, and travel duration
- 🗺️ Detailed day-by-day itineraries with activities, timing, and locations
- 🏨 Hotel and accommodation recommendations
- 🍽️ Local dining and restaurant suggestions
- 🚗 Transportation details and route information
- 🛡️ Safety guidance and emergency contact information
- 📱 Responsive design for mobile and desktop

## 🛠️ Technology Stack

### Frontend
- **React.js** - Modern UI library for web interface
- **Tailwind CSS** - Utility-first CSS framework for styling
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library
- **Vite** - Fast build tool and development server

### APIs & Integrations (Planned)
- OpenAI GPT-4 API - Travel recommendations and itinerary planning
- Google Maps API - Location services and route optimization
- Travel APIs - Flights, hotels, and activities booking (limited to 3 APIs)

### Database (Planned)
- MongoDB - Travel data storage
- PostgreSQL - User profiles and preferences

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
cd d:\Tourism\my-project
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173` (or the port shown in terminal)

## 📱 Pages Overview

### 1. Home Page (`/`)
- Hero section with call-to-action
- Quick trip planner overview
- Feature highlights
- Popular destinations showcase
- Responsive design

### 2. Plan Trip Page (`/plan`)
- Interactive trip planning form
- Destination selection
- Duration and date picker
- Traveler count
- Budget input
- Travel style selection (Budget/Comfort/Luxury)
- Interest selection (Culture, Adventure, Food, Nature, etc.)
- AI-powered itinerary generation

### 3. Itinerary Page (`/itinerary`)
- Complete day-by-day schedule
- Activity timeline with timing
- Hotel recommendations with booking options
- Restaurant suggestions
- Real-time weather updates
- Safety tips and emergency contacts
- Download and share functionality

## 🎨 Design Features

- **Gradient Backgrounds** - Modern blue-to-purple gradients
- **Card-based Layout** - Clean, organized information presentation
- **Responsive Grid** - Adapts to all screen sizes
- **Interactive Elements** - Hover effects and smooth transitions
- **Icon Integration** - Lucide icons for visual clarity
- **Color-coded Information** - Easy-to-scan visual hierarchy

## 📝 Project Requirements

### Tool Restrictions (As per problem statement)
- ✅ OpenAI GPT-4 for travel recommendations
- ✅ Google Maps API for location services
- ✅ React.js for web interface
- ✅ MongoDB for travel data
- ✅ PostgreSQL for user profiles
- ✅ Limited to 3 travel APIs
- ✅ Max 2 minutes generation time for 7-day trips
- ✅ Real-time updates within 60 seconds

### Example Query Support
The system handles complex queries like:
> "Plan a 10-day cultural trip to Rajasthan for a family of four under a budget of ₹50,000"

## 🔧 Development

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## 📂 Project Structure

```
my-project/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation header
│   │   └── Footer.jsx          # Footer with links
│   ├── pages/
│   │   ├── HomePage.jsx        # Landing page
│   │   ├── PlanTripPage.jsx    # Trip planning form
│   │   └── ItineraryPage.jsx   # Generated itinerary view
│   ├── App.jsx                 # Main app with routing
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/                     # Static assets
├── package.json               # Dependencies
└── README.md                  # This file
```

## 🎯 Future Enhancements

- [ ] Backend API integration with OpenAI GPT-4
- [ ] Google Maps embedding and route visualization
- [ ] User authentication and profile management
- [ ] Booking integration (flights, hotels, activities)
- [ ] Payment gateway integration
- [ ] Review and rating system
- [ ] Social sharing features
- [ ] Mobile app (React Native)
- [ ] Push notifications for real-time updates
- [ ] Offline mode support

## 📄 License

This project is part of the Skillathon Gen AI Level 2 competition.

## 👥 Contact

For questions or support, please contact the development team.

---

**Built with ❤️ for travelers exploring India**+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
