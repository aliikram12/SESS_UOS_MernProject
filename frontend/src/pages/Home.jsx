import { useState, useEffect } from "react";
import axios from "axios";

// EventCard component - Home.jsx ke andar hee define karein
function EventCard({ image, title, date, isUpcoming, showButton, onReadMore }) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6 transition-transform duration-300 hover:scale-105">
      <img 
        src={image} 
        alt={title} 
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-3">{title}</h3>
        <p className="text-gray-600 mb-4 font-medium">{date}</p>
        {showButton && (
          <button
            onClick={onReadMore}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            See More →
          </button>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [announcements, setAnnouncements] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [latestEvents, setLatestEvents] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch announcements
      const announcementsRes = await axios.get("http://localhost:5000/api/announcements/type/announcement");
      setAnnouncements(announcementsRes.data);

      // Fetch upcoming events
      const upcomingRes = await axios.get("http://localhost:5000/api/announcements/type/upcoming-event");
      setUpcomingEvents(upcomingRes.data);

      // Fetch latest events
      const latestRes = await axios.get("http://localhost:5000/api/announcements/type/latest-event");
      setLatestEvents(latestRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleReadMore = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <>
      <div className="bg-gray-50 min-h-screen">
        <div className="text-center py-16 px-4">
          <h1 className="text-6xl font-bold text-blue-900 mb-4 mx-auto">
            Welcome to SESS
          </h1>
          <p className="text-blue-600 text-xl font-bold">
            Software Engineering student Society
          </p>
        </div>

        {/* Announcement Banner */}
        {announcements.length > 0 && announcements.map((announcement) => (
          <div key={announcement._id} className="relative rounded-2xl overflow-hidden mb-7 mx-4">
            {/* Background image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(http://localhost:5000/uploads/announcements/${announcement.image})` }}
            ></div>

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-800/80 to-blue-900/80"></div>

            {/* Content */}
            <div className="relative p-12 text-center text-white">
              <h2 className="text-3xl font-bold mb-4">{announcement.title}</h2>
              <p className="text-lg mb-6">{announcement.shortDescription}</p>
              <button
                onClick={() => handleReadMore(announcement)}
                className="bg-blue-600 text-white border-4 border-white 
                          hover:bg-white hover:text-blue-600 hover:border-blue-600
                          px-8 py-3 rounded-lg font-semibold 
                          transform transition-transform duration-300 
                          hover:scale-110"
              >
                Read More
              </button>
            </div>
          </div>
        ))}

        <div className="max-w-6xl mx-auto px-4 mb-16 mt-16">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">About the Society</h2>
          <p className="text-gray-700 leading-relaxed text-lg">
            The <span className="text-blue-600 font-semibold">Software Engineering Student Society (SESS)</span> is a dynamic student-led organization that aims to
            empower future software engineers through collaborative learning, professional development, and
            innovative events. We foster a culture of creativity, leadership, and community, giving students the
            platform to explore real-world tech, enhance their skills, and build meaningful connections within the
            industry.
          </p>
        </div>

        {/* Events Section */}
        <div className="max-w-4xl mx-auto px-4 pb-16">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Upcoming Events */}
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-8">Upcoming Events</h2>
              {upcomingEvents.length > 0 ? (
                upcomingEvents.map((event) => (
                  <EventCard
                    key={event._id}
                    image={`http://localhost:5000/uploads/announcements/${event.image}`}
                    title={event.title}
                    date={formatDate(event.eventDate)}
                    isUpcoming={true}
                    showButton={true}
                    onReadMore={() => handleReadMore(event)}
                  />
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No upcoming events scheduled</p>
                </div>
              )}
            </div>

            {/* Latest Events */}
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-8">Latest Events</h2>
              {latestEvents.length > 0 ? (
                latestEvents.map((event) => (
                  <EventCard
                    key={event._id}
                    image={`http://localhost:5000/uploads/announcements/${event.image}`}
                    title={event.title}
                    date={formatDate(event.eventDate)}
                    isUpcoming={false}
                    showButton={true}
                    onReadMore={() => handleReadMore(event)}
                  />
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No recent events</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Popup Modal */}
      {showModal && selectedItem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={`http://localhost:5000/uploads/announcements/${selectedItem.image}`}
                alt={selectedItem.title}
                className="w-full h-64 object-cover rounded-t-lg"
              />
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-200 transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="p-6">
              <h2 className="text-2xl font-bold text-blue-900 mb-4">{selectedItem.title}</h2>
              {selectedItem.eventDate && (
                <p className="text-gray-600 mb-4">
                  <strong>Date:</strong> {formatDate(selectedItem.eventDate)}
                </p>
              )}
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                {selectedItem.longDescription}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}