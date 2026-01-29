const express = require('express');
const Wing = require('../models/Wing');
const TeamMember = require('../models/TeamMember');

const router = express.Router();

// Get all wings with member counts
router.get('/', async (req, res) => {
  try {
    const wings = await Wing.find().sort({ name: 1 });
    
    // Get member counts for each wing
    const wingsWithCounts = await Promise.all(
      wings.map(async (wing) => {
        const memberCount = await TeamMember.countDocuments({ wing: wing._id });
        const leadCount = await TeamMember.countDocuments({ 
          wing: wing._id, 
          isLead: true 
        });
        
        return {
          ...wing.toObject(),
          memberCount,
          leadCount
        };
      })
    );
    
    res.json(wingsWithCounts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get wing by ID
router.get('/:id', async (req, res) => {
  try {
    const wing = await Wing.findById(req.params.id);
    if (!wing) return res.status(404).json({ message: 'Wing not found' });
    res.json(wing);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create new wing
router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;
    
    if (!name) {
      return res.status(400).json({ message: 'Wing name is required' });
    }

    const existingWing = await Wing.findOne({ name });
    if (existingWing) {
      return res.status(400).json({ message: 'Wing with this name already exists' });
    }

    const wing = new Wing({
      name,
      description: description || ''
    });

    const newWing = await wing.save();
    res.status(201).json(newWing);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update wing
router.put('/:id', async (req, res) => {
  try {
    const { name, description } = req.body;
    
    const wing = await Wing.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true, runValidators: true }
    );

    if (!wing) return res.status(404).json({ message: 'Wing not found' });
    res.json(wing);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete wing
router.delete('/:id', async (req, res) => {
  try {
    // Check if wing has members
    const memberCount = await TeamMember.countDocuments({ wing: req.params.id });
    if (memberCount > 0) {
      return res.status(400).json({ 
        message: 'Cannot delete wing that has members. Please delete members first.' 
      });
    }

    const wing = await Wing.findByIdAndDelete(req.params.id);
    if (!wing) return res.status(404).json({ message: 'Wing not found' });
    res.json({ message: 'Wing deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;