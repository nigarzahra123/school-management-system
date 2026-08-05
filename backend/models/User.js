const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, required: true, enum: ['Admin', 'Teacher', 'Student', 'Staff'] },
  classId: { type: Number },
  sectionId: { type: Number },
  subject: { type: String },
  designation: { type: String, enum: ['Librarian', 'Department Head'] }
})

module.exports = mongoose.model('User', userSchema)