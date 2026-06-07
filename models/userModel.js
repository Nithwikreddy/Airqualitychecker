const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now }
  },
  { versionKey: false }
);

const User = mongoose.models.User || mongoose.model('User', userSchema);

const findUserByUsername = (username) => {
  return User.findOne({ username }).lean();
};

const findUserByEmail = (email) => {
  return User.findOne({ email: email.toLowerCase() }).lean();
};

const createUser = async (username, email, password) => {
  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    username,
    email,
    password: hashedPassword
  });

  return user.toObject();
};

const verifyPassword = (plain, hashed) => {
  return bcrypt.compareSync(plain, hashed);
};

module.exports = {
  findUserByUsername,
  findUserByEmail,
  createUser,
  verifyPassword
};