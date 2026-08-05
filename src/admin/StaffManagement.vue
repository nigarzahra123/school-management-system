<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const staffColumns = [
  { key: 'fullName', label: 'Full Name' },
  { key: 'email', label: 'Email' },
  { key: 'designation', label: 'Designation' }
]

const staff = ref([])
const showAddForm = ref(false)
const showEditForm = ref(false)
const editingStaff = ref(null)

const newStaff = ref({
  fullName: '',
  email: '',
  password: '',
  role: 'Staff',
  designation: ''
})

onMounted(() => {
  loadStaff()
})

const loadStaff = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    const users = await response.json()
    staff.value = users.filter(u => u.role === 'Staff')
  } catch (err) {
    console.log('Could not fetch staff:', err)
  }
}

const addStaff = async () => {
  if (!newStaff.value.fullName || !newStaff.value.email || !newStaff.value.password || !newStaff.value.designation) {
    alert('Please fill all fields')
    return
  }

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: newStaff.value.fullName,
        email: newStaff.value.email,
        password: newStaff.value.password,
        role: 'Staff',
        designation: newStaff.value.designation
      })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    newStaff.value = { fullName: '', email: '', password: '', role: 'Staff', designation: '' }
    showAddForm.value = false
    loadStaff()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const editStaff = (staffMember) => {
  editingStaff.value = { ...staffMember }
  showEditForm.value = true
}

const updateStaff = async () => {
  if (!editingStaff.value.fullName || !editingStaff.value.email || !editingStaff.value.password || !editingStaff.value.designation) {
    alert('Please fill all fields')
    return
  }

  try {
    const response = await fetch(`https://school-management-backend-tfo9.onrender.com/api/users/${editingStaff.value._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: editingStaff.value.fullName,
        email: editingStaff.value.email,
        password: editingStaff.value.password,
        designation: editingStaff.value.designation
      })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    showEditForm.value = false
    editingStaff.value = null
    loadStaff()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const deleteStaff = async (id) => {
  if (!confirm('Are you sure you want to delete this staff member?')) return

  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/users/${id}`, {
      method: 'DELETE'
    })
    loadStaff()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="user-management">
    <h2>Staff Management</h2>
    
    <button @click="showAddForm = true" class="add-btn">Add Staff</button>
    
    <!-- Add Form -->
    <div v-if="showAddForm" class="form-overlay">
      <div class="form-box">
        <h3>Add New Staff</h3>
        <div class="form-group">
          <label>Full Name:</label>
          <input type="text" v-model="newStaff.fullName" />
        </div>
        <div class="form-group">
          <label>Email:</label>
          <input type="email" v-model="newStaff.email" />
        </div>
        <div class="form-group">
          <label>Password:</label>
          <input type="password" v-model="newStaff.password" />
        </div>
        <div class="form-group">
          <label>Designation:</label>
          <select v-model="newStaff.designation">
            <option value="">Select Designation</option>
            <option value="Librarian">Librarian</option>
            <option value="Department Head">Department Head</option>
          </select>
        </div>
        <div class="form-actions">
          <button @click="addStaff" class="save-btn">Save</button>
          <button @click="showAddForm = false" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
    
    <!-- Edit Form -->
    <div v-if="showEditForm && editingStaff" class="form-overlay">
      <div class="form-box">
        <h3>Edit Staff</h3>
        <div class="form-group">
          <label>Full Name:</label>
          <input type="text" v-model="editingStaff.fullName" />
        </div>
        <div class="form-group">
          <label>Email:</label>
          <input type="email" v-model="editingStaff.email" />
        </div>
        <div class="form-group">
          <label>Password:</label>
          <input type="password" v-model="editingStaff.password" />
        </div>
        <div class="form-group">
          <label>Designation:</label>
          <select v-model="editingStaff.designation">
            <option value="">Select Designation</option>
            <option value="Librarian">Librarian</option>
            <option value="Department Head">Department Head</option>
          </select>
        </div>
        <div class="form-actions">
          <button @click="updateStaff" class="save-btn">Update</button>
          <button @click="showEditForm = false; editingStaff = null" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
    
    <!-- Staff Table -->
    <DataTable :columns="staffColumns" :rows="staff" row-key="id" empty-text="No staff found">
      <template #actions="{ row }">
        <button @click="editStaff(row)" class="edit-btn">Edit</button>
        <button @click="deleteStaff(row._id)" class="delete-btn">Delete</button>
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
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 20px;
}

.add-btn:hover {
  background-color: #2980b9;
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
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.save-btn:hover {
  background-color: #2980b9;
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

.no-data {
  text-align: center;
  color: #999;
  margin-top: 20px;
}
</style>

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
</style>