

# TalentGrid | Multi-Role Enterprise Job Board Platform

A comprehensive, production-grade full-stack web application engineered to connect employers and candidates seamlessly within a unified dashboard interface. Built on a performance-optimized asynchronous architecture using Node.js, Express, and MongoDB Atlas, TalentGrid enforces distinct role-based session isolation to provide tailored workspaces for both job seekers and corporate recruiters.

The platform implements robust relational database schemas using Mongoose ObjectIds, enabling multi-collection reference mapping, live case-insensitive search queries, full CRUD operations on job postings, and secure user profile isolation.

---

## Key Architectural Features

### 1. Role-Isolated Session Framework

* Dual-Perspective Boundary: Users register under dedicated authentication pathways as either a Candidate or an Employer.
* Dynamic View Rendering: The frontend single-page architecture instantly configures the workspace upon login. Candidates are locked into active browsing feeds, while Employers gain exclusive entry to metrics control panels, application pipelines, and CRUD engines.

### 2. Interactive Candidate Workspace

* Live Query Filtering System: Implements instant, server-side regex parsing allowing candidates to search keywords across titles and company names simultaneously without layout refactors.
* Domain Categorization Chips: Interactive client-side filters query the cloud data cluster dynamically for explicit sub-disciplines (Frontend, Backend, Fullstack).
* Relational Application Dispatcher: Connects candidate profiles directly to target job documents using atomic MongoDB transactions.

### 3. Monitored Employer Control Panel

* Full CRUD Operational Node: Recruiter accounts retain unique authority to publish new positions, alter listing variables on the fly, or delete vacancies entirely.
* Cascading Wipeout Engine: Deleting an active job posting automatically activates a background delete matrix that cleanly drops all candidate application payloads mapped to that specific node, maintaining database integrity.
* Targeted Pipeline Isolation: Restricts incoming candidate lists so that employers only view applications submitted for positions they personally posted.

---

## Technology Stack

* Backend Engine: Node.js (Asynchronous Runtime Environment)
* Web Framework: Express.js (REST API Routing Layer)
* Object Data Modeling (ODM): Mongoose v8+
* Cloud Database Environment: MongoDB Atlas Cluster (Shared Storage Tier)
* Frontend Design Matrix: HTML5, Tailwind CSS Engine (v4 Client-Side Engine), JavaScript (Asynchronous Fetch Architecture & Document Object Model Manipulation)
* Environment Configuration: dotenv

---

## Project Structural Tree

Job_Board_Platform/
├── connect.js          # Asynchronous Mongoose database bridge driver setup
├── index.js            # Central runtime entry engine initializing middleware and routes
├── .env                # Environmental configuration tokens (Port, Cloud Database Keys)
├── .gitignore          # Rules ledger blocking node_modules and keys from repository leaks
├── models/
│   ├── accounts.js     # Validated schema blueprint for User Profiles (Name, Email, Password, Role)
│   ├── jobs.js         # Relational schema map for Job Vacancies (Linked via Employer ObjectId)
│   └── applications.js # Interlinked mapping schema connecting Candidates to specific Job IDs
├── routes/
│   └── jobs.js         # REST routing layer mapping requests to strict controller processing gates
└── controllers/
└── jobs.js         # Core business logic processing auth, listing CRUD, and application streams

---

## Production API Specification Matrix

### Authentication Operations

* POST /api/jobs/register - Compiles a new user identity block; blocks duplicate email addresses
* Request Payload: { "name": "Samarth", "email": "samarth@gmail.com", "password": "...", "role": "candidate" }
* POST /api/jobs/login - Validates credentials and passes user context metrics back to the client
* Request Payload: { "email": "samarth@gmail.com", "password": "..." }

### Candidate Operation Nodes

* GET /api/jobs - Pulls live vacancies sorted chronologically (Supports optional search/category filters)
* Query Parameters: ?category=backend&search=engineer
* POST /api/jobs/apply - Maps candidate profile variables directly into the target vacancy node
* Request Payload: { "jobId": "64f...", "candidateName": "...", "resumeLink": "..." }

### Employer Management Panels

* POST /api/jobs/employer - Publishes a fresh position record explicitly linked to the posting employer
* Request Payload: { "title": "DevOps", "salary": "₹15 LPA", "employerId": "64f..." }
* GET /api/jobs/employer/:employerId - Gathers an isolated list of positions posted only by the specific recruiter
* URL Param: Passed via URL path parameter
* PUT /api/jobs/employer/:jobId - Modifies active parameters inside a specific listing document
* Payload: Target field overrides passed via body payload
* DELETE /api/jobs/employer/:jobId - Drops the job posting and triggers a cascade delete across all related applications
* URL Param: Passed via URL path parameter
* GET /api/jobs/applicants/:employerId - Aggregates all incoming candidate applications matching the employer's jobs
* URL Param: Passed via URL path parameter

---

## Local Station Setup & Initialization

Follow these instructions to spin up a local development instance of the application:

### 1. Replicate the Repository

git clone [https://github.com/YOUR_GITHUB_USERNAME/YOUR_JOB_BOARD_REPO.git](https://www.google.com/search?q=https://github.com/YOUR_GITHUB_USERNAME/YOUR_JOB_BOARD_REPO.git)
cd YOUR_JOB_BOARD_REPO

### 2. Provision Dependencies

npm install

### 3. Configure Local Environmental Safeties

Create a secure file labeled .env in the root working directory and append your specific port allocation and cluster credentials:

PORT=8003
MONGO_URL=mongodb+srv://:@cluster0.wrbdit4.mongodb.net/job_board_db?retryWrites=true&w=majority&appName=Cluster0

Note: If running on a restrictive firewall or network domain where the secure cluster connection drops, append &tlsAllowInvalidCertificates=true to the end of the connection string to allow smooth TLS handshake processing.

### 4. Ignite the Runtime Core

node index.js

Upon setup, your terminal logs will confirm server activation and active cloud database tracking:
Server started and listening on PORT: 8003
MongoDB Connected Successfully for Job Board App

### 5. Launch the Client Platform

Open your browser and navigate to the local environment node:
http://localhost:8003

---
