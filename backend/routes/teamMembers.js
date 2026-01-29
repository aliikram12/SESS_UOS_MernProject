const express = require('express');
const TeamMember = require('../models/TeamMember');
const Wing = require('../models/Wing');

module.exports = (upload) => {
  const router = express.Router();

  // Get all team members with wing details
  router.get('/', async (req, res) => {
    try {
      const members = await TeamMember.find()
        .populate('wing', 'name')
        .sort({ isLeadership: -1, isLead: -1, order: 1, name: 1 });
      res.json(members);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get team members by wing
  router.get('/wing/:wingId', async (req, res) => {
    try {
      const members = await TeamMember.find({ 
        wing: req.params.wingId,
        isLeadership: false // Exclude leadership members from wings
      })
        .populate('wing', 'name')
        .sort({ isLead: -1, order: 1, name: 1 });
      res.json(members);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get leadership members (isLeadership = true)
  router.get('/leadership', async (req, res) => {
    try {
      const leaders = await TeamMember.find({ isLeadership: true })
        .sort({ order: 1, name: 1 });
      res.json(leaders);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get wing members only (non-leadership)
  router.get('/wing-members', async (req, res) => {
    try {
      const members = await TeamMember.find({ isLeadership: false })
        .populate('wing', 'name')
        .sort({ isLead: -1, order: 1, name: 1 });
      res.json(members);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get team member by ID
  router.get('/:id', async (req, res) => {
    try {
      const member = await TeamMember.findById(req.params.id).populate('wing', 'name');
      if (!member) return res.status(404).json({ message: 'Team member not found' });
      res.json(member);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Create new team member
  router.post('/', upload.single('image'), async (req, res) => {
    try {
      const { name, position, wing, isLead, isLeadership, order, instagram, facebook, linkedin } = req.body;
      
      if (!name || !position) {
        return res.status(400).json({ 
          message: 'Name and position are required' 
        });
      }

      const isLeadershipMember = isLeadership === 'true';
      const isWingLead = isLead === 'true';

      // For leadership members, wing is not required
      // For wing members, wing is required
      if (!isLeadershipMember && !wing) {
        return res.status(400).json({ 
          message: 'Wing is required for wing members' 
        });
      }

      // Check if wing exists (if provided)
      if (wing && wing !== 'null') {
        const wingExists = await Wing.findById(wing);
        if (!wingExists) {
          return res.status(400).json({ message: 'Invalid wing' });
        }
      }

      let imageUrl = '';
      if (req.file) {
        imageUrl = `/uploads/team-members/${req.file.filename}`;
      }

      const member = new TeamMember({
        name,
        position,
        wing: isLeadershipMember ? null : wing, // Set to null for leadership
        image: imageUrl,
        isLead: isWingLead,
        isLeadership: isLeadershipMember,
        order: order || 0,
        socialLinks: {
          instagram: instagram || '',
          facebook: facebook || '',
          linkedin: linkedin || ''
        }
      });

      const newMember = await member.save();
      await newMember.populate('wing', 'name');
      res.status(201).json(newMember);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // Update team member
  router.put('/:id', upload.single('image'), async (req, res) => {
    try {
      const { name, position, wing, isLead, isLeadership, order, instagram, facebook, linkedin } = req.body;
      
      const isLeadershipMember = isLeadership === 'true';
      const isWingLead = isLead === 'true';

      // For wing members, wing is required
      if (!isLeadershipMember && !wing) {
        return res.status(400).json({ 
          message: 'Wing is required for wing members' 
        });
      }

      // Check if wing exists (if provided)
      if (wing && wing !== 'null') {
        const wingExists = await Wing.findById(wing);
        if (!wingExists) {
          return res.status(400).json({ message: 'Invalid wing' });
        }
      }

      const updateData = {
        name,
        position,
        wing: isLeadershipMember ? null : wing,
        isLead: isWingLead,
        isLeadership: isLeadershipMember,
        order: order || 0,
        socialLinks: {
          instagram: instagram || '',
          facebook: facebook || '',
          linkedin: linkedin || ''
        }
      };

      if (req.file) {
        updateData.image = `/uploads/team-members/${req.file.filename}`;
      }

      const member = await TeamMember.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      ).populate('wing', 'name');

      if (!member) return res.status(404).json({ message: 'Team member not found' });
      res.json(member);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // Delete team member
  router.delete('/:id', async (req, res) => {
    try {
      const member = await TeamMember.findByIdAndDelete(req.params.id);
      if (!member) return res.status(404).json({ message: 'Team member not found' });
      res.json({ message: 'Team member deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  return router;
};