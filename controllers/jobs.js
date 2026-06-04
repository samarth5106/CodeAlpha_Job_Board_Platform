const Job = require('../models/jobs');
const Application = require('../models/applications');
const Account = require('../models/accounts');

// ==========================================
// 🔐 AUTHENTICATION CONTROLLERS (WITH TERMINAL DEBUGGING)
// ==========================================

async function handleRegister(req, res) {
    try {
        const { name, email, password, role } = req.body;
        if (!name || !email || !password || !role) {
            return res.status(400).json({ error: "All profile registration items are required" });
        }
        
        const existingUser = await Account.findOne({ email: email.toLowerCase() });
        if (existingUser) return res.status(400).json({ error: "Account with this email already exists" });

        const newAccount = await Account.create({ name, email, password, role });
        return res.status(201).json({ 
            message: "Registration successful!", 
            user: { id: newAccount._id, name: newAccount.name, role: newAccount.role } 
        });
    } catch (err) {
        // 💡 This prints the exact internal database error directly into your VS Code terminal window
        console.error("🔴 DATABASE REGISTRATION CRASH LOG:", err);
        return res.status(500).json({ error: "Auth system failure", details: err.message });
    }
}

async function handleLogin(req, res) {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ error: "Email and password required" });

        const user = await Account.findOne({ email: email.toLowerCase() });
        if (!user || user.password !== password) {
            return res.status(401).json({ error: "Invalid credentials configuration" });
        }

        return res.json({ message: "Login valid", user: { id: user._id, name: user.name, role: user.role } });
    } catch (err) {
        // 💡 This prints the exact internal database login error to your terminal
        console.error("🔴 DATABASE LOGIN CRASH LOG:", err);
        return res.status(500).json({ error: "Auth system failure", details: err.message });
    }
}
// ==========================================
// 🏢 EMPLOYER MANAGEMENT CONTROLLERS
// ==========================================

async function handleCreateNewJob(req, res) {
    try {
        const { title, company, location, salary, description, category, employerId } = req.body;

        if (!title || !company || !location || !salary || !description || !category || !employerId) {
            return res.status(400).json({ error: "Missing parameters or unauthenticated token context" });
        }

        await Job.create({
            employerId, title, company, location, salary, description,
            category: category.toLowerCase().trim()
        });

        return res.status(201).json({ message: "Vacancy published successfully!" });
    } catch (err) {
        return res.status(500).json({ error: "Server processing failure" });
    }
}

async function handleGetEmployerJobs(req, res) {
    try {
        const { employerId } = req.params;
        const myJobs = await Job.find({ employerId }).sort({ createdAt: -1 });
        return res.json(myJobs);
    } catch (err) {
        return res.status(500).json({ error: "Failed to pull specific employer listings" });
    }
}

async function handleUpdateJob(req, res) {
    try {
        const { jobId } = req.params;
        const updated = await Job.findByIdAndUpdate(jobId, req.body, { new: true });
        return res.json({ message: "Job parameters updated successfully", updated });
    } catch (err) {
        return res.status(500).json({ error: "Edit transaction node failed" });
    }
}

async function handleDeleteJob(req, res) {
    try {
        const { jobId } = req.params;
        await Job.findByIdAndDelete(jobId);
        // Cascading wipeout: delete applications linked to this job too
        await Application.deleteMany({ jobId });
        return res.json({ message: "Job listing and related applications dropped cleanly" });
    } catch (err) {
        return res.status(500).json({ error: "Delete sequence tracking failure" });
    }
}

async function handleGetApplicants(req, res) {
    try {
        const { employerId } = req.params;
        // Step A: Grab all jobs posted by this specific employer
        const myJobs = await Job.find({ employerId });
        const jobIds = myJobs.map(j => j._id);

        // Step B: Pull applications matching those specific job IDs and populate job details
        const applicants = await Application.find({ jobId: { $in: jobIds } })
            .populate('jobId', 'title company')
            .sort({ createdAt: -1 });

        return res.json(applicants);
    } catch (err) {
        return res.status(500).json({ error: "Error reading applicant records" });
    }
}

// ==========================================
// 💼 CANDIDATE OPERATIONS
// ==========================================

async function handleGetAllJobs(req, res) {
    try {
        const { category, search } = req.query;
        let filterCondition = {};

        if (category) filterCondition.category = category.toLowerCase().trim();
        if (search) {
            filterCondition.$or = [
                { title: { $regex: search, $options: 'i' } },
                { company: { $regex: search, $options: 'i' } }
            ];
        }

        const listings = await Job.find(filterCondition).sort({ createdAt: -1 });
        return res.json(listings);
    } catch (err) {
        console.error("🔴 JOB BOARD FETCH NETWORK ERROR:", err.message);
        // Returns a structural empty array so the frontend doesn't freeze up during a network blink
        return res.status(200).json([]); 
    }
}

async function handleApplyToJob(req, res) {
    try {
        const { jobId, candidateName, candidateEmail, resumeLink, coverLetter } = req.body;
        if (!jobId || !candidateName || !candidateEmail || !resumeLink) {
            return res.status(400).json({ error: "Missing mandatory candidate application tokens" });
        }

        await Application.create({ jobId, candidateName, candidateEmail, resumeLink, coverLetter });
        return res.status(201).json({ message: "Application routed successfully!" });
    } catch (err) {
        return res.status(500).json({ error: "Application processing failure" });
    }
}

module.exports = {
    handleRegister, handleLogin,
    handleCreateNewJob, handleGetEmployerJobs, handleUpdateJob, handleDeleteJob, handleGetApplicants,
    handleGetAllJobs, handleApplyToJob
};