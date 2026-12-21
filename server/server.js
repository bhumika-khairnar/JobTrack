const jobRoutes = require('./routes/jobRoutes');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Auth Routes
const authRoutes = require('./routes/authRoutes');

// Job Routes
app.use('/api/jobs', jobRoutes);

// Authentication Routes
app.use('/api/auth', authRoutes);


// MongoDB Connection
console.log('MongoDB URI exists:', !!process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully!');
        console.log('MongoDB Ready State:', mongoose.connection.readyState);
    })
    .catch((error) => {
        console.error('MongoDB Connection Error:', error.message);
    });


// Welcome API
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to JobTrack API!'
    });
});

// Health Check API
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'JobTrack Backend is running successfully!'
    });
});

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`JobTrack Server running on port ${PORT}`);
});
