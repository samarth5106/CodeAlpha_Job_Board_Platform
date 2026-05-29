const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
    // 🔗 Yeh batayega ki application kis job ke liye aayi hai
    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'job',
        required: true
    },
    candidateName: {
        type: String,
        required: true,
        trim: true
    },
    candidateEmail: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    resumeLink: {
        type: String, // Abhi ke liye hum frontend se drive link ya text input lenge
        required: true
    },
    coverLetter: {
        type: String
    }
}, { timestamps: true });

const Application = mongoose.model('application', applicationSchema);
module.exports = Application;