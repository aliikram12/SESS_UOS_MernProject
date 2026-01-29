import TeamMemberCard from "./TeamMemberCard";

export default function WingSection({ title, members, columns = 4, isRectangle = false }) {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-1 md:grid-cols-3 lg:grid-cols-5'
  };

  // Sort members: Wing Leads first, then regular members
  const sortedMembers = [...members].sort((a, b) => {
    if (a.isLead && !b.isLead) return -1;
    if (!a.isLead && b.isLead) return 1;
    return 0;
  });

  return (
    <div className="mb-16">
      <h2 className="text-3xl font-bold text-blue-900 text-center mb-12">{title}</h2>
      
      {/* All members in one grid - Wing Leads will appear first automatically */}
      <div className={`grid ${gridCols[columns]} gap-8 justify-items-center`}>
        {sortedMembers.map((member) => (
          <TeamMemberCard
            key={member._id}
            name={member.name}
            position={member.position}
            image={member.image}
            socialLinks={member.socialLinks}
            isRectangle={isRectangle}
            isLead={member.isLead}
          />
        ))}
      </div>
    </div>
  );
}