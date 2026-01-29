const express = require('express');
const router = express.Router();
const Announcement = require('../models/Announcement');

module.exports = (upload) => {
  // Get all active announcements
  router.get('/', async (req, res) => {
    try {
      const announcements = await Announcement.find({ isActive: true }).sort({ createdAt: -1 });
      res.json(announcements);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get announcements by type
  router.get('/type/:type', async (req, res) => {
    try {
      const { type } = req.params;
      const announcements = await Announcement.find({ 
        type, 
        isActive: true 
      }).sort({ createdAt: -1 });
      res.json(announcements);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get all announcements (for admin) - INCLUDING INACTIVE
  router.get('/all', async (req, res) => {
    try {
      const announcements = await Announcement.find().sort({ createdAt: -1 });
      res.json(announcements);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Add new announcement
  router.post('/', upload.single('image'), async (req, res) => {
    try {
      const { title, shortDescription, longDescription, type, eventDate } = req.body;
      
      if (!req.file) {
        return res.status(400).json({ message: 'Image is required' });
      }

      const announcement = new Announcement({
        title,
        shortDescription,
        longDescription,
        image: req.file.filename,
        type,
        eventDate: type !== 'announcement' ? eventDate : null
      });

      const savedAnnouncement = await announcement.save();
      res.status(201).json(savedAnnouncement);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // Update announcement
  router.put('/:id', upload.single('image'), async (req, res) => {
    try {
      const { title, shortDescription, longDescription, type, eventDate } = req.body;
      
      const updateData = {
        title,
        shortDescription,
        longDescription,
        type,
        eventDate: type !== 'announcement' ? eventDate : null
      };

      if (req.file) {
        updateData.image = req.file.filename;
      }

      const updatedAnnouncement = await Announcement.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      );

      if (!updatedAnnouncement) {
        return res.status(404).json({ message: 'Announcement not found' });
      }

      res.json(updatedAnnouncement);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // DELETE announcement - HARD DELETE (COMPLETELY REMOVE FROM DATABASE)
  router.delete('/:id', async (req, res) => {
    try {
      const announcement = await Announcement.findByIdAndDelete(req.params.id);

      if (!announcement) {
        return res.status(404).json({ message: 'Announcement not found' });
      }

      res.json({ 
        success: true,
        message: 'Announcement deleted successfully' 
      });
    } catch (error) {
      res.status(500).json({ 
        success: false,
        message: error.message 
      });
    }
  });

  return router;
};