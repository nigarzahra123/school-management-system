const mongoose = require('mongoose')

const resultSchema = new mongoose.Schema({
  studentId: { type: Number, required: true },
  classId: { type: Number, required: true },
  sectionId: { type: Number, required: true },
  subjectId: { type: Number, required: true },
  marksObtained: { type: Number, required: true },
  totalMarks: { type: Number, required: true },
  percentage: { type: Number, required: true }
})

module.exports = mongoose.model('Result', resultSchema)