module.exports = {
  port: process.env.PORT || 5001,
  mongoURI: process.env.MONGODB_URI || 'mongodb+srv://gedelalavakumar23cse:5rolXzoOcIhALuiH@cluster0.rx4zo3o.mongodb.net/taskflow?retryWrites=true&w=majority',
  jwtSecret: process.env.JWT_SECRET || 'your_jwt_secret_key_here',
  nodeEnv: process.env.NODE_ENV || 'development'
}; 