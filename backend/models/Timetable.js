const mongoose = require('mongoose')

const timetableSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['teacher', 'student'] },
  day: { type: String, required: true },
  timeSlot: { type: String, required: true },
  subjectId: { type: Number, required: true },
  teacherId: { type: Number, required: true },
  classId: { type: Number },
  sectionId: { type: Number }
})

module.exports = mongoose.model('Timetable', timetableSchema)