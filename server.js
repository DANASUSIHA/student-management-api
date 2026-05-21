const express = require("express");
const app = express();

const logger = require("./middleware/logger");
const userRoutes = require("./routes/userRoutes");

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use("/", userRoutes);

// Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});