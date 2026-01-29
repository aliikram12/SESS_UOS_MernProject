const express = require('express');
const router = express.Router();
const Media = require('../models/Media');

module.exports = (upload) => {
  // Get all media items
  router.get('/', async (req, res) => {
    try {
      const mediaItems = await Media.find().sort({ createdAt: -1 });
      res.json(mediaItems);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Get media by category
  router.get('/category/:category', async (req, res) => {
    try {
      const { category } = req.params;
      const mediaItems = await Media.find({ category }).sort({ createdAt: -1 });
      res.json(mediaItems);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  // Add new media
  router.post('/', upload.single('file'), async (req, res) => {
    try {
      const { category, description } = req.body;
      
      if (!req.file) {
        return res.status(400).json({ message: 'File is required' });
      }

      const media = new Media({
        file: req.file.filename,
        originalName: req.file.originalname,
        category,
        description,
        fileType: req.file.mimetype.startsWith('image/') ? 'image' : 'video'
      });

      const savedMedia = await media.save();
      res.status(201).json(savedMedia);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // Update media
  router.put('/:id', upload.single('file'), async (req, res) => {
    try {
      const { category, description } = req.body;
      const updateData = { category, description };

      if (req.file) {
        updateData.file = req.file.filename;
        updateData.originalName = req.file.originalname;
        updateData.fileType = req.file.mimetype.startsWith('image/') ? 'image' : 'video';
      }

      const updatedMedia = await Media.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      );

      if (!updatedMedia) {
        return res.status(404).json({ message: 'Media not found' });
      }

      res.json(updatedMedia);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  });

  // Delete media
  router.delete('/:id', async (req, res) => {
    try {
      const media = await Media.findByIdAndDelete(req.params.id);
      if (!media) {
        return res.status(404).json({ message: 'Media not found' });
      }
      res.json({ message: 'Media deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });

  return router;
};