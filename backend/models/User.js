const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // Make sure you did: npm install bcryptjs

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['buyer', 'seller'], default: 'buyer' },
  shopName: { type: String }, 
  profilePic: { type: String, default: "" }
}, { timestamps: true });

// Registration ke waqt password ko hash (encrypt) karna
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Login ke waqt password compare karna
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Yahan 'model' small 'm' ke saath hona chahiye
module.exports = mongoose.model('User', userSchema);