import React, { useState } from 'react';
import { MapPin, Calendar, Users, DollarSign, Heart, Camera, Utensils, Building, Sparkles, ArrowRight, TrendingUp, Mountain, Palmtree, Coffee, Compass } from 'lucide-react';

const PlanTripPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    destination: '',
    duration: '',
    travelers: '',
    budget: '',
    interests: [],
    startDate: '',
    travelStyle: ''
  });

  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState(null);

  const interests = [
    { id: 'culture', label: 'Cultural Heritage', icon: <Building size={24} />, color: 'from-amber-500 to-orange-600' },
    { id: 'adventure', label: 'Adventure', icon: <Mountain size={24} />, color: 'from-emerald-500 to-teal-600' },
    { id: 'food', label: 'Food & Cuisine', icon: <Utensils size={24} />, color: 'from-orange-500 to-red-600' },
    { id: 'nature', label: 'Nature & Wildlife', icon: <Palmtree size={24} />, color: 'from-green-600 to-emerald-700' },
    { id: 'spiritual', label: 'Spiritual', icon: <Sparkles size={24} />, color: 'from-violet-500 to-purple-600' },
    { id: 'beaches', label: 'Beaches', icon: <Camera size={24} />, color: 'from-cyan-500 to-blue-600' },
    { id: 'shopping', label: 'Shopping', icon: <Coffee size={24} />, color: 'from-rose-500 to-pink-600' },
    { id: 'nightlife', label: 'Nightlife', icon: <Compass size={24} />, color: 'from-indigo-500 to-blue-700' }
  ];

  const destinations = [
    { name: 'Rajasthan', emoji: '🏰', desc: 'Royal palaces & forts' },
    { name: 'Kerala', emoji: '🌴', desc: 'Backwaters & beaches' },
    { name: 'Goa', emoji: '🏖️', desc: 'Beaches & nightlife' },
    { name: 'Himachal Pradesh', emoji: '🏔️', desc: 'Mountains & valleys' },
    { name: 'Uttarakhand', emoji: '⛰️', desc: 'Himalayan paradise' },
    { name: 'Mumbai', emoji: '🌆', desc: 'City of dreams' },
    { name: 'Delhi', emoji: '🏛️', desc: 'Historical capital' },
    { name: 'Varanasi', emoji: '🕉️', desc: 'Spiritual city' },
    { name: 'Agra', emoji: '🕌', desc: 'Taj Mahal' },
    { name: 'Jaipur', emoji: '👑', desc: 'Pink city' },
    { name: 'Udaipur', emoji: '🏰', desc: 'City of lakes' },
    { name: 'Kashmir', emoji: '🏔️', desc: 'Paradise on earth' },
    { name: 'Tamil Nadu', emoji: '🛕', desc: 'Temple trails' },
    { name: 'Karnataka', emoji: '🌳', desc: 'Garden city' },
    { name: 'Andaman & Nicobar', emoji: '🏝️', desc: 'Island paradise' }
  ];

  const handleInterestToggle = (interestId) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate AI processing
    setTimeout(() => {
      setItinerary({
        destination: formData.destination,
        days: formData.duration,
        totalCost: formData.budget,
        generated: true
      });
      setLoading(false);
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Animated Header */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full shadow-lg mb-4">
            <Sparkles className="text-white animate-pulse" size={40} />
          </div>
          <h1 className="text-5xl font-bold text-slate-800 mb-4">
            Plan Your Dream Journey
          </h1>
          <p className="text-xl text-slate-600">
            ✨ Let AI create your perfect itinerary in minutes
          </p>
        </div>

        {!itinerary ? (
          <div className="space-y-8">
            {/* Progress Steps */}
            <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
              <div className="flex items-center justify-between">
                {[1, 2, 3].map((s) => (
                  <React.Fragment key={s}>
                    <div className="flex items-center">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all ${
                          step >= s
                            ? 'bg-blue-600 text-white shadow-lg scale-110'
                            : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        {s}
                      </div>
                      <span className={`ml-3 font-semibold ${step >= s ? 'text-slate-800' : 'text-gray-400'}`}>
                        {s === 1 ? 'Destination' : s === 2 ? 'Preferences' : 'Details'}
                      </span>
                    </div>
                    {s < 3 && (
                      <div
                        className={`flex-1 h-2 mx-4 rounded-full transition-all ${
                          step > s ? 'bg-blue-600' : 'bg-gray-200'
                        }`}
                      ></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Step 1: Destination Selection */}
              {step === 1 && (
                <div className="bg-white rounded-2xl shadow-xl p-8 animate-slide-in">
                  <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center">
                    <MapPin className="mr-3 text-blue-600" size={32} />
                    Where do you want to go?
                  </h2>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
                    {destinations.map((dest) => (
                      <button
                        key={dest.name}
                        type="button"
                        onClick={() => setFormData({ ...formData, destination: dest.name })}
                        className={`p-4 rounded-xl border-2 transition-all transform hover:scale-105 ${
                          formData.destination === dest.name
                            ? 'border-blue-600 bg-blue-50 shadow-lg scale-105'
                            : 'border-gray-200 hover:border-blue-300 bg-white'
                        }`}
                      >
                        <div className="text-4xl mb-2">{dest.emoji}</div>
                        <p className="font-semibold text-slate-800 text-sm">{dest.name}</p>
                        <p className="text-xs text-slate-500 mt-1">{dest.desc}</p>
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={!formData.destination}
                      onClick={() => setStep(2)}
                      className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg"
                    >
                      Next Step
                      <ArrowRight className="ml-2" size={20} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Preferences */}
              {step === 2 && (
                <div className="bg-white rounded-2xl shadow-xl p-8 animate-slide-in">
                  <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center">
                    <Heart className="mr-3 text-blue-600" size={32} />
                    What are your interests?
                  </h2>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {interests.map((interest) => (
                      <button
                        key={interest.id}
                        type="button"
                        onClick={() => handleInterestToggle(interest.id)}
                        className={`p-6 rounded-xl transition-all transform hover:scale-105 ${
                          formData.interests.includes(interest.id)
                            ? `bg-gradient-to-br ${interest.color} text-white shadow-xl scale-105`
                            : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
                        }`}
                      >
                        <div className="mb-3">{interest.icon}</div>
                        <span className="font-semibold text-sm">{interest.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-slate-800 mb-4">Travel Style</h3>
                    <div className="grid grid-cols-3 gap-4">
                      {['Budget', 'Comfort', 'Luxury'].map((style) => (
                        <button
                          key={style}
                          type="button"
                          onClick={() => setFormData({ ...formData, travelStyle: style })}
                          className={`py-4 px-6 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 ${
                            formData.travelStyle === style
                              ? 'bg-teal-600 text-white shadow-lg scale-105'
                              : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-2 border-slate-200'
                          }`}
                        >
                          {style === 'Budget' && '💰'}
                          {style === 'Comfort' && '😊'}
                          {style === 'Luxury' && '✨'}
                          <span className="ml-2">{style}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-8 py-4 bg-slate-200 text-slate-800 rounded-xl font-semibold text-lg hover:bg-slate-300 transition-all"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      disabled={formData.interests.length === 0 || !formData.travelStyle}
                      onClick={() => setStep(3)}
                      className="px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold text-lg hover:bg-blue-700 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg"
                    >
                      Next Step
                      <ArrowRight className="ml-2" size={20} />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Details */}
              {step === 3 && (
                <div className="bg-white rounded-2xl shadow-xl p-8 animate-slide-in">
                  <h2 className="text-3xl font-bold text-slate-800 mb-6 flex items-center">
                    <Calendar className="mr-3 text-blue-600" size={32} />
                    Final Details
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {/* Duration */}
                    <div className="bg-emerald-50 p-6 rounded-xl border-2 border-emerald-200">
                      <label className="flex items-center text-lg font-semibold text-slate-700 mb-3">
                        <Calendar className="mr-2 text-emerald-600" size={24} />
                        Trip Duration
                      </label>
                      <input
                        type="number"
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        min="2"
                        max="30"
                        required
                        placeholder="How many days?"
                        className="w-full px-4 py-3 border-2 border-emerald-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-lg font-semibold"
                      />
                    </div>

                    {/* Start Date */}
                    <div className="bg-sky-50 p-6 rounded-xl border-2 border-sky-200">
                      <label className="flex items-center text-lg font-semibold text-slate-700 mb-3">
                        <Calendar className="mr-2 text-sky-600" size={24} />
                        Start Date
                      </label>
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border-2 border-sky-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:border-transparent text-lg font-semibold"
                      />
                    </div>

                    {/* Travelers */}
                    <div className="bg-violet-50 p-6 rounded-xl border-2 border-violet-200">
                      <label className="flex items-center text-lg font-semibold text-slate-700 mb-3">
                        <Users className="mr-2 text-violet-600" size={24} />
                        Number of Travelers
                      </label>
                      <input
                        type="number"
                        name="travelers"
                        value={formData.travelers}
                        onChange={handleChange}
                        min="1"
                        max="20"
                        required
                        placeholder="How many people?"
                        className="w-full px-4 py-3 border-2 border-violet-300 rounded-xl focus:ring-2 focus:ring-violet-500 focus:border-transparent text-lg font-semibold"
                      />
                    </div>

                    {/* Budget */}
                    <div className="bg-amber-50 p-6 rounded-xl border-2 border-amber-200">
                      <label className="flex items-center text-lg font-semibold text-slate-700 mb-3">
                        <DollarSign className="mr-2 text-amber-600" size={24} />
                        Budget (₹)
                      </label>
                      <input
                        type="number"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        min="5000"
                        required
                        placeholder="Total budget"
                        className="w-full px-4 py-3 border-2 border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent text-lg font-semibold"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-8 py-4 bg-slate-200 text-slate-800 rounded-xl font-semibold text-lg hover:bg-slate-300 transition-all"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-8 py-4 bg-teal-600 text-white rounded-xl font-semibold text-lg hover:bg-teal-700 transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg"
                    >
                      {loading ? (
                        <>
                          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                          Generating Magic...
                        </>
                      ) : (
                        <>
                          <Sparkles className="mr-2" size={20} />
                          Generate Itinerary
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 rounded-full mb-4">
                <Sparkles className="text-teal-600" size={32} />
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Itinerary Generated!</h2>
              <p className="text-slate-600">Your personalized trip plan is ready</p>
            </div>

            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg p-6 mb-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-slate-600 mb-1">Destination</p>
                  <p className="text-xl font-bold text-slate-800">{itinerary.destination}</p>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">Duration</p>
                  <p className="text-xl font-bold text-slate-800">{itinerary.days} Days</p>
                </div>
                <div>
                  <p className="text-slate-600 mb-1">Budget</p>
                  <p className="text-xl font-bold text-slate-800">₹{itinerary.totalCost}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <p className="text-slate-700 leading-relaxed">
                🎉 Your customized itinerary has been successfully generated using AI! 
                View the full detailed itinerary on the next page with:
              </p>
              <ul className="list-disc list-inside space-y-2 text-slate-700 ml-4">
                <li>Day-by-day schedule with activities</li>
                <li>Hotel and accommodation recommendations</li>
                <li>Restaurant suggestions for local cuisine</li>
                <li>Transportation details and routes</li>
                <li>Real-time weather updates</li>
                <li>Emergency contacts and safety tips</li>
              </ul>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setItinerary(null)}
                className="flex-1 bg-slate-200 text-slate-800 py-3 rounded-lg font-semibold hover:bg-slate-300 transition-all"
              >
                Create Another Trip
              </button>
              <button
                onClick={() => window.location.href = '/itinerary'}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all"
              >
                View Full Itinerary
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlanTripPage;
