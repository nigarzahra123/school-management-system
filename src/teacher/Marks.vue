<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const classes = ref([])
const sections = ref([])
const subjects = ref([])
const students = ref([])
const selectedClass = ref(null)
const selectedSection = ref(null)
const selectedSubject = ref(null)
const marksData = ref({})
const existingResultIds = ref({})

const columns = [
  
  { key: 'fullName', label: 'Name', type: 'text' },
  { key: 'obtained', label: 'Marks Obtained', type: 'text' },
  { key: 'total', label: 'Total Marks', type: 'text' }
]

onMounted(() => {
  loadClasses()
  loadSections()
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

const loadSubjects = async () => {
  if (!selectedClass.value) {
    subjects.value = []
    return
  }
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/subjects')
    const allSubjects = await response.json()
    subjects.value = allSubjects.filter(s => s.classId === Number(selectedClass.value))
  } catch (err) {
    console.log('Could not fetch subjects:', err)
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

  loadExistingMarks()
}

const loadExistingMarks = async () => {
  marksData.value = {}
  existingResultIds.value = {}
  if (!selectedSubject.value) return

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/results')
    const allResults = await response.json()

    students.value.forEach(student => {
      const existing = allResults.find(r =>
        r.studentId === student.id &&
        r.subjectId === Number(selectedSubject.value) &&
        r.classId === Number(selectedClass.value) &&
        r.sectionId === Number(selectedSection.value)
      )
      if (existing) {
        marksData.value[student.id] = {
          obtained: existing.marksObtained,
          total: existing.totalMarks
        }
        existingResultIds.value[student.id] = existing._id
      }
    })
  } catch (err) {
    console.log('Could not fetch existing results:', err)
  }
}

const onClassChange = () => {
  selectedSection.value = null
  selectedSubject.value = null
  students.value = []
  marksData.value = {}
  loadSubjects()
}

const onSectionChange = () => {
  selectedSubject.value = null
  marksData.value = {}
  loadStudents()
}

const onSubjectChange = () => {
  loadExistingMarks()
}

const setObtained = (studentId, value) => {
  if (!marksData.value[studentId]) {
    marksData.value[studentId] = { obtained: '', total: '' }
  }
  marksData.value[studentId].obtained = value
}

const setTotal = (studentId, value) => {
  if (!marksData.value[studentId]) {
    marksData.value[studentId] = { obtained: '', total: '' }
  }
  marksData.value[studentId].total = value
}

const saveMarks = async () => {
  if (!selectedClass.value || !selectedSection.value || !selectedSubject.value) {
    alert('Please select class, section, and subject')
    return
  }

  if (students.value.length === 0) {
    alert('No students to enter marks for')
    return
  }

  const missing = students.value.some(student => {
    const entry = marksData.value[student.id]
    return !entry || entry.obtained === '' || entry.total === ''
  })

  if (missing) {
    alert('Please enter marks obtained and total marks for every student')
    return
  }

  try {
    for (const student of students.value) {
      const entry = marksData.value[student.id]
      const obtained = Number(entry.obtained)
      const total = Number(entry.total)
      const percentage = total > 0 ? (obtained / total) * 100 : 0

      const record = {
        studentId: student.id,
        classId: Number(selectedClass.value),
        sectionId: Number(selectedSection.value),
        subjectId: Number(selectedSubject.value),
        marksObtained: obtained,
        totalMarks: total,
        percentage: percentage
      }

      const existingId = existingResultIds.value[student.id]

      if (existingId) {
        await fetch(`https://school-management-backend-tfo9.onrender.com/api/results/${existingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record)
        })
      } else {
        await fetch('https://school-management-backend-tfo9.onrender.com/api/results', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record)
        })
      }
    }

    alert('Marks saved successfully')
    loadExistingMarks()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="marks">
    <h2>Marks</h2>

    <div class="filters">
      <div class="form-group">
        <label>Class:</label>
        <select v-model="selectedClass" @change="onClassChange">
          <option value="">Select Class</option>
          <option v-for="cls in classes" :key="cls.id" :value="cls.id">{{ cls.name }}</option>
        </select>
      </div>
      <div class="form-group">
        <label>Section:</label>
        <select v-model="selectedSection" @change="onSectionChange">
          <option value="">Select Section</option>
          <option v-for="sec in sections" :key="sec.id" :value="sec.id">{{ sec.name }}</option>
        </select>
      </div>
      <div class="form-group">
        <label>Subject:</label>
        <select v-model="selectedSubject" @change="onSubjectChange">
          <option value="">Select Subject</option>
          <option v-for="sub in subjects" :key="sub.id" :value="sub.id">{{ sub.name }}</option>
        </select>
      </div>
    </div>

    <div v-if="selectedClass && !subjects.length" class="no-data">
      No subjects found for this class. Add subjects for this class first.
    </div>

    <div v-if="students.length > 0 && selectedSubject" class="marks-list">
      <h3>Students ({{ students.length }})</h3>

      <DataTable :columns="columns" :rows="students" row-key="id" empty-text="No students found">
        <template #obtained="{ row }">
          <input
            type="number"
            min="0"
            :value="marksData[row.id]?.obtained ?? ''"
            @input="setObtained(row.id, $event.target.value)"
          />
        </template>
        <template #total="{ row }">
          <input
            type="number"
            min="0"
            :value="marksData[row.id]?.total ?? ''"
            @input="setTotal(row.id, $event.target.value)"
          />
        </template>
      </DataTable>

      <button @click="saveMarks" class="save-btn">Save Marks</button>
    </div>

    <p v-else-if="selectedClass && selectedSection && !selectedSubject" class="no-data">
      Please select a subject to enter marks
    </p>
    <p v-else-if="selectedClass && selectedSection && students.length === 0" class="no-data">
      No students found for this class and section
    </p>
    <p v-else-if="!selectedClass || !selectedSection" class="no-data">
      Please select class and section to load students
    </p>
  </div>
</template>

<style scoped>
.marks {
  padding: 20px;
}

.marks h2 {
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

.form-group select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
}

.marks-list h3 {
  margin-bottom: 15px;
  color: #333;
}

.marks-list input {
  width: 100px;
  padding: 6px;
  border: 1px solid #ddd;
  border-radius: 4px;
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
  .marks {
    padding: 16px;
  }
  
  .marks h2 {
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
  
  .form-group select {
    padding: 10px;
    font-size: 14px;
  }
  
  .marks-list h3 {
    font-size: 16px;
  }
  
  .marks-list input {
    width: 80px;
    padding: 5px;
    font-size: 13px;
  }
  
  .save-btn {
    padding: 8px 16px;
    font-size: 13px;
    width: 100%;
  }
}

@media screen and (max-width: 480px) {
  .marks {
    padding: 12px;
  }
  
  .marks h2 {
    font-size: 16px;
  }
  
  .marks-list input {
    width: 70px;
    padding: 4px;
    font-size: 12px;
  }
  
  .save-btn {
    padding: 10px;
    font-size: 12px;
  }
}
</style>