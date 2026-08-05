<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const timetables = ref([])
const classes = ref([])
const sections = ref([])
const subjects = ref([])
const teachers = ref([])

const showAddForm = ref(false)
const showEditForm = ref(false)
const editingEntry = ref(null)

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const newEntry = ref({
  type: 'student',
  day: '',
  timeSlot: '',
  subjectId: '',
  teacherId: '',
  classId: '',
  sectionId: ''
})

const columns = [
  { key: 'type', label: 'Type', type: 'chip' },
  { key: 'day', label: 'Day', type: 'text' },
  { key: 'timeSlot', label: 'Time Slot', type: 'text' },
  { key: 'classId', label: 'Class', type: 'text' },
  { key: 'sectionId', label: 'Section', type: 'text' },
  { key: 'subjectId', label: 'Subject', type: 'text' },
  { key: 'teacherId', label: 'Teacher', type: 'text' }
]

onMounted(() => {
  loadTimetables()
  loadClasses()
  loadSections()
  loadSubjects()
  loadTeachers()
})

const loadTimetables = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/timetables')
    timetables.value = await response.json()
  } catch (err) {
    console.log('Could not fetch timetables:', err)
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

const loadSubjects = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/subjects')
    subjects.value = await response.json()
  } catch (err) {
    console.log('Could not fetch subjects:', err)
  }
}

const loadTeachers = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    const users = await response.json()
    teachers.value = users.filter(u => u.role === 'Teacher')
  } catch (err) {
    console.log('Could not fetch teachers:', err)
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

const getSubjectName = (subjectId) => {
  const sub = subjects.value.find(s => s.id === subjectId)
  return sub ? sub.name : 'N/A'
}

const getTeacherName = (teacherId) => {
  const teacher = teachers.value.find(t => t.id === teacherId)
  return teacher ? teacher.fullName : 'N/A'
}

const filteredSubjects = (form) => {
  if (form.classId) {
    return subjects.value.filter(s => s.classId === Number(form.classId))
  }
  return subjects.value
}

const resetForm = () => {
  newEntry.value = {
    type: 'student',
    day: '',
    timeSlot: '',
    subjectId: '',
    teacherId: '',
    classId: '',
    sectionId: ''
  }
}

const addEntry = async () => {
  if (!newEntry.value.day || !newEntry.value.timeSlot || !newEntry.value.subjectId || !newEntry.value.teacherId || !newEntry.value.classId || !newEntry.value.sectionId) {
    alert('Please fill day, time slot, subject, teacher, class, and section')
    return
  }

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/timetables', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: newEntry.value.type,
        day: newEntry.value.day,
        timeSlot: newEntry.value.timeSlot,
        subjectId: Number(newEntry.value.subjectId),
        teacherId: Number(newEntry.value.teacherId),
        classId: Number(newEntry.value.classId),
        sectionId: Number(newEntry.value.sectionId)
      })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    resetForm()
    showAddForm.value = false
    loadTimetables()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const editEntry = (entry) => {
  editingEntry.value = { ...entry }
  showEditForm.value = true
}

