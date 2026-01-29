const express = require('express');
const router = express.Router();
const Announcement = require('../models/Announcement');
const Event = require('../models/Event');
const Wing = require('../models/Wing');
const TeamMember = require('../models/TeamMember');
const Media = require('../models/Media');
const Contact = require('../models/Contact');

// Get dashboard statistics - Exactly 6 cards
router.get('/stats', async (req, res) => {
  try {
    // Get counts for exactly 6 modules
    const [
      announcementsCount,
      eventsCount,
      wingsCount,
      teamMembersCount,
      mediaCount,
      contactCount
    ] = await Promise.all([
      // Announcements - /api/announcements
      Announcement.countDocuments({ isActive: true }),
      
      // Events - /api/events
      Event.countDocuments(),
      
      // Wings - /api/wings
      Wing.countDocuments(),
      
      // Team Members - /api/team-members
      TeamMember.countDocuments(),
      
      // Media - /api/media
      Media.countDocuments(),
      
      // Contact - /api/contact
      Contact.countDocuments()
    ]);

    const stats = [
      {
        label: 'Announcements',
        value: announcementsCount
      },
      {
        label: 'Events',
        value: eventsCount
      },
      {
        label: 'Wings',
        value: wingsCount
      },
      {
        label: 'Team Members',
        value: teamMembersCount
      },
      {
        label: 'Media',
        value: mediaCount
      },
      {
        label: 'Contact',
        value: contactCount
      }
    ];

    res.json(stats);
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ 
      message: 'Error fetching dashboard statistics',
      error: error.message 
    });
  }
});

module.exports = router;