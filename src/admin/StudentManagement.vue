<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const studentColumns = [
  { key: 'fullName', label: 'Full Name' },
  { key: 'classId', label: 'Class' },
  { key: 'sectionId', label: 'Section' },
  { key: 'email', label: 'Email' }
]

const students = ref([])
const classes = ref([])
const sections = ref([])
const showAddForm = ref(false)
const showEditForm = ref(false)
const editingStudent = ref(null)

const newStudent = ref({
  fullName: '',
  email: '',
  password: '',
  role: 'Student',
  classId: null,
  sectionId: null
})

onMounted(() => {
  loadStudents()
  loadClasses()
  loadSections()
})

const loadStudents = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    const users = await response.json()
    students.value = users.filter(u => u.role === 'Student')
  } catch (err) {
    console.log('Could not fetch students:', err)
  }
}

const loadClasses = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/classes')
    classes.value = await response.json()
  } catch (err) {
    console.log('Could not fetch classes:', err)
  }
}

const loadSections = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/sections')
    sections.value = await response.json()
  } catch (err) {
    console.log('Could not fetch sections:', err)
  }
}

const addStudent = async () => {
  if (!newStudent.value.fullName || !newStudent.value.email || !newStudent.value.password || !newStudent.value.classId || !newStudent.value.sectionId) {
    alert('Please fill all fields')
    return
  }

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: newStudent.value.fullName,
        email: newStudent.value.email,
        password: newStudent.value.password,
        role: 'Student',
        classId: Number(newStudent.value.classId),
        sectionId: Number(newStudent.value.sectionId)
      })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    newStudent.value = { fullName: '', email: '', password: '', role: 'Student', classId: null, sectionId: null }
    showAddForm.value = false
    loadStudents()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const editStudent = (student) => {
  editingStudent.value = { ...student }
  showEditForm.value = true
}

