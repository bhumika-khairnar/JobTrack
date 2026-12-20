
const express = require('express');
const router = express.Router();

const {
    getJobs,
    createJob,
    updateJob,
    deleteJob
} = require('../controllers/jobController');

// GET all job applications
router.get('/', getJobs);

// POST new job application
router.post('/', createJob);

// PUT update job application
router.put('/:id', updateJob);

// DELETE job application
router.delete('/:id', deleteJob);

module.exports = router;
