import React from 'react';
import { AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';

const ProblemStatementPage = () => {
  const [isExpanded, setIsExpanded] = React.useState(true);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Level 2 - Skillathon Gen AI problem statement selection
        </h1>

        {/* Alert Banner */}
        <div className="bg-blue-100 border-l-4 border-blue-500 p-4 mb-6 rounded-r-lg">
          <div className="flex items-center">
            <AlertCircle className="text-blue-500 mr-3 flex-shrink-0" size={24} />
            <p className="text-blue-800 text-sm">
              <span className="font-semibold">Attention participants!</span> Level 2 - Skillathon Gen AI problem statement selection submission open on{' '}
              <span className="font-semibold">25 Sep 2025, 01:00:00 PM</span> and close on{' '}
              <span className="font-semibold">30 Sep 2025, 05:00:00 PM</span>.
            </p>
          </div>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* Card Header */}
          <div className="border-b border-gray-200 p-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  Tourism - Personalized Travel Planner
                </h2>
                <p className="text-sm text-gray-500">3/4 Enrolled</p>
              </div>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <span className="text-sm font-medium text-gray-700">Enrolled</span>
                {isExpanded ? (
                  <ChevronUp size={20} className="text-gray-600" />
                ) : (
                  <ChevronDown size={20} className="text-gray-600" />
                )}
              </button>
            </div>
          </div>

          {/* Card Content */}
          {isExpanded && (
            <div className="p-6">
              {/* Problem Description Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Problem Description</h3>
                <p className="text-gray-600 leading-relaxed text-justify">
                  Create an AI-powered travel planning platform that generates customized itineraries for tourists visiting India, 
                  considering their interests, budget, travel duration, and cultural preferences. The system should recommend 
                  destinations, local attractions, and experiences based on user profiles and travel goals. It must provide 
                  real-time updates on travel conditions, local events, and weather, and offer dynamic re-planning options in 
                  case of unexpected delays. The AI should generate detailed itineraries with information on transportation, 
                  accommodation, and local dining options. Integration with booking platforms for flights, hotels, and activities 
                  is essential for a seamless user experience. The platform should also provide safety guidance and emergency 
                  contact information for travelers, along with multilingual support for international visitors. The solution 
                  must handle complex queries like 'plan a 10-day cultural trip to Rajasthan for a family of four under a budget 
                  of ₹50,000'.
                </p>
              </div>

              {/* Tool Restrictions Section */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Tool Restrictions:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-gray-500 mr-2">-</span>
                    <span className="text-gray-600">OpenAI GPT-4 for travel recommendations and itinerary planning</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-500 mr-2">-</span>
                    <span className="text-gray-600">Google Maps API for location services and route optimization</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-500 mr-2">-</span>
                    <span className="text-gray-600">React.js for web interface and React Native for mobile app</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-500 mr-2">-</span>
                    <span className="text-gray-600">MongoDB for travel data and PostgreSQL for user profiles</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-500 mr-2">-</span>
                    <span className="text-gray-600">Integration limited to 3 travel APIs (flights, hotels, activities)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-500 mr-2">-</span>
                    <span className="text-gray-600">Itinerary generation time: maximum 2 minutes for 7-day trips</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-gray-500 mr-2">-</span>
                    <span className="text-gray-600">Real-time travel updates must sync within 60 seconds</span>
                  </li>
                </ul>
              </div>

              {/* Problem Selected Banner */}
              <div className="mb-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-700 font-semibold text-center">Problem Selected!</p>
                </div>
              </div>

              {/* Timeline Reference */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-700 text-center">
                  Please refer to the <span className="font-semibold underline cursor-pointer hover:text-blue-800">Timeline</span> for the next steps.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProblemStatementPage;
