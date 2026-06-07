module.exports = {
  JWT_SECRET: 'your_jwt_secret_key_change_this_in_production',
  JWT_EXPIRATION: '7d',
  PORT: 5000,
  OPENWEATHER_KEY: process.env.OPENWEATHER_KEY || '3aae0e2391923ca43e9dfa5efa345ec9',
  MONGODB_URL: process.env.MONGODB_URI || 'mongodb://localhost:27017/aq'
};