const updateEntry = async () => {
  if (!editingEntry.value.day || !editingEntry.value.timeSlot || !editingEntry.value.subjectId || !editingEntry.value.teacherId || !editingEntry.value.classId || !editingEntry.value.sectionId) {
    alert('Please fill day, time slot, subject, teacher, class, and section')
    return
  }

  try {
    const response = await fetch(`https://school-management-backend-tfo9.onrender.com/api/timetables/${editingEntry.value._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: editingEntry.value.type,
        day: editingEntry.value.day,
        timeSlot: editingEntry.value.timeSlot,
        subjectId: Number(editingEntry.value.subjectId),
        teacherId: Number(editingEntry.value.teacherId),
        classId: Number(editingEntry.value.classId),
        sectionId: Number(editingEntry.value.sectionId)
      })
    })

    if (!response.ok) {
      const errData = await response.json()
      alert('Error: ' + errData.error)
      return
    }

    showEditForm.value = false
    editingEntry.value = null
    loadTimetables()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const deleteEntry = async (id) => {
  if (!confirm('Are you sure you want to delete this timetable entry?')) return

  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/timetables/${id}`, {
      method: 'DELETE'
    })
    loadTimetables()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="management">
    <h2>Timetable Management</h2>

    <button @click="showAddForm = true" class="add-btn">Add Timetable Entry</button>

    <!-- Add Form -->
    <div v-if="showAddForm" class="form-overlay">
      <div class="form-box">
        <h3>Add Timetable Entry</h3>

        <div class="form-group">
          <label>Type:</label>
          <select v-model="newEntry.type">
            <option value="student">Student Timetable</option>
            <option value="teacher">Teacher Timetable</option>
          </select>
        </div>

        <div class="form-group">
          <label>Day:</label>
          <select v-model="newEntry.day">
            <option value="">Select Day</option>
            <option v-for="d in days" :key="d" :value="d">{{ d }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Time Slot:</label>
          <input type="text" v-model="newEntry.timeSlot" placeholder="e.g., 9:00-10:00" />
        </div>

        <div class="form-group">
          <label>Class:</label>
          <select v-model="newEntry.classId">
            <option value="">Select Class</option>
            <option v-for="cls in classes" :key="cls.id" :value="cls.id">{{ cls.name }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Section:</label>
          <select v-model="newEntry.sectionId">
            <option value="">Select Section</option>
            <option v-for="sec in sections" :key="sec.id" :value="sec.id">{{ sec.name }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Subject:</label>
          <select v-model="newEntry.subjectId">
            <option value="">Select Subject</option>
            <option v-for="sub in filteredSubjects(newEntry)" :key="sub.id" :value="sub.id">{{ sub.name }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Teacher:</label>
          <select v-model="newEntry.teacherId">
            <option value="">Select Teacher</option>
            <option v-for="t in teachers" :key="t.id" :value="t.id">{{ t.fullName }}</option>
          </select>
        </div>

        <div class="form-actions">
          <button @click="addEntry" class="save-btn">Save</button>
          <button @click="showAddForm = false; resetForm()" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>

    <!-- Edit Form -->
    <div v-if="showEditForm && editingEntry" class="form-overlay">
      <div class="form-box">
        <h3>Edit Timetable Entry</h3>

        <div class="form-group">
          <label>Type:</label>
          <select v-model="editingEntry.type">
            <option value="student">Student Timetable</option>
            <option value="teacher">Teacher Timetable</option>
          </select>
        </div>

        <div class="form-group">
          <label>Day:</label>
          <select v-model="editingEntry.day">
            <option value="">Select Day</option>
            <option v-for="d in days" :key="d" :value="d">{{ d }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Time Slot:</label>
          <input type="text" v-model="editingEntry.timeSlot" />
        </div>

        <div class="form-group">
          <label>Class:</label>
          <select v-model="editingEntry.classId">
            <option value="">Select Class</option>
            <option v-for="cls in classes" :key="cls.id" :value="cls.id">{{ cls.name }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Section:</label>
          <select v-model="editingEntry.sectionId">
            <option value="">Select Section</option>
            <option v-for="sec in sections" :key="sec.id" :value="sec.id">{{ sec.name }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Subject:</label>
          <select v-model="editingEntry.subjectId">
            <option value="">Select Subject</option>
            <option v-for="sub in filteredSubjects(editingEntry)" :key="sub.id" :value="sub.id">{{ sub.name }}</option>
          </select>
        </div>

        <div class="form-group">
          <label>Teacher:</label>
          <select v-model="editingEntry.teacherId">
            <option value="">Select Teacher</option>
            <option v-for="t in teachers" :key="t.id" :value="t.id">{{ t.fullName }}</option>
          </select>
        </div>

        <div class="form-actions">
          <button @click="updateEntry" class="save-btn">Update</button>
          <button @click="showEditForm = false; editingEntry = null" class="cancel-btn">Cancel</button>
        </div>
      </div>
    </div>

    <!-- Timetable Table -->
    <DataTable :columns="columns" :rows="timetables" row-key="_id" empty-text="No timetable entries found">
      <template #type="{ row }">
        {{ row.type === 'student' ? 'Student' : 'Teacher' }}
      </template>
      <template #classId="{ row }">
        {{ row.classId ? getClassName(row.classId) : '-' }}
      </template>
      <template #sectionId="{ row }">
        {{ row.sectionId ? getSectionName(row.sectionId) : '-' }}
      </template>
      <template #subjectId="{ row }">
        {{ getSubjectName(row.subjectId) }}
      </template>
      <template #teacherId="{ row }">
        {{ getTeacherName(row.teacherId) }}
      </template>
      <template #actions="{ row }">
        <button @click="editEntry(row)" class="edit-btn">Edit</button>
        <button @click="deleteEntry(row._id)" class="delete-btn">Delete</button>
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
  overflow-y: auto;
  padding: 30px 0;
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