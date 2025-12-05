const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');
const messageRoutes = require('./src/routes/messageRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect MongoDB
connectDB();

// Routes
app.use('/api/messages', messageRoutes);

// Test
app.get('/', (req, res) => {
    res.send("Server Connected Successfully ✔");
});

module.exports = app;
