<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const teacherColumns = [
  { key: 'fullName', label: 'Full Name' },
  { key: 'email', label: 'Email' },
  { key: 'subject', label: 'Subject' }
]

const teachers = ref([])
const showAddForm = ref(false)
const showEditForm = ref(false)
const editingTeacher = ref(null)

const newTeacher = ref({
  fullName: '',
  email: '',
  password: '',
  role: 'Teacher',
  subject: ''
})

onMounted(() => {
  loadTeachers()
})

const loadTeachers = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    const users = await response.json()
    teachers.value = users.filter(u => u.role === 'Teacher')
  } catch (err) {
    console.log('Could not fetch teachers:', err)
  }
}

const addTeacher = async () => {
  if (!newTeacher.value.fullName || !newTeacher.value.email || !newTeacher.value.password || !newTeacher.value.subject) {
    alert('Please fill all fields')
    return
  }

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: newTeacher.value.fullName,
        email: newTeacher.value.email,
        password: newTeacher.value.password,
        role: 'Teacher',
        subject: newTeacher.value.subject
      })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    newTeacher.value = { fullName: '', email: '', password: '', role: 'Teacher', subject: '' }
    showAddForm.value = false
    loadTeachers()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const editTeacher = (teacher) => {
  editingTeacher.value = { ...teacher }
  showEditForm.value = true
}

const updateTeacher = async () => {
  if (!editingTeacher.value.fullName || !editingTeacher.value.email || !editingTeacher.value.password || !editingTeacher.value.subject) {
    alert('Please fill all fields')
    return
  }

  try {
    const response = await fetch(`https://school-management-backend-tfo9.onrender.com/api/users/${editingTeacher.value._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: editingTeacher.value.fullName,
        email: editingTeacher.value.email,
        password: editingTeacher.value.password,
        subject: editingTeacher.value.subject
      })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    showEditForm.value = false
    editingTeacher.value = null
    loadTeachers()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const deleteTeacher = async (id) => {
  if (!confirm('Are you sure you want to delete this teacher?')) return

  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/users/${id}`, {
      method: 'DELETE'
    })
    loadTeachers()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="user-management">
    <h2>Teacher Management</h2>
    
    <button @click="showAddForm = true" class="add-btn">Add Teacher</button>
    
    <!-- Add Form -->
    <div v-if="showAddForm" class="form-overlay">
      <div class="form-box">
        <h3>Add New Teacher</h3>
        <div class="form-group">
          <label>Full Name:</label>
          <input type="text" v-model="newTeacher.fullName" />
        </div>
        <div class="form-group">
          <label>Email:</label>
          <input type="email" v-model="newTeacher.email" />
        </div>
        <div class="form-group">
          <label>Password:</label>
          <input type="password" v-model="newTeacher.password" />
        </div>
        <div class="form-group">
          <label>Subject:</label>
          <input type="text" v-model="newTeacher.subject" />
        </div>
        <div class="form-actions">
          <button @click="addTeacher" class="save-btn">Save</button>
          <button @click="showAddForm = false" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
    
    <!-- Edit Form -->
    <div v-if="showEditForm && editingTeacher" class="form-overlay">
      <div class="form-box">
        <h3>Edit Teacher</h3>
        <div class="form-group">
          <label>Full Name:</label>
          <input type="text" v-model="editingTeacher.fullName" />
        </div>
        <div class="form-group">
          <label>Email:</label>
          <input type="email" v-model="editingTeacher.email" />
        </div>
        <div class="form-group">
          <label>Password:</label>
          <input type="password" v-model="editingTeacher.password" />
        </div>
        <div class="form-group">
          <label>Subject:</label>
          <input type="text" v-model="editingTeacher.subject" />
        </div>
        <div class="form-actions">
          <button @click="updateTeacher" class="save-btn">Update</button>
          <button @click="showEditForm = false; editingTeacher = null" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
    
    <!-- Teachers Table -->
    <DataTable :columns="teacherColumns" :rows="teachers" row-key="id" empty-text="No teachers found">
      <template #actions="{ row }">
        <button @click="editTeacher(row)" class="edit-btn">Edit</button>
        <button @click="deleteTeacher(row._id)" class="delete-btn">Delete</button>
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

.form-group input {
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
    overflow-y: auto;
  }
  
  .form-group {
    margin-bottom: 12px;
  }
  
  .form-group label {
    font-size: 12px;
  }
  
  .form-group input {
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