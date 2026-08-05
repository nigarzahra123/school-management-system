const mongoose = require('mongoose')
require('dotenv').config()
const User = require('./models/User')

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected, seeding users...')

    await User.deleteMany({})

    const users = [
      { id: 1, fullName: 'Admin User', email: 'admin@test.com', password: '123456', role: 'Admin' },
      { id: 2, fullName: 'Teacher User', email: 'teacher@test.com', password: '123456', role: 'Teacher', subject: 'Math' },
      { id: 3, fullName: 'Student User', email: 'student@test.com', password: '123456', role: 'Student', classId: 1, sectionId: 1 },
      { id: 4, fullName: 'Librarian User', email: 'librarian@test.com', password: '123456', role: 'Staff', designation: 'Librarian' },
      { id: 5, fullName: 'Dept Head User', email: 'depthead@test.com', password: '123456', role: 'Staff', designation: 'Department Head' }
    ]

    await User.insertMany(users)
    console.log('Seeding done!')
    mongoose.connection.close()
  })
  .catch((err) => console.log('Error:', err))