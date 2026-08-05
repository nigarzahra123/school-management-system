import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// Seed test accounts if not exists
const seedData = () => {
  const users = localStorage.getItem('users')
  if (!users) {
    const testUsers = [
      { id: 1, fullName: 'Admin User', email: 'admin@school.com', password: 'admin123', role: 'Admin' },
      { id: 2, fullName: 'Teacher User', email: 'teacher@school.com', password: 'teacher123', role: 'Teacher' },
      { id: 3, fullName: 'Student User', email: 'student@school.com', password: 'student123', role: 'Student' },
      { id: 4, fullName: 'Librarian User', email: 'librarian@school.com', password: 'librarian123', role: 'Staff', designation: 'Librarian' },
      { id: 5, fullName: 'Department Head User', email: 'head@school.com', password: 'head123', role: 'Staff', designation: 'Department Head' }
    ]
    localStorage.setItem('users', JSON.stringify(testUsers))
  } else {
    // If users exist, ensure Admin account exists
    const existingUsers = JSON.parse(users)
    const adminExists = existingUsers.some(u => u.role === 'Admin')
    if (!adminExists) {
      const maxId = existingUsers.length > 0 ? Math.max(...existingUsers.map(u => u.id)) : 0
      existingUsers.push({
        id: maxId + 1,
        fullName: 'Admin User',
        email: 'admin@school.com',
        password: 'admin123',
        role: 'Admin'
      })
      localStorage.setItem('users', JSON.stringify(existingUsers))
    }
  }

  // Seed classes if not exists
  const classes = localStorage.getItem('classes')
  if (!classes) {
    const testClasses = [
      { id: 1, name: 'Class 1' },
      { id: 2, name: 'Class 2' },
      { id: 3, name: 'Class 3' },
      { id: 4, name: 'Class 4' },
      { id: 5, name: 'Class 5' }
    ]
    localStorage.setItem('classes', JSON.stringify(testClasses))
  }

  // Seed sections if not exists
  const sections = localStorage.getItem('sections')
  if (!sections) {
    const testSections = [
      { id: 1, name: 'Section A' },
      { id: 2, name: 'Section B' },
      { id: 3, name: 'Section C' }
    ]
    localStorage.setItem('sections', JSON.stringify(testSections))
  }
}

seedData()

app.use(router)
app.mount('#app')
