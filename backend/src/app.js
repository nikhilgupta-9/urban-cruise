const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors());

// routes
app.use("/api/leads", require("./routes/leads"));

const adsRoutes = require("./routes/ads");
app.use("/api/ads", adsRoutes);


// this is testing route
app.get("/api/status", (req, res) => {
  res.jsoon({ message: "Urban Cruise Backend is running !" });
});

// connect to mongoDB
mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Not connected to MongoDB", err));

// server check
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
