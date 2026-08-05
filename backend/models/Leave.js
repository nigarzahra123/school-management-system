const mongoose = require('mongoose')

const leaveSchema = new mongoose.Schema({
  applicantId: { type: Number, required: true },
  applicantName: { type: String, required: true },
  applicantRole: { type: String, required: true, enum: ['Student', 'Teacher'] },
  reason: { type: String, required: true },
  fromDate: { type: String, required: true },
  toDate: { type: String, required: true },
  status: { type: String, required: true, default: 'Pending' },
  appliedDate: { type: String, required: true }
})

module.exports = mongoose.model('Leave', leaveSchema)