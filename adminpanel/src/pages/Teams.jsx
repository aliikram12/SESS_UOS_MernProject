import { useState, useEffect } from "react";
import axios from "axios";

export default function Wings() {
  const [wings, setWings] = useState([]);
  const [wingName, setWingName] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch all wings from API
  const fetchWings = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/wings");
      setWings(res.data);
    } catch (err) {
      console.error("Error fetching wings:", err);
      alert("Error fetching wings");
    }
  };

  useEffect(() => {
    fetchWings();
  }, []);

  // Add or Update wing
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!wingName.trim()) {
      alert("Please enter a wing name");
      return;
    }

    setLoading(true);
    try {
      if (editId) {
        // Update existing wing
        await axios.put(`http://localhost:5000/api/wings/${editId}`, {
          name: wingName
        });
        alert("Wing updated successfully!");
      } else {
        // Add new wing
        await axios.post("http://localhost:5000/api/wings", {
          name: wingName
        });
        alert("Wing added successfully!");
      }
      
      resetForm();
      fetchWings();
    } catch (err) {
      console.error("Error saving wing:", err);
      alert(err.response?.data?.message || "Error saving wing");
    } finally {
      setLoading(false);
    }
  };

  // Delete wing
  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"? This action cannot be undone.`)) return;
    
    try {
      await axios.delete(`http://localhost:5000/api/wings/${id}`);
      alert("Wing deleted successfully!");
      fetchWings();
    } catch (err) {
      console.error("Error deleting wing:", err);
      alert(err.response?.data?.message || "Error deleting wing");
    }
  };

  // Edit wing
  const handleEdit = (wing) => {
    setWingName(wing.name);
    setEditId(wing._id);
  };

  const resetForm = () => {
    setWingName("");
    setEditId(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-[#0a3d91]">
        Wings Management
      </h1>

      {/* Add / Update Wing Form */}
      <div className="flex flex-col items-center gap-4 mb-10">
        <label className="font-semibold text-gray-700">
          {editId ? "Update Wing" : "Add New Wing"}
        </label>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row items-center gap-3 w-full max-w-lg"
        >
          <input
            type="text"
            value={wingName}
            onChange={(e) => setWingName(e.target.value)}
            placeholder="Enter wing name (e.g., CodeCrafters, Marketing)"
            className="flex-1 p-3 border border-[#0a3d91] rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-[#2563eb] text-white font-semibold rounded-lg shadow hover:bg-[#1d4ed8] transition disabled:opacity-50"
          >
            {loading ? "Processing..." : (editId ? "Update" : "Add")}
          </button>
          
          {editId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg shadow hover:bg-gray-600 transition"
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      {/* Wings Table */}
      <div className="overflow-x-auto">
        <h2 className="text-lg font-semibold mb-3 text-gray-700">Wings</h2>

        {wings.length === 0 ? (
          <p className="text-center py-6 text-gray-500">No wing added yet.</p>
        ) : (
          <table className="w-full border-2 border-[#0a3d91] rounded-lg overflow-hidden text-sm md:text-base shadow">
            <thead className="bg-[#0a3d91] text-white">
              <tr>
                <th className="py-3 px-4 text-center w-12">#</th>
                <th className="py-3 px-4 text-center">Wing Name</th>
                <th className="py-3 px-4 text-center">Leads</th>
                <th className="py-3 px-4 text-center">Members</th>
                <th className="py-3 px-4 text-center w-48">Action</th>
              </tr>
            </thead>
            <tbody>
              {wings.map((wing, index) => (
                <tr
                  key={wing._id}
                  className="border border-[#0a3d91] hover:bg-blue-50 transition"
                >
                  <td className="text-center py-2 px-3 font-medium">
                    {index + 1}
                  </td>
                  <td className="text-center py-2 px-3 text-blue-700 font-semibold">
                    {wing.name}
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                      {wing.leadCount || 0}
                    </span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                      {wing.memberCount || 0}
                    </span>
                  </td>
                  <td className="text-center py-2 px-3">
                    <div className="flex justify-center gap-2 flex-nowrap">
                      <button
                        onClick={() => handleEdit(wing)}
                        className="px-3 py-1 bg-yellow-400 text-white text-xs rounded-md shadow hover:bg-yellow-500"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(wing._id, wing.name)}
                        className="px-3 py-1 bg-red-500 text-white text-xs rounded-md shadow hover:bg-red-600"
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

      <p className="text-center text-sm text-gray-600 mt-6">
        © 2025 SESS - Software Engineering Student Society. All rights reserved.
      </p>
    </div>
  );
}