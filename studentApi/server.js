let express = require("express");
let mongoose = require("mongoose");
require("dotenv").config();
let logger = require("./middleware/logger");

let studentRoutes = require("./routes/studentRoutes");

let app = express();

// Middleware
app.use(express.json());
app.use(logger);

// Student routes
app.use("/api/students", studentRoutes);

// MongoDB connection
mongoose
  .connect(process.env.DBURL)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => {
    console.log("MongoDB connection error:", error);
  });

// Start server
app.listen(process.env.PORT, () => {
  console.log("Server is running on port" + process.env.PORT);
});
