
const Job = require('../models/Job');

// Get logged-in user's jobs
const getJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ user: req.user.id })
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: jobs.length,
            data: jobs
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Add job for logged-in user
const createJob = async (req, res) => {
    try {
        const job = await Job.create({
            ...req.body,
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            message: 'Job application added successfully!',
            data: job
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Update only logged-in user's job
const updateJob = async (req, res) => {
    try {
        const job = await Job.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job application not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Job application updated successfully!',
            data: job
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Delete only logged-in user's job
const deleteJob = async (req, res) => {
    try {
        const job = await Job.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!job) {
            return res.status(404).json({
                success: false,
                message: 'Job application not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Job application deleted successfully!'
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getJobs,
    createJob,
    updateJob,
    deleteJob
};
