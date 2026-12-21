
const mongoose = require('mongoose');
require('dotenv').config();

const User = require('./models/User');
const Job = require('./models/Job');

const migrateJobs = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected');

        // Find Bhumika's account
        const user = await User.findOne({
            name: 'Bhumika Khairnar'
        });

        if (!user) {
            console.log('Bhumika account not found!');
            return;
        }

        console.log('User ID:', user._id.toString());

        // Assign old jobs without a user to Bhumika
        const result = await Job.updateMany(
            {
                $or: [
                    { user: { $exists: false } },
                    { user: null }
                ]
            },
            {
                $set: { user: user._id }
            }
        );

        console.log('Applications updated:', result.modifiedCount);
        const myJobs = await Job.countDocuments({ user: user._id });
        const totalJobs = await Job.countDocuments();
        console.log('Total applications:', totalJobs);
        console.log('Bhumika applications:', myJobs);

    } catch (error) {
        console.error('Migration Error:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

migrateJobs();
