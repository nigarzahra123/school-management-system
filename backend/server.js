const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB connection error:', err))

const userRoutes = require('./routes/users')
app.use('/api/users', userRoutes)
const classRoutes = require('./routes/classes')
app.use('/api/classes', classRoutes)

const sectionRoutes = require('./routes/sections')
app.use('/api/sections', sectionRoutes)
const branchRoutes = require('./routes/branches')
app.use('/api/branches', branchRoutes)

const subjectRoutes = require('./routes/subjects')
app.use('/api/subjects', subjectRoutes)
const attendanceRoutes = require('./routes/attendance')
app.use('/api/attendance', attendanceRoutes)
const resultRoutes = require('./routes/results')
app.use('/api/results', resultRoutes)
const timetableRoutes = require('./routes/timetables')
app.use('/api/timetables', timetableRoutes)
const leaveRoutes = require('./routes/leaves')
app.use('/api/leaves', leaveRoutes)
const bookRoutes = require('./routes/books')
app.use('/api/books', bookRoutes)

const bookRequestRoutes = require('./routes/bookRequests')
app.use('/api/bookRequests', bookRequestRoutes)
const feeRoutes = require('./routes/fees')
app.use('/api/fees', feeRoutes)
app.get('/', (req, res) => {
  res.send('School Management API is running')
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))