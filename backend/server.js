require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const cors = require("cors");
// const connectDB = require("./db/db");
const port = process.env.PORT;
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use("/", authRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, tlsCAFile: `global-bundle.pem`})
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Test Route


// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
app.get('/testing', (req, res) => {
  res.send(`API is running...on http://localhost:${PORT}`);
});
// app.listen(port, () => {
//   console.log(`Server running onyy port: ${port}`);
// });