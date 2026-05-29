const Job = require('../models/jobs');
const Application = require('../models/applications');

// 1. Employer Action: Post a New Job opening
async function handleCreateNewJob(req, res) {
    try {
        const { title, company, location, salary, description, category } = req.body;

        if (!title || !company || !location || !salary || !description || !category) {
            return res.status(400).json({ error: "All profile fields are required to post a job opening" });
        }

        const newJob = await Job.create({
            title,
            company,
            location,
            salary,
            description,
            category: category.toLowerCase().trim() // Normalize for easy filtering later
        });

        return res.status(201).json({ message: "Vacancy published successfully!", jobId: newJob._id });
    } catch (err) {
        console.error("Error creating job:", err);
        return res.status(500).json({ error: "Internal server processing failure" });
    }
}

// 2. Candidate Action: Fetch openings (Supports optional category filter query string!)
// Example: GET /api/jobs  (Fetches all)  OR  GET /api/jobs?category=backend (Filters)
async function handleGetAllJobs(req, res) {
    try {
        const { category } = req.query; // Capture URL query params if present
        let filterCondition = {};

        if (category) {
            filterCondition.category = category.toLowerCase().trim();
        }

        const listings = await Job.find(filterCondition).sort({ createdAt: -1 }); // Newest jobs first
        return res.json(listings);
    } catch (err) {
        console.error("Error gathering job data:", err);
        return res.status(500).json({ error: "Internal server processing failure" });
    }
}

// 3. Candidate Action: Submit an application for a specific vacancy position
async function handleApplyToJob(req, res) {
    try {
        const { jobId, candidateName, candidateEmail, resumeLink, coverLetter } = req.body;

        if (!jobId || !candidateName || !candidateEmail || !resumeLink) {
            return res.status(400).json({ error: "Job ID, candidate details, and resume link are required" });
        }

        // Validate if the target job opening actually exists before accepting application
        const parentJobExists = await Job.findById(jobId);
        if (!parentJobExists) {
            return res.status(404).json({ error: "Target job listing node not found" });
        }

        const newApplication = await Application.create({
            jobId,
            candidateName,
            candidateEmail,
            resumeLink,
            coverLetter: coverLetter || ""
        });

        return res.status(201).json({ message: "Application routed successfully!", applicationId: newApplication._id });
    } catch (err) {
        console.error("Error executing application transaction:", err);
        return res.status(500).json({ error: "Internal server processing failure" });
    }
}

module.exports = {
    handleCreateNewJob,
    handleGetAllJobs,
    handleApplyToJob,
};