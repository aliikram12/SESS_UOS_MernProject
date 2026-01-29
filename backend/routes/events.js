const express = require('express');
const Event = require('../models/Event');
const path = require('path');

module.exports = (upload) => {
  const router = express.Router();

  // Get all events
  router.get('/', async (req, res) => {
    try {
      const events = await Event.find().sort({ date: 1 });
      res.json(events);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get event by ID
  router.get('/:id', async (req, res) => {
    try {
      const event = await Event.findById(req.params.id);
      if (!event) return res.status(404).json({ message: 'Event not found' });
      res.json(event);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Create new event with image upload
  router.post('/', upload.single('image'), async (req, res) => {
    try {
      console.log('Received form data:', req.body);
      console.log('Received file:', req.file);

      // Check required fields
      if (!req.body.title || !req.body.category || !req.body.date || !req.body.description) {
        return res.status(400).json({ 
          message: 'All fields are required: title, category, date, description' 
        });
      }

      let imageUrl = 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=400&h=300&fit=crop'; // Default image

      if (req.file) {
        imageUrl = `/uploads/${req.file.filename}`;
      }

      const event = new Event({
        title: req.body.title,
        category: req.body.category,
        date: req.body.date,
        image: imageUrl,
        description: req.body.description
      });

      const newEvent = await event.save();
      res.status(201).json(newEvent);
    } catch (error) {
      console.error('Error creating event:', error);
      res.status(400).json({ message: error.message });
    }
  });

  // Update event with image upload
  router.put('/:id', upload.single('image'), async (req, res) => {
    try {
      console.log('Update form data:', req.body);
      
      const updateData = {
        title: req.body.title,
        category: req.body.category,
        date: req.body.date,
        description: req.body.description
      };

      if (req.file) {
        updateData.image = `/uploads/${req.file.filename}`;
      }

      const event = await Event.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true, runValidators: true }
      );

      if (!event) return res.status(404).json({ message: 'Event not found' });
      res.json(event);
    } catch (error) {
      console.error('Error updating event:', error);
      res.status(400).json({ message: error.message });
    }
  });

  // Delete event
  router.delete('/:id', async (req, res) => {
    try {
      const event = await Event.findByIdAndDelete(req.params.id);
      if (!event) return res.status(404).json({ message: 'Event not found' });
      res.json({ message: 'Event deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  return router;
};