<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const classes = ref([])
const sections = ref([])
const students = ref([])
const selectedClass = ref(null)
const selectedSection = ref(null)
const selectedDate = ref('')
const attendance = ref({})

const columns = [
  { key: 'fullName', label: 'Name', type: 'text' },
  { key: 'status', label: 'Status', type: 'text' }
]

onMounted(() => {
  loadClasses()
  loadSections()
  const today = new Date().toISOString().split('T')[0]
  selectedDate.value = today
})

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

const loadStudents = async () => {
  if (!selectedClass.value || !selectedSection.value) {
    students.value = []
    return
  }

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    const users = await response.json()
    students.value = users.filter(u =>
      u.role === 'Student' &&
      u.classId === Number(selectedClass.value) &&
      u.sectionId === Number(selectedSection.value)
    )
  } catch (err) {
    console.log('Could not fetch students:', err)
  }
}

const markAttendance = (studentId, status) => {
  attendance.value[studentId] = status
}

const saveAttendance = async () => {
  if (!selectedClass.value || !selectedSection.value || !selectedDate.value) {
    alert('Please select class, section, and date')
    return
  }

  if (students.value.length === 0) {
    alert('No students to mark attendance for')
    return
  }

  try {
    for (const student of students.value) {
      const status = attendance.value[student.id] || 'Absent'
      const record = {
        studentId: student.id,
        classId: Number(selectedClass.value),
        sectionId: Number(selectedSection.value),
        date: selectedDate.value,
        status: status
      }

      await fetch('https://school-management-backend-tfo9.onrender.com/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(record)
      })
    }

    alert('Attendance saved successfully')
    attendance.value = {}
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
  <div class="attendance">
    <h2>Attendance</h2>

    <div class="filters">
      <div class="form-group">
        <label>Class:</label>
        <select v-model="selectedClass" @change="loadStudents">
          <option value="">Select Class</option>
          <option v-for="cls in classes" :key="cls.id" :value="cls.id">{{ cls.name }}</option>
        </select>
      </div>
      <div class="form-group">
        <label>Section:</label>
        <select v-model="selectedSection" @change="loadStudents">
          <option value="">Select Section</option>
          <option v-for="sec in sections" :key="sec.id" :value="sec.id">{{ sec.name }}</option>
        </select>
      </div>
      <div class="form-group">
        <label>Date:</label>
        <input type="date" v-model="selectedDate" />
      </div>
    </div>

    <div v-if="students.length > 0" class="attendance-list">
      <h3>Students ({{ students.length }})</h3>

      <DataTable :columns="columns" :rows="students" row-key="id" empty-text="No students found">
        <template #status="{ row }">
          <label>
            <input type="radio" :name="'attendance-' + row.id" value="Present"
                   @change="markAttendance(row.id, 'Present')" />
            Present
          </label>
          <label style="margin-left: 15px;">
            <input type="radio" :name="'attendance-' + row.id" value="Absent"
                   @change="markAttendance(row.id, 'Absent')" />
            Absent
          </label>
        </template>
      </DataTable>

      <button @click="saveAttendance" class="save-btn">Save Attendance</button>
    </div>

    <p v-else-if="selectedClass && selectedSection" class="no-data">No students found for this class and section</p>
    <p v-else class="no-data">Please select class and section to load students</p>
  </div>
</template>

<style scoped>
.attendance {
  padding: 20px;
}

.attendance h2 {
  margin-bottom: 20px;
  color: #333;
}

.filters {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.form-group {
  flex: 1;
  min-width: 200px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
}

.form-group select,
.form-group input {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
}

.attendance-list h3 {
  margin-bottom: 15px;
  color: #333;
}

.save-btn {
  padding: 10px 20px;
  background-color: var(--sidebar-bg);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-top: 16px;
}

.save-btn:hover {
  background-color: var(--sidebar-hover);
}

.no-data {
  text-align: center;
  color: #999;
  margin-top: 20px;
}

/* Responsive styles */
@media screen and (max-width: 768px) {
  .attendance {
    padding: 16px;
  }
  
  .attendance h2 {
    font-size: 18px;
  }
  
  .filters {
    flex-direction: column;
    gap: 12px;
  }
  
  .form-group {
    min-width: 100%;
  }
  
  .form-group label {
    font-size: 12px;
  }
  
  .form-group select,
  .form-group input {
    padding: 10px;
    font-size: 14px;
  }
  
  .attendance-list h3 {
    font-size: 16px;
  }
  
  .save-btn {
    padding: 8px 16px;
    font-size: 13px;
    width: 100%;
  }
}

@media screen and (max-width: 480px) {
  .attendance {
    padding: 12px;
  }
  
  .attendance h2 {
    font-size: 16px;
  }
  
  .save-btn {
    padding: 10px;
    font-size: 12px;
  }
}
</style>