import React from 'react';
import { MapPin, Clock, Utensils, Hotel, Car, Cloud, Phone, AlertCircle, Download, Share2 } from 'lucide-react';

const ItineraryPage = () => {
  const itinerary = {
    destination: "Rajasthan",
    duration: 10,
    travelers: 4,
    budget: 50000,
    startDate: "2025-12-15",
    weather: { temp: "28°C", condition: "Sunny" },
    days: [
      {
        day: 1,
        title: "Arrival in Jaipur - The Pink City",
        activities: [
          { time: "10:00 AM", activity: "Arrive at Jaipur International Airport", icon: <Car /> },
          { time: "12:00 PM", activity: "Check-in at Hotel Samode Haveli", icon: <Hotel /> },
          { time: "2:00 PM", activity: "Lunch at Laxmi Mishtan Bhandar", icon: <Utensils /> },
          { time: "4:00 PM", activity: "Visit City Palace and Jantar Mantar", icon: <MapPin /> },
          { time: "7:00 PM", activity: "Dinner at Chokhi Dhani Village", icon: <Utensils /> }
        ]
      },
      {
        day: 2,
        title: "Jaipur Sightseeing",
        activities: [
          { time: "7:00 AM", activity: "Early morning visit to Amber Fort", icon: <MapPin /> },
          { time: "11:00 AM", activity: "Photo stop at Hawa Mahal", icon: <MapPin /> },
          { time: "1:00 PM", activity: "Lunch at Rajasthani Restaurant", icon: <Utensils /> },
          { time: "3:00 PM", activity: "Shopping at Johari Bazaar", icon: <MapPin /> },
          { time: "6:00 PM", activity: "Sunset at Nahargarh Fort", icon: <MapPin /> }
        ]
      },
      {
        day: 3,
        title: "Jaipur to Jodhpur",
        activities: [
          { time: "8:00 AM", activity: "Check-out and drive to Jodhpur (5 hours)", icon: <Car /> },
          { time: "1:00 PM", activity: "Lunch en route", icon: <Utensils /> },
          { time: "3:00 PM", activity: "Check-in at Haveli Guest House", icon: <Hotel /> },
          { time: "5:00 PM", activity: "Visit Mehrangarh Fort", icon: <MapPin /> },
          { time: "7:00 PM", activity: "Explore Clock Tower Market", icon: <MapPin /> }
        ]
      }
    ]
  };

  const accommodations = [
    { name: "Hotel Samode Haveli, Jaipur", price: "₹8,000/night", rating: "4.5★" },
    { name: "Haveli Guest House, Jodhpur", price: "₹6,000/night", rating: "4.3★" },
    { name: "Lake Palace View, Udaipur", price: "₹10,000/night", rating: "4.7★" }
  ];

  const restaurants = [
    { name: "Laxmi Mishtan Bhandar", cuisine: "Traditional Rajasthani", price: "₹₹" },
    { name: "Chokhi Dhani", cuisine: "Cultural Dining", price: "₹₹₹" },
    { name: "Indique Restaurant", cuisine: "Multi-cuisine", price: "₹₹" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-xl p-8 text-white mb-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">Your Trip to {itinerary.destination}</h1>
              <p className="text-blue-100">
                {itinerary.duration} Days • {itinerary.travelers} Travelers • ₹{itinerary.budget.toLocaleString()}
              </p>
            </div>
            <div className="flex gap-3">
              <button className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-all flex items-center">
                <Download size={18} className="mr-2" />
                Download
              </button>
              <button className="bg-white text-purple-600 px-4 py-2 rounded-lg font-semibold hover:bg-purple-50 transition-all flex items-center">
                <Share2 size={18} className="mr-2" />
                Share
              </button>
            </div>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <Clock className="mb-2" size={24} />
              <p className="text-sm">Start Date</p>
              <p className="font-semibold">{itinerary.startDate}</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <Cloud className="mb-2" size={24} />
              <p className="text-sm">Weather</p>
              <p className="font-semibold">{itinerary.weather.temp} • {itinerary.weather.condition}</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <Phone className="mb-2" size={24} />
              <p className="text-sm">Emergency</p>
              <p className="font-semibold">100 / 112</p>
            </div>
            <div className="bg-white bg-opacity-20 rounded-lg p-4">
              <AlertCircle className="mb-2" size={24} />
              <p className="text-sm">Status</p>
              <p className="font-semibold text-green-300">All Clear ✓</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Itinerary */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Day-by-Day Itinerary</h2>
            
            {itinerary.days.map((day) => (
              <div key={day.day} className="bg-white rounded-xl shadow-md p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold mr-4">
                    {day.day}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800">{day.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {day.activities.map((activity, idx) => (
                    <div key={idx} className="flex items-start pl-6 border-l-2 border-blue-200">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-4 text-blue-600">
                        {activity.icon}
                      </div>
                      <div className="flex-grow">
                        <p className="text-sm text-gray-500 font-medium">{activity.time}</p>
                        <p className="text-gray-800">{activity.activity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            {/* Load More Days */}
            <div className="text-center">
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all">
                View All {itinerary.duration} Days
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Accommodations */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <Hotel className="mr-2 text-purple-600" size={24} />
                Accommodations
              </h3>
              <div className="space-y-4">
                {accommodations.map((hotel, idx) => (
                  <div key={idx} className="border-b border-gray-200 pb-4 last:border-0">
                    <p className="font-semibold text-gray-800">{hotel.name}</p>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-sm text-gray-600">{hotel.price}</p>
                      <p className="text-sm text-yellow-600">{hotel.rating}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition-all">
                Book Hotels
              </button>
            </div>

            {/* Restaurants */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <Utensils className="mr-2 text-green-600" size={24} />
                Recommended Dining
              </h3>
              <div className="space-y-4">
                {restaurants.map((restaurant, idx) => (
                  <div key={idx} className="border-b border-gray-200 pb-4 last:border-0">
                    <p className="font-semibold text-gray-800">{restaurant.name}</p>
                    <div className="flex justify-between items-center mt-1">
                      <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                      <p className="text-sm text-green-600">{restaurant.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety Tips */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                <AlertCircle className="mr-2 text-yellow-600" size={20} />
                Safety Tips
              </h3>
              <ul className="text-sm text-gray-700 space-y-2">
                <li>• Keep emergency numbers saved</li>
                <li>• Stay hydrated in hot weather</li>
                <li>• Respect local customs and dress modestly</li>
                <li>• Use registered taxis and ride-sharing apps</li>
                <li>• Keep copies of important documents</li>
              </ul>
            </div>

            {/* Real-time Updates */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                <Cloud className="mr-2 text-blue-600" size={20} />
                Live Updates
              </h3>
              <p className="text-sm text-gray-700 mb-2">
                ✅ All attractions are open
              </p>
              <p className="text-sm text-gray-700 mb-2">
                ✅ No traffic delays reported
              </p>
              <p className="text-sm text-gray-700">
                ✅ Weather conditions favorable
              </p>
              <p className="text-xs text-gray-500 mt-3">Last updated: 2 minutes ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryPage;
