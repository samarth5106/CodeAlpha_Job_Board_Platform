const express = require('express');
const { 
    handleRegister, handleLogin,
    handleCreateNewJob, handleGetEmployerJobs, handleUpdateJob, handleDeleteJob, handleGetApplicants,
    handleGetAllJobs, handleApplyToJob 
} = require('../controllers/jobs');

const router = express.Router();

// Auth Endpoints
router.post('/register', handleRegister);
router.post('/login', handleLogin);

// Candidate Actions
router.get('/', handleGetAllJobs);
router.post('/apply', handleApplyToJob);

// Employer Actions
router.post('/employer', handleCreateNewJob);
router.get('/employer/:employerId', handleGetEmployerJobs);
router.put('/employer/:jobId', handleUpdateJob);
router.delete('/employer/:jobId', handleDeleteJob);
router.get('/applicants/:employerId', handleGetApplicants);

module.exports = router;