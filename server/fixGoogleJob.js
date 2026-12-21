const mongoose = require('mongoose');
require('dotenv').config();

const Job = require('./models/Job');

async function fixGoogleJob() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const bhumikaId = new mongoose.Types.ObjectId(
      '6b28eaf414f1670f1c271417'
    );

    const gayatriId = new mongoose.Types.ObjectId(
      '6b28eb9514f1670f1c271418'
    );

    const matches = await Job.find({
      company: 'Google',
      position: 'Software Engineer',
      user: gayatriId
    });

    console.log('Matching Google jobs:', matches.length);

    if (matches.length !== 1) {
      console.log('Expected exactly 1 job. No changes made.');
      return;
    }

    const result = await Job.updateOne(
      {
        _id: matches[0]._id,
        user: gayatriId
      },
      {
        $set: { user: bhumikaId }
      }
    );

    console.log('Applications transferred:', result.modifiedCount);

  } catch (error) {
    console.log('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

fixGoogleJob();