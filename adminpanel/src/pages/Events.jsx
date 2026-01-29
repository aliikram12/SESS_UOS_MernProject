import { useState, useEffect } from "react";
import axios from "axios";

export default function Events({ onStatsChange }) {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    date: "",
    description: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState("");

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/events");
      setEvents(res.data);
      updateStats(res.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    if (name === 'image' && files && files[0]) {
      const file = files[0];
      setImageFile(file);
      
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e.target.result);
      };
      reader.readAsDataURL(file);
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.category || !formData.date || !formData.description) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);
    
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('category', formData.category);
      data.append('date', formData.date);
      data.append('description', formData.description);
      
      if (imageFile) {
        data.append('image', imageFile);
      }

      console.log('Sending form data:', {
        title: formData.title,
        category: formData.category,
        date: formData.date,
        description: formData.description,
        hasImage: !!imageFile
      });

      const res = await axios.post("http://localhost:5000/api/events", data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setEvents([...events, res.data]);
      updateStats([...events, res.data]);
      resetForm();
      alert("Event added successfully!");
    } catch (error) {
      console.error("Error adding event:", error);
      if (error.response && error.response.data) {
        console.log('Error response:', error.response.data);
        alert(`Error: ${error.response.data.message || 'Failed to add event'}`);
      } else {
        alert("Error adding event. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await axios.delete(`http://localhost:5000/api/events/${id}`);
        const updated = events.filter((item) => item._id !== id);
        setEvents(updated);
        updateStats(updated);
        alert("Event deleted successfully!");
      } catch (error) {
        console.error("Error deleting event:", error);
        alert("Error deleting event");
      }
    }
  };

  const handleEdit = (event) => {
    setFormData({
      title: event.title,
      category: event.category,
      date: event.date.split('T')[0],
      description: event.description,
      _id: event._id
    });
    setImageFile(null);
    setPreviewImage(event.image.startsWith('/uploads') 
      ? `http://localhost:5000${event.image}`
      : event.image
    );
    setIsEditing(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!formData._id) return alert("No event selected for update");

    setLoading(true);
    
    try {
      const data = new FormData();
      data.append('title', formData.title);
      data.append('category', formData.category);
      data.append('date', formData.date);
      data.append('description', formData.description);
      
      if (imageFile) {
        data.append('image', imageFile);
      }

      const res = await axios.put(
        `http://localhost:5000/api/events/${formData._id}`,
        data,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );
      
      const updated = events.map((item) =>
        item._id === formData._id ? res.data : item
      );
      setEvents(updated);
      updateStats(updated);
      resetForm();
      alert("Event updated successfully!");
    } catch (error) {
      console.error("Error updating event:", error);
      if (error.response && error.response.data) {
        alert(`Error: ${error.response.data.message || 'Failed to update event'}`);
      } else {
        alert("Error updating event. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({ 
      title: "", 
      category: "", 
      date: "", 
      description: "" 
    });
    setImageFile(null);
    setPreviewImage("");
    setIsEditing(false);
  };

  const updateStats = (list) => {
    const upcoming = list.filter((e) => e.category === "Upcoming").length;
    const past = list.filter((e) => e.category === "Past").length;
    onStatsChange(upcoming, past);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getImageUrl = (imagePath) => {
    if (imagePath.startsWith('/uploads')) {
      return `http://localhost:5000${imagePath}`;
    }
    return imagePath;
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl md:text-4xl font-bold text-center mb-10 text-[#0a3d91] tracking-wide">
        Events Management
      </h1>

      {/* Form Section */}
      <div className="max-w-4xl mx-auto mb-12 bg-white shadow-lg rounded-2xl p-6 md:p-8 border border-gray-100">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          {isEditing ? "Update Event" : "Add New Event"}
        </h2>
        <form
          onSubmit={isEditing ? handleUpdate : handleAdd}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Event Title *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter event title"
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select Category</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Past">Past</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Event Date *
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Event Image
              </label>
              <input
                type="file"
                name="image"
                accept="image/*"
                onChange={handleChange}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
              />
              {previewImage && (
                <div className="mt-2">
                  <img 
                    src={previewImage} 
                    alt="Preview" 
                    className="w-32 h-24 object-cover rounded-lg border"
                  />
                  <p className="text-xs text-gray-500 mt-1">Image Preview</p>
                </div>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Supported formats: JPG, PNG, GIF (Max 5MB)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter event description"
                rows={4}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 text-white font-medium rounded-lg shadow transition duration-300 ${
                isEditing
                  ? "bg-green-500 hover:bg-green-600 disabled:bg-green-400"
                  : "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:from-blue-400 disabled:to-blue-500"
              }`}
            >
              {loading ? "Processing..." : (isEditing ? "Update Event" : "Add Event")}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="w-full py-3 bg-gray-500 text-white font-medium rounded-lg shadow hover:bg-gray-600 transition duration-300"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Events Table */}
      <div className="bg-white rounded-2xl overflow-hidden">
        <h2 className="text-3xl font-bold px-6 pt-6 pb-2 text-blue-800">
          All Events ({events.length})
        </h2>
        {events.length === 0 ? (
          <p className="text-center py-6 text-gray-500">No events yet. Add your first event above!</p>
        ) : (
          <div className="overflow-x-auto rounded-2xl border-2 border-blue-800">
            <table className="w-full border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-[#0a3d91] text-white">
                  <th className="px-4 py-3 text-left">Image</th>
                  <th className="px-4 py-3 text-left">Title</th>
                  <th className="px-4 py-3 text-left">Category</th>
                  <th className="px-4 py-3 text-left">Date</th>
                  <th className="px-4 py-3 text-left">Description</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event, index) => (
                  <tr
                    key={event._id}
                    className={`transition hover:bg-gray-100 border-b border-blue-800 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="px-4 py-3">
                      <img 
                        src={getImageUrl(event.image)} 
                        alt={event.title}
                        className="w-16 h-12 object-cover rounded"
                      />
                    </td>
                    <td className="px-4 py-3 font-medium text-gray-700">{event.title}</td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        event.category === 'Upcoming' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {event.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600">{formatDate(event.date)}</td>
                    <td className="px-4 py-3 text-gray-600 max-w-[250px] truncate">
                      {event.description}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={() => handleDelete(event._id)}
                          className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition text-xs"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => handleEdit(event)}
                          className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500 transition text-xs"
                        >
                          Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-center text-sm text-gray-500 mt-10">
        © 2025 SESS - Software Engineering Student Society. All rights reserved.
      </p>
    </div>
  );
}