import { useEffect, useState } from "react";
import axios from "axios";

export default function Members() {
  const BASE_URL = "http://localhost:5000/api";

  // Leadership state
  const [leadership, setLeadership] = useState([]);
  const [leaderForm, setLeaderForm] = useState({
    name: "",
    position: "",
    image: null,
    facebook: "",
    instagram: "",
    linkedin: "",
  });
  const [editLeaderId, setEditLeaderId] = useState(null);
  const [leaderPreviewImage, setLeaderPreviewImage] = useState("");

  // Members state
  const [members, setMembers] = useState([]);
  const [memberForm, setMemberForm] = useState({
    name: "",
    position: "",
    wing: "",
    isLead: "false",
    image: null,
    facebook: "",
    instagram: "",
    linkedin: "",
  });
  const [editMemberId, setEditMemberId] = useState(null);
  const [memberPreviewImage, setMemberPreviewImage] = useState("");

  const [wings, setWings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchLeaders();
    fetchMembers();
    fetchWings();
  }, []);

  // Fetch leadership members (isLeadership = true)
  const fetchLeaders = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/team-members/leadership`);
      setLeadership(res.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching leaders:", err);
      setError("Failed to load leaders");
    }
  };

  // Fetch wing members only (non-leadership)
  const fetchMembers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/team-members/wing-members`);
      setMembers(res.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching members:", err);
      setError("Failed to load members");
    }
  };

  // Fetch wings
  const fetchWings = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/wings`);
      setWings(res.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching wings:", err);
      setError("Failed to load wings");
    }
  };

  // Leadership Handlers
  const handleLeaderChange = (e) => {
    const { name, value } = e.target;
    setLeaderForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLeaderImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setLeaderForm(prev => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onload = (e) => setLeaderPreviewImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleLeaderSubmit = async (e) => {
    e.preventDefault();
    if (!leaderForm.name || !leaderForm.position) {
      alert("Please fill all required fields for leader");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = new FormData();
      data.append('name', leaderForm.name);
      data.append('position', leaderForm.position);
      data.append('isLeadership', 'true'); // Mark as leadership member
      data.append('isLead', 'false'); // Leadership members are not wing leads
      data.append('instagram', leaderForm.instagram);
      data.append('facebook', leaderForm.facebook);
      data.append('linkedin', leaderForm.linkedin);

      // No wing for leadership members
      data.append('wing', 'null');

      if (leaderForm.image) {
        data.append('image', leaderForm.image);
      }

      let res;
      if (editLeaderId) {
        res = await axios.put(`${BASE_URL}/team-members/${editLeaderId}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setLeadership(leadership.map(l => l._id === editLeaderId ? res.data : l));
        setEditLeaderId(null);
        alert("Leader updated successfully!");
      } else {
        res = await axios.post(`${BASE_URL}/team-members`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setLeadership([...leadership, res.data]);
        alert("Leader added successfully!");
      }

      resetLeaderForm();
    } catch (err) {
      console.error("Error saving leader:", err);
      const errorMsg = err.response?.data?.message || "Error saving leader";
      setError(errorMsg);
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleLeaderDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete leader "${name}"?`)) return;
    
    try {
      await axios.delete(`${BASE_URL}/team-members/${id}`);
      setLeadership(leadership.filter(l => l._id !== id));
      alert("Leader deleted successfully!");
    } catch (err) {
      console.error("Error deleting leader:", err);
      const errorMsg = err.response?.data?.message || "Error deleting leader";
      setError(errorMsg);
      alert(errorMsg);
    }
  };

  const handleLeaderEdit = (leader) => {
    setLeaderForm({
      name: leader.name,
      position: leader.position,
      image: null,
      facebook: leader.socialLinks?.facebook || "",
      instagram: leader.socialLinks?.instagram || "",
      linkedin: leader.socialLinks?.linkedin || ""
    });
    setLeaderPreviewImage(leader.image ? `http://localhost:5000${leader.image}` : "");
    setEditLeaderId(leader._id);
  };

  const resetLeaderForm = () => {
    setLeaderForm({
      name: "",
      position: "",
      image: null,
      facebook: "",
      instagram: "",
      linkedin: "",
    });
    setLeaderPreviewImage("");
    setEditLeaderId(null);
  };

  // Members Handlers
  const handleMemberChange = (e) => {
    const { name, value } = e.target;
    setMemberForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMemberImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMemberForm(prev => ({ ...prev, image: file }));
      const reader = new FileReader();
      reader.onload = (e) => setMemberPreviewImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleMemberSubmit = async (e) => {
    e.preventDefault();
    if (!memberForm.name || !memberForm.position || !memberForm.wing) {
      alert("Please fill all required fields for member");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const data = new FormData();
      data.append('name', memberForm.name);
      data.append('position', memberForm.position);
      data.append('wing', memberForm.wing);
      data.append('isLead', memberForm.isLead);
      data.append('isLeadership', 'false'); // Mark as non-leadership member
      data.append('instagram', memberForm.instagram);
      data.append('facebook', memberForm.facebook);
      data.append('linkedin', memberForm.linkedin);

      if (memberForm.image) {
        data.append('image', memberForm.image);
      }

      let res;
      if (editMemberId) {
        res = await axios.put(`${BASE_URL}/team-members/${editMemberId}`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMembers(members.map(m => m._id === editMemberId ? res.data : m));
        setEditMemberId(null);
        alert("Member updated successfully!");
      } else {
        res = await axios.post(`${BASE_URL}/team-members`, data, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        setMembers([...members, res.data]);
        alert("Member added successfully!");
      }

      resetMemberForm();
    } catch (err) {
      console.error("Error saving member:", err);
      const errorMsg = err.response?.data?.message || "Error saving member";
      setError(errorMsg);
      alert(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleMemberDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete member "${name}"?`)) return;
    
    try {
      await axios.delete(`${BASE_URL}/team-members/${id}`);
      setMembers(members.filter(m => m._id !== id));
      alert("Member deleted successfully!");
    } catch (err) {
      console.error("Error deleting member:", err);
      const errorMsg = err.response?.data?.message || "Error deleting member";
      setError(errorMsg);
      alert(errorMsg);
    }
  };

  const handleMemberEdit = (member) => {
    setMemberForm({
      name: member.name,
      position: member.position,
      wing: member.wing?._id || "",
      isLead: member.isLead?.toString() || "false",
      image: null,
      facebook: member.socialLinks?.facebook || "",
      instagram: member.socialLinks?.instagram || "",
      linkedin: member.socialLinks?.linkedin || ""
    });
    setMemberPreviewImage(member.image ? `http://localhost:5000${member.image}` : "");
    setEditMemberId(member._id);
  };

  const resetMemberForm = () => {
    setMemberForm({
      name: "",
      position: "",
      wing: "",
      isLead: "false",
      image: null,
      facebook: "",
      instagram: "",
      linkedin: "",
    });
    setMemberPreviewImage("");
    setEditMemberId(null);
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "";
    return imagePath.startsWith('/uploads') 
      ? `http://localhost:5000${imagePath}`
      : imagePath;
  };

  // If there's an error, show it
  if (error) {
    return (
      <div className="p-6 bg-gray-50 min-h-screen">
        <div className="max-w-6xl mx-auto bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <strong>Error:</strong> {error}
          <button 
            onClick={() => window.location.reload()} 
            className="ml-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Reload Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-10 text-[#0a3d91]">
        Team Management
      </h1>

      {/* ===== LEADERSHIP SECTION ===== */}
      <div className="max-w-6xl mx-auto mb-12 bg-white shadow-lg rounded-2xl p-6 md:p-8 border border-gray-100">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Society Leadership</h2>
        <p className="text-gray-600 mb-6">Overall society leaders (not associated with any specific wing)</p>
        
        {/* Leadership Form */}
        <form onSubmit={handleLeaderSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={leaderForm.name}
                onChange={handleLeaderChange}
                placeholder="Enter leader's full name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Position *
              </label>
              <input
                type="text"
                name="position"
                value={leaderForm.position}
                onChange={handleLeaderChange}
                placeholder="e.g., President, VP External, General Secretary"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Social Links
              </label>
              <div className="space-y-3">
                <input
                  type="url"
                  name="instagram"
                  value={leaderForm.instagram}
                  onChange={handleLeaderChange}
                  placeholder="Instagram URL"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                />
                <input
                  type="url"
                  name="facebook"
                  value={leaderForm.facebook}
                  onChange={handleLeaderChange}
                  placeholder="Facebook URL"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                />
                <input
                  type="url"
                  name="linkedin"
                  value={leaderForm.linkedin}
                  onChange={handleLeaderChange}
                  placeholder="LinkedIn URL"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                />
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleLeaderImageChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              />
              {leaderPreviewImage && (
                <div className="mt-2">
                  <img 
                    src={leaderPreviewImage} 
                    alt="Preview" 
                    className="w-32 h-32 object-cover rounded-lg border"
                  />
                  <p className="text-xs text-gray-500 mt-1">Image Preview</p>
                </div>
              )}
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#2563eb] text-white font-semibold rounded-lg shadow hover:bg-[#1d4ed8] transition disabled:opacity-50"
            >
              {loading ? "Processing..." : (editLeaderId ? "Update Leader" : "Add Leader")}
            </button>
            
            {editLeaderId && (
              <button
                type="button"
                onClick={resetLeaderForm}
                className="w-full py-3 bg-gray-500 text-white font-semibold rounded-lg shadow hover:bg-gray-600 transition"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        {/* Leadership Table */}
        <div className="overflow-x-auto">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">Leadership Team</h3>
          {leadership.length === 0 ? (
            <p className="text-center py-4 text-gray-500">No leaders added yet.</p>
          ) : (
            <table className="w-full border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-[#0a3d91] text-white">
                  <th className="py-3 px-4 text-left">Image</th>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Position</th>
                  <th className="py-3 px-4 text-left">Social</th>
                  <th className="py-3 px-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {leadership.map((leader) => (
                  <tr key={leader._id} className="border-b border-gray-200 hover:bg-blue-50 transition">
                    <td className="py-3 px-4">
                      <img 
                        src={getImageUrl(leader.image) || "/placeholder-avatar.png"} 
                        alt={leader.name}
                        className="w-12 h-12 object-cover rounded-full"
                      />
                    </td>
                    <td className="py-3 px-4 font-semibold text-gray-800">
                      {leader.name}
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      {leader.position}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        {leader.socialLinks?.instagram && (
                          <span className="text-pink-500 text-xs">IG</span>
                        )}
                        {leader.socialLinks?.facebook && (
                          <span className="text-blue-500 text-xs">FB</span>
                        )}
                        {leader.socialLinks?.linkedin && (
                          <span className="text-blue-700 text-xs">IN</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleLeaderEdit(leader)}
                          className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500 transition text-xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleLeaderDelete(leader._id, leader.name)}
                          className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition text-xs"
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
      </div>

      {/* ===== WING MEMBERS SECTION ===== */}
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-2xl p-6 md:p-8 border border-gray-100">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">Wing Members</h2>
        <p className="text-gray-600 mb-6">Members associated with specific wings (Wing Leads appear first in their wing sections)</p>
        
        {/* Members Form */}
        <form onSubmit={handleMemberSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={memberForm.name}
                onChange={handleMemberChange}
                placeholder="Enter member's full name"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Position *
              </label>
              <input
                type="text"
                name="position"
                value={memberForm.position}
                onChange={handleMemberChange}
                placeholder="e.g., Lead, Member"
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Wing *
              </label>
              <select
                name="wing"
                value={memberForm.wing}
                onChange={handleMemberChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                required
              >
                <option value="">Select Wing</option>
                {wings.map(wing => (
                  <option key={wing._id} value={wing._id}>
                    {wing.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role
              </label>
              <select
                name="isLead"
                value={memberForm.isLead}
                onChange={handleMemberChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              >
                <option value="false">Member</option>
                <option value="true">Wing Lead</option>
              </select>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Profile Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleMemberImageChange}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
              />
              {memberPreviewImage && (
                <div className="mt-2">
                  <img 
                    src={memberPreviewImage} 
                    alt="Preview" 
                    className="w-32 h-32 object-cover rounded-lg border"
                  />
                  <p className="text-xs text-gray-500 mt-1">Image Preview</p>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Social Links
              </label>
              <div className="space-y-3">
                <input
                  type="url"
                  name="instagram"
                  value={memberForm.instagram}
                  onChange={handleMemberChange}
                  placeholder="Instagram URL"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                />
                <input
                  type="url"
                  name="facebook"
                  value={memberForm.facebook}
                  onChange={handleMemberChange}
                  placeholder="Facebook URL"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                />
                <input
                  type="url"
                  name="linkedin"
                  value={memberForm.linkedin}
                  onChange={handleMemberChange}
                  placeholder="LinkedIn URL"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0a3d91]"
                />
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#2563eb] text-white font-semibold rounded-lg shadow hover:bg-[#1d4ed8] transition disabled:opacity-50"
            >
              {loading ? "Processing..." : (editMemberId ? "Update Member" : "Add Member")}
            </button>
            
            {editMemberId && (
              <button
                type="button"
                onClick={resetMemberForm}
                className="w-full py-3 bg-gray-500 text-white font-semibold rounded-lg shadow hover:bg-gray-600 transition"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        {/* Members Table */}
        <div className="overflow-x-auto">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">All Wing Members</h3>
          {members.length === 0 ? (
            <p className="text-center py-4 text-gray-500">No members added yet.</p>
          ) : (
            <table className="w-full border-collapse text-sm md:text-base">
              <thead>
                <tr className="bg-[#0a3d91] text-white">
                  <th className="py-3 px-4 text-left">Image</th>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Position</th>
                  <th className="py-3 px-4 text-left">Wing</th>
                  <th className="py-3 px-4 text-left">Role</th>
                  <th className="py-3 px-4 text-left">Social</th>
                  <th className="py-3 px-4 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member) => (
                  <tr key={member._id} className="border-b border-gray-200 hover:bg-blue-50 transition">
                    <td className="py-3 px-4">
                      <img 
                        src={getImageUrl(member.image) || "/placeholder-avatar.png"} 
                        alt={member.name}
                        className="w-12 h-12 object-cover rounded-full"
                      />
                    </td>
                    <td className="py-3 px-4 font-semibold text-gray-800">
                      {member.name}
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      {member.position}
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium">
                        {member.wing?.name || "No Wing"}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        member.isLead 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {member.isLead ? 'Wing Lead' : 'Member'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        {member.socialLinks?.instagram && (
                          <span className="text-pink-500 text-xs">IG</span>
                        )}
                        {member.socialLinks?.facebook && (
                          <span className="text-blue-500 text-xs">FB</span>
                        )}
                        {member.socialLinks?.linkedin && (
                          <span className="text-blue-700 text-xs">IN</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleMemberEdit(member)}
                          className="px-3 py-1 bg-yellow-400 text-white rounded-md hover:bg-yellow-500 transition text-xs"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleMemberDelete(member._id, member.name)}
                          className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition text-xs"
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
      </div>
    </div>
  );
}