const updateStudent = async () => {
  if (!editingStudent.value.fullName || !editingStudent.value.email || !editingStudent.value.password || !editingStudent.value.classId || !editingStudent.value.sectionId) {
    alert('Please fill all fields')
    return
  }

  try {
    const response = await fetch(`https://school-management-backend-tfo9.onrender.com/api/users/${editingStudent.value._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: editingStudent.value.fullName,
        email: editingStudent.value.email,
        password: editingStudent.value.password,
        classId: Number(editingStudent.value.classId),
        sectionId: Number(editingStudent.value.sectionId)
      })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    showEditForm.value = false
    editingStudent.value = null
    loadStudents()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const deleteStudent = async (id) => {
  if (!confirm('Are you sure you want to delete this student?')) return

  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/users/${id}`, {
      method: 'DELETE'
    })
    loadStudents()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const getClassName = (classId) => {
  const cls = classes.value.find(c => c.id === classId)
  return cls ? cls.name : 'N/A'
}

const getSectionName = (sectionId) => {
  const sec = sections.value.find(s => s.id === sectionId)
  return sec ? sec.name : 'N/A'
}
</script>

<template>
  <div class="user-management">
    <h2>Student Management</h2>
    
    <button @click="showAddForm = true" class="add-btn">Add Student</button>
    
    <!-- Add Form -->
    <div v-if="showAddForm" class="form-overlay">
      <div class="form-box">
        <h3>Add New Student</h3>
        <div class="form-group">
          <label>Full Name:</label>
          <input type="text" v-model="newStudent.fullName" />
        </div>
        <div class="form-group">
          <label>Email:</label>
          <input type="email" v-model="newStudent.email" />
        </div>
        <div class="form-group">
          <label>Password:</label>
          <input type="password" v-model="newStudent.password" />
        </div>
        <div class="form-group">
          <label>Class:</label>
          <select v-model="newStudent.classId">
            <option v-for="cls in classes" :key="cls.id" :value="cls.id">{{ cls.name }}</option>
          </select>
        </div>
        <div class="form-group">
          <label>Section:</label>
          <select v-model="newStudent.sectionId">
            <option v-for="sec in sections" :key="sec.id" :value="sec.id">{{ sec.name }}</option>
          </select>
        </div>
        <div class="form-actions">
          <button @click="addStudent" class="save-btn">Save</button>
          <button @click="showAddForm = false" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
    
    <!-- Edit Form -->
    <div v-if="showEditForm && editingStudent" class="form-overlay">
      <div class="form-box">
        <h3>Edit Student</h3>
        <div class="form-group">
          <label>Full Name:</label>
          <input type="text" v-model="editingStudent.fullName" />
        </div>
        <div class="form-group">
          <label>Email:</label>
          <input type="email" v-model="editingStudent.email" />
        </div>
        <div class="form-group">
          <label>Password:</label>
          <input type="password" v-model="editingStudent.password" />
        </div>
        <div class="form-group">
          <label>Class:</label>
          <select v-model="editingStudent.classId">
            <option v-for="cls in classes" :key="cls.id" :value="cls.id">{{ cls.name }}</option>
          </select>
        </div>
        <div class="form-group">
          <label>Section:</label>
          <select v-model="editingStudent.sectionId">
            <option v-for="sec in sections" :key="sec.id" :value="sec.id">{{ sec.name }}</option>
          </select>
        </div>
        <div class="form-actions">
          <button @click="updateStudent" class="save-btn">Update</button>
          <button @click="showEditForm = false; editingStudent = null" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
    
    <!-- Students Table -->
    <DataTable :columns="studentColumns" :rows="students" row-key="id" empty-text="No students found">
      <template #classId="{ row }">
        <span class="chip">{{ getClassName(row.classId) }}</span>
      </template>
      <template #sectionId="{ row }">
        <span class="chip">{{ getSectionName(row.sectionId) }}</span>
      </template>
      <template #actions="{ row }">
        <button @click="editStudent(row)" class="edit-btn">Edit</button>
        <button @click="deleteStudent(row._id)" class="delete-btn">Delete</button>
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.user-management {
  padding: 20px;
}

.user-management h2 {
  margin-bottom: 20px;
  color: #333;
}

.add-btn {
  padding: 10px 20px;
 background-color: #68387ed2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 20px;
}

.add-btn:hover {
 background-color:#5e3d6e;
}

.form-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.form-box {
  background: white;
  padding: 30px;
  border-radius: 8px;
  width: 400px;
  max-height: 90vh;
  overflow-y: auto;
}

.form-box h3 {
  margin-bottom: 20px;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
}

.form-group input,
.form-group select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
}

.form-actions {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.save-btn {
  flex: 1;
  padding: 10px;
  background-color: #68387ed2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.save-btn:hover {
  background-color:#5e3d6e;
}

.cancel-btn {
  flex: 1;
  padding: 10px;
  background-color: #95a5a6;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.cancel-btn:hover {
  background-color: #7f8c8d;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

.data-table th,
.data-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.data-table th {
  background-color: #f5f5f5;
  font-weight: bold;
}

.edit-btn {
  padding: 6px 12px;
  background-color: #f39c12;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 5px;
}

.edit-btn:hover {
  background-color: #e67e22;
}

.delete-btn {
  padding: 6px 12px;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.delete-btn:hover {
  background-color: #c0392b;
}

.no-data {
  text-align: center;
  color: #999;
  margin-top: 20px;
}

/* Responsive styles */
@media screen and (max-width: 768px) {
  .user-management {
    padding: 16px;
  }
  
  .user-management h2 {
    font-size: 18px;
  }
  
  .add-btn {
    padding: 8px 16px;
    font-size: 13px;
    width: 100%;
  }
  
  .form-box {
    width: 90%;
    padding: 20px;
    max-height: 85vh;
  }
  
  .form-group {
    margin-bottom: 12px;
  }
  
  .form-group label {
    font-size: 12px;
  }
  
  .form-group input,
  .form-group select {
    padding: 10px;
    font-size: 14px;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .save-btn,
  .cancel-btn {
    width: 100%;
  }
  
  .edit-btn,
  .delete-btn {
    padding: 5px 10px;
    font-size: 12px;
  }
}

@media screen and (max-width: 480px) {
  .user-management {
    padding: 12px;
  }
  
  .user-management h2 {
    font-size: 16px;
  }
  
  .form-box {
    width: 95%;
    padding: 15px;
  }
  
  .edit-btn,
  .delete-btn {
    padding: 4px 8px;
    font-size: 11px;
  }
}
</style>