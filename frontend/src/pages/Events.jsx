import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import EventCardDetail from '../components/EventCardDetail';
import EventCard from '../components/EventCard';
import axios from 'axios';

export default function Events() {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [pastEvents, setPastEvents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/events');
      const events = res.data;
      
      // Use the category from database, don't auto-categorize by date
      const upcoming = events.filter(event => event.category === 'Upcoming')
                           .sort((a, b) => new Date(a.date) - new Date(b.date));
      
      const past = events.filter(event => event.category === 'Past')
                        .sort((a, b) => new Date(b.date) - new Date(a.date));
      
      setUpcomingEvents(upcoming);
      setPastEvents(past);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=300&fit=crop";
    return imagePath.startsWith('/uploads') 
      ? `http://localhost:5000${imagePath}`
      : imagePath;
  };

  const filteredUpcomingEvents = upcomingEvents.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    event.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPastEvents = pastEvents.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="bg-gray-50 min-h-screen py-8">
        <div className="max-w-6xl mx-auto px-4">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-blue-900 mb-4">Events</h1>
            <p className="text-blue-600 text-xl mb-8">Where moments are made</p>
          </div>

          {/* Upcoming Events Section */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
              <h2 className="text-3xl font-bold text-blue-900 mb-4 md:mb-0">Upcoming Events</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-600 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search events..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-white border border-blue-300 text-blue-900 placeholder-blue-400 rounded-full py-3 pl-10 pr-6 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>

            {/* Upcoming Events List */}
            <div>
              {filteredUpcomingEvents.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-blue-600 text-lg">No upcoming events found.</p>
                </div>
              ) : (
                filteredUpcomingEvents.map((event, index) => (
                  <EventCardDetail
                    key={event._id}
                    image={getImageUrl(event.image)}
                    title={event.title}
                    date={new Date(event.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                    description={event.description}
                  />
                ))
              )}
            </div>
          </div>

          {/* Past Events Section */}
          <div>
            <h2 className="text-3xl font-bold text-blue-900 mb-8">Past Events</h2>
            {filteredPastEvents.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-blue-600 text-lg">No past events found.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredPastEvents.map((event, index) => (
                  <EventCard
                    key={event._id}
                    image={getImageUrl(event.image)}
                    title={event.title}
                    date={new Date(event.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                    showButton={true}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}