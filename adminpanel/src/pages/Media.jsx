import { useState, useEffect } from "react";
import axios from "axios";

export default function Media() {
  const [mediaItems, setMediaItems] = useState([]);
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMedia();
  }, []);

  const fetchMedia = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/media");
      setMediaItems(res.data);
    } catch (error) {
      console.error("Error fetching media:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (!file || !category || !description) {
      alert("Please fill all fields");
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("category", category);
      formData.append("description", description);

      if (editIndex !== null) {
        const id = mediaItems[editIndex]._id;
        await axios.put(`http://localhost:5000/api/media/${id}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axios.post("http://localhost:5000/api/media", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      fetchMedia();
      setFile(null);
      setCategory("");
      setDescription("");
      setEditIndex(null);
      alert(
        editIndex !== null
          ? "Media updated successfully!"
          : "Media added successfully!"
      );
    } catch (error) {
      console.error("Error saving media:", error);
      alert("Error saving media. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (index) => {
    if (window.confirm("Are you sure you want to delete this media item?")) {
      try {
        const id = mediaItems[index]._id;
        await axios.delete(`http://localhost:5000/api/media/${id}`);
        fetchMedia();
        alert("Media deleted successfully!");
      } catch (error) {
        console.error("Error deleting media:", error);
        alert("Error deleting media. Please try again.");
      }
    }
  };

  const handleEdit = (index) => {
    const item = mediaItems[index];
    setCategory(item.category);
    setDescription(item.description);
    setEditIndex(index);
    // Don't set file for edit as it's optional
  };

  const cancelEdit = () => {
    setCategory("");
    setDescription("");
    setFile(null);
    setEditIndex(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-10 text-[#0a3d91]">
        Media Management
      </h1>

      <div className="bg-white shadow-md rounded-lg p-6 max-w-5xl mx-auto mb-12 border border-[#0a3d91]/30">
        <h2 className="text-xl font-semibold text-[#0a3d91] mb-4">
          {editIndex !== null ? "Update Media" : "Add Media"}
        </h2>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
          encType="multipart/form-data"
        >
          <div className="flex flex-col md:flex-row items-center gap-4">
            {/* File Upload Input */}
            <input
              type="file"
              accept="image/*,video/*"
              onChange={(e) => setFile(e.target.files[0])}
              className="flex-1 p-2 border border-[#0a3d91] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              required={editIndex === null}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="flex-1 p-2 border border-[#0a3d91] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              required
            >
              <option value="">Select Category</option>
              <option value="Image">Image</option>
              <option value="Video">Video</option>
            </select>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-4">
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description"
              className="flex-[2] p-2 border border-[#0a3d91] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              required
            />

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 bg-[#0a3d91] text-white font-semibold rounded-lg hover:bg-blue-800 transition disabled:opacity-50"
              >
                {loading
                  ? "Processing..."
                  : editIndex !== null
                  ? "Update"
                  : "Add"}
              </button>

              {editIndex !== null && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="px-6 py-2 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600 transition"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        </form>
      </div>

      {/* Media Table */}
      <div className="overflow-x-auto">
        <h2 className="text-lg font-semibold mb-3 text-[#0a3d91]">
          Media Items ({mediaItems.length})
        </h2>

        {mediaItems.length === 0 ? (
          <p className="text-center py-6 text-gray-500">No media added yet.</p>
        ) : (
          <table className="w-full border border-[#0a3d91] rounded-lg overflow-hidden text-sm md:text-base shadow-md">
            <thead className="bg-[#0a3d91] text-white">
              <tr>
                <th className="py-3 px-4 text-center w-12">ID</th>
                <th className="py-3 px-4 text-center w-40">Preview</th>
                <th className="py-3 px-4 text-center w-32">Category</th>
                <th className="py-3 px-4 text-center">Description</th>
                <th className="py-3 px-4 text-center w-64">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mediaItems.map((item, index) => (
                <tr
                  key={item._id}
                  className="border-t border-[#0a3d91]/30 hover:bg-blue-50 transition"
                >
                  <td className="text-center py-3 font-medium">{index + 1}</td>
                  <td className="text-center py-3">
                    {item.fileType === "image" ? (
                      <img
                        src={`http://localhost:5000/uploads/media/${item.file}`}
                        alt={item.description}
                        className="h-16 w-16 object-cover mx-auto rounded-md"
                        onError={(e) => {
                          console.error(
                            "Admin panel image failed to load:",
                            item.file
                          );
                          e.target.src =
                            "/placeholder.svg?height=64&width=64&text=Error";
                        }}
                      />
                    ) : (
                      <video
                        src={`http://localhost:5000/uploads/media/${item.file}`}
                        className="h-16 w-16 object-cover mx-auto rounded-md"
                      >
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </td>
                  <td className="text-center py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.category === "Image"
                          ? "bg-blue-100 text-blue-700"
                          : "bg-purple-100 text-purple-700"
                      }`}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-700 text-sm leading-snug">
                    {item.description}
                  </td>
                  <td className="text-center py-3">
                    <div className="flex justify-center gap-2 flex-wrap">
                      <button
                        onClick={() => handleEdit(index)}
                        className="px-3 py-1 bg-yellow-400 text-white text-xs font-medium rounded-lg shadow hover:bg-yellow-500 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(index)}
                        className="px-3 py-1 bg-red-500 text-white text-xs font-medium rounded-lg shadow hover:bg-red-600 transition"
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
