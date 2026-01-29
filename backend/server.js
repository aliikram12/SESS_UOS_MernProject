const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Ensure upload directories exist
const uploadDirs = ['uploads', 'uploads/team-members', 'uploads/media', 'uploads/announcements'];
uploadDirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

// Static file serving
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/uploads/team-members', express.static(path.join(__dirname, 'uploads/team-members')));
app.use('/uploads/media', express.static(path.join(__dirname, 'uploads/media')));
app.use('/uploads/announcements', express.static(path.join(__dirname, 'uploads/announcements')));

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/sess-events', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

// Multer configurations
const eventStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'event-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const eventUpload = multer({ 
  storage: eventStorage,
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

const teamMemberStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/team-members/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'member-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const teamMemberUpload = multer({ 
  storage: teamMemberStorage,
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

const mediaStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/media/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const fileExtension = path.extname(file.originalname);
    cb(null, 'media-' + uniqueSuffix + fileExtension);
  }
});

const mediaUpload = multer({ 
  storage: mediaStorage,
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image and video files are allowed!'), false);
    }
  },
  limits: {
    fileSize: 10 * 1024 * 1024
  }
});

// NEW: Multer configuration for announcements
const announcementStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/announcements/')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'announcement-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const announcementUpload = multer({ 
  storage: announcementStorage,
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});

// Test route to check file serving
app.get('/api/test-files', (req, res) => {
  const mediaDir = path.join(__dirname, 'uploads/media');
  fs.readdir(mediaDir, (err, files) => {
    if (err) {
      return res.status(500).json({ 
        error: 'Cannot read media directory',
        path: mediaDir 
      });
    }
    res.json({ 
      message: 'Files in media directory',
      files: files,
      directory: mediaDir
    });
  });
});

// Import Routes
const eventRoutes = require('./routes/events');
const wingRoutes = require('./routes/wings');
const teamMemberRoutes = require('./routes/teamMembers');
const mediaRoutes = require('./routes/media');
const contactRoutes = require('./routes/contact');
const announcementRoutes = require('./routes/announcements');
const dashboardRoutes = require('./routes/dashboard'); // ✅ ADD DASHBOARD ROUTES

// Routes
app.use('/api/events', eventRoutes(eventUpload));
app.use('/api/wings', wingRoutes);
app.use('/api/team-members', teamMemberRoutes(teamMemberUpload));
app.use('/api/media', mediaRoutes(mediaUpload));
app.use('/api/contact', contactRoutes);
app.use('/api/announcements', announcementRoutes(announcementUpload));
app.use('/api/dashboard', dashboardRoutes); // ✅ ADD DASHBOARD ROUTES

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'File too large. Maximum size is 10MB.' });
    }
  }
  console.error('Server Error:', error);
  res.status(500).json({ message: error.message });
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running successfully',
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Static files served from: ${path.join(__dirname, 'uploads')}`);
});