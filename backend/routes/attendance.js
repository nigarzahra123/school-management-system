const express = require('express')
const router = express.Router()
const Attendance = require('../models/Attendance')

// GET all attendance records
router.get('/', async (req, res) => {
  try {
    const records = await Attendance.find()
    res.json(records)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// POST create new attendance record
router.post('/', async (req, res) => {
  try {
    const record = new Attendance(req.body)
    const saved = await record.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

module.exports = router