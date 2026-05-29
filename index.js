require('dotenv').config();
const express = require("express");
const { connectToMongoDB } = require("./connect");
const jobRouter = require("./routes/jobs"); // <-- 1. Import Router

const app = express();
const PORT = process.env.PORT || 8003;

connectToMongoDB(process.env.MONGO_URL)
    .then(() => console.log("MongoDB Connected Successfully for Job Board App"))
    .catch((err) => console.error("MongoDB Connection Error:", err));

app.use(express.json());
app.use(express.static("public"));

// 2. Bind application routes onto active middle layers
app.use("/api/jobs", jobRouter);

app.listen(PORT, () => console.log(`Job Platform Server listening on PORT: ${PORT}`));