<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const adminColumns = [
  { key: 'fullName', label: 'Full Name' },
  { key: 'email', label: 'Email' }
]

const admins = ref([])
const showAddForm = ref(false)
const showEditForm = ref(false)
const editingAdmin = ref(null)

const newAdmin = ref({
  fullName: '',
  email: '',
  password: '',
  role: 'Admin'
})

onMounted(() => {
  loadAdmins()
})

const loadAdmins = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    const users = await response.json()
    admins.value = users.filter(u => u.role === 'Admin')
  } catch (err) {
    console.log('Could not fetch admins:', err)
  }
}

const addAdmin = async () => {
  if (!newAdmin.value.fullName || !newAdmin.value.email || !newAdmin.value.password) {
    alert('Please fill all fields')
    return
  }

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: newAdmin.value.fullName,
        email: newAdmin.value.email,
        password: newAdmin.value.password,
        role: 'Admin'
      })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    newAdmin.value = { fullName: '', email: '', password: '', role: 'Admin' }
    showAddForm.value = false
    loadAdmins()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const editAdmin = (admin) => {
  editingAdmin.value = { ...admin }
  showEditForm.value = true
}

const updateAdmin = async () => {
  if (!editingAdmin.value.fullName || !editingAdmin.value.email || !editingAdmin.value.password) {
    alert('Please fill all fields')
    return
  }

  try {
    const response = await fetch(`https://school-management-backend-tfo9.onrender.com/api/users/${editingAdmin.value._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fullName: editingAdmin.value.fullName,
        email: editingAdmin.value.email,
        password: editingAdmin.value.password
      })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    showEditForm.value = false
    editingAdmin.value = null
    loadAdmins()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const deleteAdmin = async (id) => {
  if (!confirm('Are you sure you want to delete this admin?')) return

  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/users/${id}`, {
      method: 'DELETE'
    })
    loadAdmins()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="user-management">
    <h2>Admin Management</h2>
    
    <button @click="showAddForm = true" class="add-btn">Add Admin</button>
    
    <!-- Add Form -->
    <div v-if="showAddForm" class="form-overlay">
      <div class="form-box">
        <h3>Add New Admin</h3>
        <div class="form-group">
          <label>Full Name:</label>
          <input type="text" v-model="newAdmin.fullName" />
        </div>
        <div class="form-group">
          <label>Email:</label>
          <input type="email" v-model="newAdmin.email" />
        </div>
        <div class="form-group">
          <label>Password:</label>
          <input type="password" v-model="newAdmin.password" />
        </div>
        <div class="form-actions">
          <button @click="addAdmin" class="save-btn">Save</button>
          <button @click="showAddForm = false" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
    
    <!-- Edit Form -->
    <div v-if="showEditForm && editingAdmin" class="form-overlay">
      <div class="form-box">
        <h3>Edit Admin</h3>
        <div class="form-group">
          <label>Full Name:</label>
          <input type="text" v-model="editingAdmin.fullName" />
        </div>
        <div class="form-group">
          <label>Email:</label>
          <input type="email" v-model="editingAdmin.email" />
        </div>
        <div class="form-group">
          <label>Password:</label>
          <input type="password" v-model="editingAdmin.password" />
        </div>
        <div class="form-actions">
          <button @click="updateAdmin" class="save-btn">Update</button>
          <button @click="showEditForm = false; editingAdmin = null" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>
    
    <!-- Admins Table -->
    <DataTable :columns="adminColumns" :rows="admins" row-key="id" empty-text="No admins found">
      <template #actions="{ row }">
        <button @click="editAdmin(row)" class="edit-btn">Edit</button>
        <button @click="deleteAdmin(row._id)" class="delete-btn">Delete</button>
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