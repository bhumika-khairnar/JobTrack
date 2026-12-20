
const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true,
            trim: true
        },
        position: {
            type: String,
            required: true,
            trim: true
        },
        type: {
            type: String,
            enum: ["Internship", "Full-time", "Part-time"],
            default: "Internship"
        },
        status: {
            type: String,
            enum: ['Applied', 'Interview', 'Offer', 'Rejected'],
            default: 'Applied'
        },
        location: {
            type: String,
            trim: true
        },
        applicationDate: {
            type: Date,
            default: Date.now
        },
        notes: {
            type: String
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Job', jobSchema);
