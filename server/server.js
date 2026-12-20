const jobRoutes = require('./routes/jobRoutes');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Job Routes
app.use('/api/jobs', jobRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully!'))
    .catch((error) => console.error('MongoDB Connection Error:', error.message));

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
