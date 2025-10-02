import React from 'react';
import { CheckCircle } from 'lucide-react';

const FeatureCard = ({ title, description, items }) => (
  <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
    <h2 className="text-2xl font-bold text-gray-800 mb-4">{title}</h2>
    <p className="text-gray-600 mb-6">{description}</p>
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-start">
          <CheckCircle className="text-green-500 mr-3 flex-shrink-0 mt-1" size={20} />
          <span className="text-gray-700">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            About TravelAI Platform
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            An AI-powered travel planning platform designed to create personalized itineraries 
            for tourists visiting India, powered by cutting-edge technology.
          </p>
        </div>

        {/* Technical Stack */}
        <FeatureCard
          title="🛠️ Technology Stack"
          description="Built with modern, scalable technologies"
          items={[
            "React.js 19.1.1 - Component-based UI framework",
            "Tailwind CSS 3.4.18 - Utility-first CSS framework",
            "React Router DOM - Client-side routing",
            "Lucide React - Beautiful icon library",
            "Vite - Lightning-fast build tool",
            "OpenAI GPT-4 API (Integration ready) - AI itinerary generation",
            "Google Maps API (Integration ready) - Location and route services"
          ]}
        />

        {/* Core Features */}
        <FeatureCard
          title="✨ Core Features"
          description="Comprehensive travel planning capabilities"
          items={[
            "AI-powered personalized itinerary generation based on user preferences",
            "Smart route optimization using Google Maps integration",
            "Real-time updates on weather, traffic, and local events (60-second sync)",
            "Dynamic re-planning for unexpected delays and changes",
            "Detailed day-by-day schedules with timing and activities",
            "Hotel and accommodation recommendations with booking",
            "Restaurant suggestions featuring local cuisine",
            "Transportation details and route information",
            "Safety guidance and emergency contact information",
            "Multilingual support for international travelers",
            "Budget optimization and cost breakdown"
          ]}
        />

        {/* User Experience */}
        <FeatureCard
          title="🎯 User Experience"
          description="Designed with travelers in mind"
          items={[
            "Intuitive form-based trip planning interface",
            "Multiple travel styles: Budget, Comfort, and Luxury",
            "Interest-based recommendations (Culture, Adventure, Food, Nature, Spiritual, Beaches)",
            "Responsive design for desktop, tablet, and mobile devices",
            "Visual timeline with activity scheduling",
            "Quick-access emergency information",
            "Downloadable and shareable itineraries",
            "Clean, modern UI with smooth animations"
          ]}
        />

        {/* API Integrations */}
        <FeatureCard
          title="🔌 API Integrations (Planned)"
          description="Seamless third-party service connections"
          items={[
            "OpenAI GPT-4 - Intelligent travel recommendations",
            "Google Maps API - Location services and navigation",
            "Flight Booking API - Real-time flight search and booking",
            "Hotel Booking API - Accommodation reservations",
            "Activities API - Tours and experiences booking",
            "Weather API - Live weather forecasts",
            "Currency Exchange API - Real-time exchange rates"
          ]}
        />

        {/* Database Architecture */}
        <FeatureCard
          title="💾 Database Architecture (Planned)"
          description="Efficient data storage and retrieval"
          items={[
            "MongoDB - Travel data, destinations, and itineraries",
            "PostgreSQL - User profiles and authentication",
            "Redis - Caching for real-time updates",
            "Cloud storage - Media and document storage"
          ]}
        />

        {/* Performance Metrics */}
        <FeatureCard
          title="⚡ Performance Requirements"
          description="Fast and reliable service"
          items={[
            "Itinerary generation: Maximum 2 minutes for 7-day trips",
            "Real-time updates: Sync within 60 seconds",
            "Page load time: Under 2 seconds",
            "Mobile-first responsive design",
            "Optimized images and assets",
            "Progressive Web App (PWA) capabilities"
          ]}
        />

        {/* Example Use Case */}
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📝 Example Query</h2>
          <div className="bg-white rounded-lg p-6 border-l-4 border-blue-600">
            <p className="text-lg text-gray-700 italic mb-4">
              "Plan a 10-day cultural trip to Rajasthan for a family of four under a budget of ₹50,000"
            </p>
            <p className="text-gray-600">
              <strong>System Response:</strong> The AI analyzes this query and generates:
            </p>
            <ul className="mt-4 space-y-2 text-gray-700">
              <li>✓ 10-day detailed itinerary covering Jaipur, Jodhpur, and Udaipur</li>
              <li>✓ Family-friendly activities and cultural experiences</li>
              <li>✓ Budget-optimized hotel and dining recommendations</li>
              <li>✓ Transportation with route optimization</li>
              <li>✓ Cost breakdown staying within ₹50,000 budget</li>
            </ul>
          </div>
        </div>

        {/* Tool Restrictions */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">⚠️ Tool Restrictions & Compliance</h2>
          <p className="text-gray-600 mb-4">As per competition guidelines:</p>
          <ul className="space-y-2 text-gray-700">
            <li>✓ OpenAI GPT-4 for travel recommendations and itinerary planning</li>
            <li>✓ Google Maps API for location services and route optimization</li>
            <li>✓ React.js for web interface (React Native for mobile)</li>
            <li>✓ MongoDB for travel data and PostgreSQL for user profiles</li>
            <li>✓ Integration limited to 3 travel APIs (flights, hotels, activities)</li>
            <li>✓ Itinerary generation time: maximum 2 minutes for 7-day trips</li>
            <li>✓ Real-time travel updates must sync within 60 seconds</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
