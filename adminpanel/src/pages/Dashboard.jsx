import { useState, useEffect } from "react";
import axios from "axios";

export default function Dashboard() {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch stats from backend
  const fetchStats = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/dashboard/stats");
      setStats(res.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
      // Fallback stats
      setStats([
        { label: 'Announcements', value: 0 },
        { label: 'Events', value: 0 },
        { label: 'Wings', value: 0 },
        { label: 'Team Members', value: 0 },
        { label: 'Media', value: 0 },
        { label: 'Contact', value: 0 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();

    // Auto-refresh every 15 seconds
    const interval = setInterval(fetchStats, 15000);
    return () => clearInterval(interval);
  }, []);

  const refreshStats = () => {
    setLoading(true);
    fetchStats();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-700 text-lg font-medium">Loading Statistics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-6">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-blue-900 mb-4">
          Welcome to Admin Panel
        </h1>
        <h2 className="text-2xl font-bold text-blue-700 mb-6">
          Quick Statistics
        </h2>
        
        <button
          onClick={refreshStats}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          Refresh Stats
        </button>
      </div>

      {/* Statistics Grid - 3 cards per row (2 rows) */}
      <div className="max-w-6xl mx-auto">
        {/* First Row - 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {stats.slice(0, 3).map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-8 shadow-lg hover:shadow-xl transition"
            >
              <div className="text-center">
                <div className="text-5xl font-black mb-2">
                  {stat.value}
                </div>
                <div className="text-lg font-bold">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Second Row - 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.slice(3, 6).map((stat, index) => (
            <div
              key={index + 3}
              className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-8 shadow-lg hover:shadow-xl transition"
            >
              <div className="text-center">
                <div className="text-5xl font-black mb-2">
                  {stat.value}
                </div>
                <div className="text-lg font-bold">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="mt-12 text-center text-gray-600 text-sm">
        <p>© 2025 SESS - Software Engineering Student Society. All rights reserved.</p>
      </footer>
    </div>
  );
}