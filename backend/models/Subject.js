const mongoose = require('mongoose')

const subjectSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  name: { type: String, required: true },
  classId: { type: Number, required: true }
})

module.exports = mongoose.model('Subject', subjectSchema)