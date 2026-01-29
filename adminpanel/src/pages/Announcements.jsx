import { useState, useEffect } from "react";
import axios from "axios";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [formData, setFormData] = useState({ 
    _id: "", 
    title: "", 
    shortDescription: "", 
    longDescription: "",
    type: "announcement",
    eventDate: "",
    image: null
  });
  const [isEditing, setIsEditing] = useState(false);
  const [imagePreview, setImagePreview] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = "http://localhost:5000/api/announcements";

  // Fetch all announcements
  const fetchAnnouncements = async () => {
    try {
      const res = await axios.get(`${API_URL}/all`);
      setAnnouncements(res.data);
    } catch (error) {
      console.error("Error fetching announcements:", error);
    }
  };

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle file change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, image: file });
    
    // Create preview
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Add new announcement
  const handleAdd = async () => {
    if (!formData.title || !formData.shortDescription || !formData.longDescription) {
      return alert("Please fill all fields");
    }

    if (!formData.image) {
      return alert("Please select an image");
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('shortDescription', formData.shortDescription);
      data.append('longDescription', formData.longDescription);
      data.append('type', formData.type);
      if (formData.eventDate) data.append('eventDate', formData.eventDate);
      data.append('image', formData.image);

      await axios.post(API_URL, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      fetchAnnouncements();
      resetForm();
      alert("Announcement added successfully!");
    } catch (error) {
      console.error("Error adding announcement:", error);
      alert("Error adding announcement. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Update announcement
  const handleUpdate = async () => {
    if (!formData.title || !formData.shortDescription || !formData.longDescription) {
      return alert("Please fill all fields");
    }

    setLoading(true);
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('shortDescription', formData.shortDescription);
      data.append('longDescription', formData.longDescription);
      data.append('type', formData.type);
      if (formData.eventDate) data.append('eventDate', formData.eventDate);
      if (formData.image) data.append('image', formData.image);

      await axios.put(`${API_URL}/${formData._id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      fetchAnnouncements();
      resetForm();
      alert("Announcement updated successfully!");
    } catch (error) {
      console.error("Error updating announcement:", error);
      alert("Error updating announcement. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Delete announcement - FIXED
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this announcement? This action cannot be undone.")) {
      try {
        const response = await axios.delete(`${API_URL}/${id}`);
        
        if (response.data.success) {
          fetchAnnouncements();
          alert("Announcement deleted successfully!");
        } else {
          alert("Failed to delete announcement.");
        }
      } catch (error) {
        console.error("Error deleting announcement:", error);
        alert("Error deleting announcement. Please try again.");
      }
    }
  };

  // Edit announcement
  const handleEdit = (item) => {
    setFormData({
      _id: item._id,
      title: item.title,
      shortDescription: item.shortDescription,
      longDescription: item.longDescription,
      type: item.type,
      eventDate: item.eventDate ? new Date(item.eventDate).toISOString().split('T')[0] : "",
      image: null
    });
    setImagePreview(item.image ? `http://localhost:5000/uploads/announcements/${item.image}` : "");
    setIsEditing(true);
  };

  // Reset form
  const resetForm = () => {
    setFormData({ 
      _id: "", 
      title: "", 
      shortDescription: "", 
      longDescription: "",
      type: "announcement",
      eventDate: "",
      image: null
    });
    setImagePreview("");
    setIsEditing(false);
    setLoading(false);
  };

  const getTypeLabel = (type) => {
    const labels = {
      'announcement': 'Announcement',
      'upcoming-event': 'Upcoming Event',
      'latest-event': 'Latest Event'
    };
    return labels[type] || type;
  };

  const getTypeColor = (type) => {
    const colors = {
      'announcement': 'bg-blue-100 text-blue-700',
      'upcoming-event': 'bg-green-100 text-green-700',
      'latest-event': 'bg-purple-100 text-purple-700'
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-10 text-[#0a3d91]">
        Announcements & Events Management
      </h1>

      {/* Add/Edit Form */}
      <div className="bg-white shadow-md rounded-lg p-6 max-w-4xl mx-auto mb-12 border border-[#0a3d91]/30">
        <h2 className="text-xl font-semibold text-[#0a3d91] mb-4">
          {isEditing ? "Update Item" : "Add New Item"}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full p-3 border border-[#0a3d91] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              >
                <option value="announcement">Announcement</option>
                <option value="upcoming-event">Upcoming Event</option>
                <option value="latest-event">Latest Event</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter title"
                className="w-full p-3 border border-[#0a3d91] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Short Description</label>
              <textarea
                name="shortDescription"
                value={formData.shortDescription}
                onChange={handleChange}
                placeholder="Short description for card view"
                rows="2"
                className="w-full p-3 border border-[#0a3d91] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              />
            </div>

            {formData.type !== 'announcement' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Event Date</label>
                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full p-3 border border-[#0a3d91] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                />
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Long Description</label>
              <textarea
                name="longDescription"
                value={formData.longDescription}
                onChange={handleChange}
                placeholder="Detailed description for popup modal"
                rows="4"
                className="w-full p-3 border border-[#0a3d91] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {isEditing ? "Update Image (Optional)" : "Upload Image *"}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full p-3 border border-[#0a3d91] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              />
            </div>

            {imagePreview && (
              <div className="mt-2">
                <p className="text-sm text-gray-600 mb-2">Image Preview:</p>
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="w-32 h-32 object-cover rounded-lg border"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          {isEditing ? (
            <>
              <button
                onClick={handleUpdate}
                disabled={loading}
                className="px-6 py-2 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update"}
              </button>
              <button
                onClick={resetForm}
                className="px-6 py-2 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 transition"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={handleAdd}
              disabled={loading}
              className="px-6 py-2 bg-[#0a3d91] text-white font-semibold rounded-lg hover:bg-blue-800 transition disabled:opacity-50"
            >
              {loading ? "Adding..." : "Add Item"}
            </button>
          )}
        </div>
      </div>

      {/* Announcements Table */}
      <div className="overflow-x-auto">
        <h2 className="text-lg font-semibold mb-3 text-[#0a3d91]">
          All Items ({announcements.length})
        </h2>

        {announcements.length === 0 ? (
          <p className="text-center py-6 text-gray-500">No items added yet.</p>
        ) : (
          <table className="w-full border border-[#0a3d91] rounded-lg overflow-hidden text-sm md:text-base shadow-md">
            <thead className="bg-[#0a3d91] text-white">
              <tr>
                <th className="py-3 px-4 text-center w-12">ID</th>
                <th className="py-3 px-4 text-center w-20">Image</th>
                <th className="py-3 px-4 text-center w-32">Type</th>
                <th className="py-3 px-4 text-center">Title</th>
                <th className="py-3 px-4 text-center w-48">Short Description</th>
                <th className="py-3 px-4 text-center w-40">Date</th>
                <th className="py-3 px-4 text-center w-48">Actions</th>
              </tr>
            </thead>
            <tbody>
              {announcements.map((item, index) => (
                <tr key={item._id} className="border-t border-[#0a3d91]/30 hover:bg-blue-50 transition">
                  <td className="text-center py-3 font-medium">{index + 1}</td>
                  <td className="text-center py-3">
                    <img
                      src={`http://localhost:5000/uploads/announcements/${item.image}`}
                      alt={item.title}
                      className="h-12 w-12 object-cover rounded mx-auto"
                    />
                  </td>
                  <td className="text-center py-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(item.type)}`}>
                      {getTypeLabel(item.type)}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-gray-800">{item.title}</td>
                  <td className="py-3 px-4 text-gray-600 text-sm">
                    {item.shortDescription}
                  </td>
                  <td className="text-center py-3 text-sm text-gray-600">
                    {item.eventDate ? new Date(item.eventDate).toLocaleDateString() : '-'}
                  </td>
                  <td className="text-center py-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="px-4 py-2 bg-yellow-400 text-white text-sm font-medium rounded-lg hover:bg-yellow-500 transition shadow"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-lg hover:bg-red-600 transition shadow"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <p className="text-center text-sm text-gray-600 mt-10">
        © 2025 SESS - Software Engineering Student Society. All rights reserved.
      </p>
    </div>
  );
}