<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const classes = ref([])
const showAddForm = ref(false)
const showEditForm = ref(false)
const editingClass = ref(null)

const newClass = ref({
  name: ''
})

const columns = [
  { key: 'id', label: 'ID', type: 'pill' },
  { key: 'name', label: 'Name', type: 'text' }
]

onMounted(() => {
  loadClasses()
})

const loadClasses = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/classes')
    classes.value = await response.json()
  } catch (err) {
    console.log('Could not fetch classes:', err)
  }
}

const addClass = async () => {
  if (!newClass.value.name) {
    alert('Please fill all fields')
    return
  }

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/classes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newClass.value.name })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    newClass.value = { name: '' }
    showAddForm.value = false
    loadClasses()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const editClass = (classItem) => {
  editingClass.value = { ...classItem }
  showEditForm.value = true
}

const updateClass = async () => {
  if (!editingClass.value.name) {
    alert('Please fill all fields')
    return
  }

  try {
    const response = await fetch(`https://school-management-backend-tfo9.onrender.com/api/classes/${editingClass.value._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: editingClass.value.name })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    showEditForm.value = false
    editingClass.value = null
    loadClasses()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const deleteClass = async (id) => {
  if (!confirm('Are you sure you want to delete this class?')) return

  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/classes/${id}`, {
      method: 'DELETE'
    })
    loadClasses()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="management">
    <h2>Class Management</h2>

    <button @click="showAddForm = true" class="add-btn">Add Class</button>

    <!-- Add Form -->
    <div v-if="showAddForm" class="form-overlay">
      <div class="form-box">
        <h3>Add New Class</h3>
        <div class="form-group">
          <label>Class Name:</label>
          <input type="text" v-model="newClass.name" placeholder="e.g., Class 6" />
        </div>
        <div class="form-actions">
          <button @click="addClass" class="save-btn">Save</button>
          <button @click="showAddForm = false" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>

    <!-- Edit Form -->
    <div v-if="showEditForm && editingClass" class="form-overlay">
      <div class="form-box">
        <h3>Edit Class</h3>
        <div class="form-group">
          <label>Class Name:</label>
          <input type="text" v-model="editingClass.name" />
        </div>
        <div class="form-actions">
          <button @click="updateClass" class="save-btn">Update</button>
          <button @click="showEditForm = false; editingClass = null" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>

    <!-- Classes Table -->
    <DataTable :columns="columns" :rows="classes" row-key="_id" empty-text="No classes found">
      <template #actions="{ row }">
        <button @click="editClass(row)" class="edit-btn">Edit</button>
        <button @click="deleteClass(row._id)" class="delete-btn">Delete</button>
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.management {
  padding: 20px;
}

.management h2 {
  margin-bottom: 20px;
  color: #333;
}

.add-btn {
  padding: 10px 20px;
  background-color: var(--sidebar-bg);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-bottom: 20px;
  transition: background-color 0.15s ease;
}

.add-btn:hover {
  background-color: var(--sidebar-hover);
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
  background-color: var(--sidebar-bg);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.save-btn:hover {
  background-color: var(--sidebar-hover);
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
  .management {
    padding: 16px;
  }
  
  .management h2 {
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
  .management {
    padding: 12px;
  }
  
  .management h2 {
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