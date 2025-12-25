const mongoose = require('mongoose');

const careerSchema = new mongoose.Schema({
    jobTitle: { type: String, required: true },
    location: { type: String, required: true },
    jobType: { type: [String], required: true }, 
    datePosted: { type: Date, required: true },
    experience: { type: String, required: true },
    workingHoursStart: { type: String, required: true },
    workingHoursEnd: { type: String, required: true },
    workingDays: { type: String, required: true },
    vacancy: { type: Number, required: true },
    jobDescription: { type: String, required: true },
    salary: { type: String, required: true },
    benefits: { type: String, required: true },
    applicationProcess: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Career', careerSchema);