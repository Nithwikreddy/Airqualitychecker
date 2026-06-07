const express = require('express');
const jwt = require('jwt-simple');
const config = require('../config/config');
const userModel = require('../models/userModel');

const router = express.Router();

// POST /api/auth/signup
router.post('/signup', async (req, res) => {
  const { username, email, password, confirmPassword } = req.body || {};

  if (!username || !email || !password || !confirmPassword) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (password !== confirmPassword) {
    return res.status(400).json({ message: 'Passwords do not match' });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }

  try {
    // Check for existing user/email
    if (await userModel.findUserByUsername(username)) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    if (await userModel.findUserByEmail(email)) {
      return res.status(400).json({ message: 'Email already exists' });
    }

    const user = await userModel.createUser(username, email, password);
    const token = jwt.encode({ id: user._id, username: user.username }, config.JWT_SECRET);

    const safeUser = { id: user._id, username: user.username, email: user.email, createdAt: user.createdAt };

    return res.status(201).json({ message: 'User registered successfully', token, user: safeUser });
  } catch (err) {
    console.error('Signup error:', err);
    return res.status(500).json({ message: 'Error creating user' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body || {};

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    const user = await userModel.findUserByUsername(username);
    if (!user) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const isValid = userModel.verifyPassword(password, user.password);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid username or password' });
    }

    const token = jwt.encode({ id: user._id, username: user.username }, config.JWT_SECRET);
    const safeUser = { id: user._id, username: user.username, email: user.email };
    return res.json({ message: 'Login successful', token, user: safeUser });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Login failed' });
  }
});

module.exports = router;
