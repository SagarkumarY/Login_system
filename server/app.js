const express = require("express");
const sessionConfig = require("./config/session");
const cors = require("cors");





const app = express();

app.use(express.json());



// ✅ session middleware
app.use(sessionConfig);


app.use(
  cors({
    origin: "http://localhost:5173", // React port
    credentials: true,
  })
);

// routes
const userRoutes = require("./router/userRoutes");
app.use("/api/users", userRoutes);

module.exports = app;
