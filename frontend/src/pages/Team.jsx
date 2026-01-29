import React, { useState, useEffect } from 'react';
import TeamMemberCard from '../components/TeamMemberCard';
import WingSection from '../components/WingSection';
import axios from 'axios';

export default function Team() {
  const [leadership, setLeadership] = useState([]);
  const [wings, setWings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeamData();
  }, []);

  const fetchTeamData = async () => {
    try {
      const [leadersRes, wingsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/team-members/leadership'),
        axios.get('http://localhost:5000/api/wings')
      ]);

      setLeadership(leadersRes.data);
      
      // Fetch members for each wing
      const wingsWithMembers = await Promise.all(
        wingsRes.data.map(async (wing) => {
          const membersRes = await axios.get(`http://localhost:5000/api/team-members/wing/${wing._id}`);
          return {
            ...wing,
            members: membersRes.data
          };
        })
      );
      
      setWings(wingsWithMembers);
    } catch (error) {
      console.error('Error fetching team data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    return imagePath.startsWith('/uploads') 
      ? `http://localhost:5000${imagePath}`
      : imagePath;
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="animate-pulse">Loading team data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-blue-900 mb-4">Our Team</h1>
          <p className="text-blue-600 text-xl">The people powering SESS behind the scenes</p>
        </div>

        {/* Leadership Section */}
        {leadership.length > 0 && (
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-blue-900 text-center mb-12">Leadership</h2>

            {/* Top Row - 3 members */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center mb-12">
              {leadership.slice(0, 3).map((member) => (
                <TeamMemberCard
                  key={member._id}
                  name={member.name}
                  position={member.position}
                  image={getImageUrl(member.image)}
                  socialLinks={member.socialLinks}
                  isRectangle={true}
                />
              ))}
            </div>

            {/* Bottom Row - 2 members centered */}
            {leadership.length > 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 justify-items-center max-w-2xl mx-auto">
                {leadership.slice(3, 5).map((member) => (
                  <TeamMemberCard
                    key={member._id}
                    name={member.name}
                    position={member.position}
                    image={getImageUrl(member.image)}
                    socialLinks={member.socialLinks}
                    isRectangle={true}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Wings Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-blue-900">Wings</h2>
        </div>

        {/* Wings Sections */}
        {wings.map((wing) => (
          wing.members.length > 0 && (
            <WingSection
              key={wing._id}
              title={wing.name}
              members={wing.members.map(member => ({
                ...member,
                image: getImageUrl(member.image)
              }))}
              columns={4}
              isRectangle={true}
            />
          )
        ))}
      </div>
    </div>
  );
}