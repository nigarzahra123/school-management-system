const mongoose = require('mongoose')

const attendanceSchema = new mongoose.Schema({
  studentId: { type: Number, required: true },
  classId: { type: Number, required: true },
  sectionId: { type: Number, required: true },
  date: { type: String, required: true },
  status: { type: String, required: true }
})

module.exports = mongoose.model('Attendance', attendanceSchema)