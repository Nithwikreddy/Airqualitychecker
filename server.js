const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const config = require('./config/config');
const airRoutes = require('./routes/air');
const authMiddleware = require('./middleware/authMiddleware');

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Serve static files from public and project root (keeps existing files working)
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname)));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/air', authMiddleware, airRoutes);

// Fallback to index.html
app.get('/', (req, res) => {
	return res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const startServer = async () => {
	try {
		await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/aq');

		app.listen(config.PORT, () => {
			console.log(`Server running on http://localhost:${config.PORT}`);
			console.log('Connected to MongoDB');
		});
	} catch (error) {
		console.error('MongoDB connection failed:', error);
		process.exit(1);
	}
};

startServer();