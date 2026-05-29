const express = require('express');
const { handleCreateNewJob, handleGetAllJobs, handleApplyToJob } = require('../controllers/jobs');

const router = express.Router();

// Maps to: GET /api/jobs (Fetch or query search) & POST /api/jobs (Publish a listing)
router.get('/', handleGetAllJobs);
router.post('/', handleCreateNewJob);

// Maps to: POST /api/jobs/apply
router.post('/apply', handleApplyToJob);

module.exports = router;