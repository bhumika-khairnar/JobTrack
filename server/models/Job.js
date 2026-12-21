const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        company: {
            type: String,
            required: true,
            trim: true,
            minlength: [2, 'Company name must be at least 2 characters']
        },

        position: {
            type: String,
            required: true,
            trim: true,
            minlength: [2, 'Job position must be at least 2 characters']
        },

        type: {
            type: String,
            enum: ['Internship', 'Full-time', 'Part-time'],
            default: 'Internship'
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
            type: String,
            trim: true,
            maxlength: [500, 'Notes cannot exceed 500 characters']
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Job', jobSchema);
