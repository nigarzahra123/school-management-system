<script setup>
import { ref, onMounted, computed } from 'vue'
import DataTable from '../components/DataTable.vue'

const classes = ref([])
const sections = ref([])
const subjects = ref([])
const students = ref([])
const results = ref([])

const selectedClass = ref(null)
const selectedSection = ref(null)
const reportGenerated = ref(false)

const columns = [
  { key: 'studentId', label: 'Student', type: 'avatar' },
  { key: 'classId', label: 'Class', type: 'text' },
  { key: 'sectionId', label: 'Section', type: 'text' },
  { key: 'subjectId', label: 'Subject', type: 'text' },
  { key: 'marksObtained', label: 'Marks', type: 'text' },
  { key: 'totalMarks', label: 'Total', type: 'text' },
  { key: 'percentage', label: 'Percentage', type: 'text' },
  { key: 'grade', label: 'Grade', type: 'chip' }
]

onMounted(() => {
  loadClasses()
  loadSections()
  loadSubjects()
  loadStudents()
  loadResults()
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
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/subjects')
    subjects.value = await response.json()
  } catch (err) {
    console.log('Could not fetch subjects:', err)
  }
}

const loadStudents = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    const users = await response.json()
    students.value = users.filter(u => u.role === 'Student')
  } catch (err) {
    console.log('Could not fetch students:', err)
  }
}

const loadResults = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/results')
    results.value = await response.json()
  } catch (err) {
    console.log('Could not fetch results:', err)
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

const getStudentName = (studentId) => {
  const student = students.value.find(s => s.id === studentId)
  return student ? student.fullName : 'N/A'
}

const getGrade = (percentage) => {
  if (percentage >= 80) return 'A'
  if (percentage >= 60) return 'B'
  if (percentage >= 40) return 'C'
  return 'F'
}

const generateReport = () => {
  if (!selectedClass.value || !selectedSection.value) {
    alert('Please select class and section first')
    return
  }
  if (filteredResults.value.length === 0) {
    alert('No marks submitted by teachers yet for this class and section')
    reportGenerated.value = false
    return
  }
  reportGenerated.value = true
}

const onFilterChange = () => {
  reportGenerated.value = false
}

const filteredResults = computed(() => {
  if (!selectedClass.value || !selectedSection.value) return []
  return results.value.filter(r =>
    r.classId === Number(selectedClass.value) &&
    r.sectionId === Number(selectedSection.value)
  )
})

const reportByStudent = computed(() => {
  const groups = {}
  filteredResults.value.forEach(r => {
    if (!groups[r.studentId]) {
      groups[r.studentId] = {
        studentId: r.studentId,
        studentName: getStudentName(r.studentId),
        subjectRows: [],
        totalObtained: 0,
        totalMax: 0
      }
    }
    groups[r.studentId].subjectRows.push(r)
    groups[r.studentId].totalObtained += r.marksObtained
    groups[r.studentId].totalMax += r.totalMarks
  })
  return Object.values(groups)
})

const deleteResult = async (id) => {
  if (!confirm('Delete this result? The teacher will need to re-enter it if this was a mistake.')) return

  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/results/${id}`, {
      method: 'DELETE'
    })
    loadResults()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="results">
    <h2>Result Management</h2>
    <p class="sub-text">Marks are entered by teachers. This page only views and generates reports.</p>

    <div class="filters">
      <div class="form-group">
        <label>Class:</label>
        <select v-model="selectedClass" @change="onFilterChange">
          <option value="">Select Class</option>
          <option v-for="cls in classes" :key="cls.id" :value="cls.id">{{ cls.name }}</option>
        </select>
      </div>
      <div class="form-group">
        <label>Section:</label>
        <select v-model="selectedSection" @change="onFilterChange">
          <option value="">Select Section</option>
          <option v-for="sec in sections" :key="sec.id" :value="sec.id">{{ sec.name }}</option>
        </select>
      </div>
      <div class="form-group button-group">
        <button @click="generateReport" class="report-btn">Generate Report</button>
      </div>
    </div>

    <div v-if="reportGenerated && reportByStudent.length > 0" class="report-section">
      <h3>Class Report — {{ getClassName(selectedClass) }} - {{ getSectionName(selectedSection) }}</h3>

      <div v-for="student in reportByStudent" :key="student.studentId" class="student-report">
        <h4>{{ student.studentName }}</h4>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Marks Obtained</th>
                <th>Total Marks</th>
                <th>Percentage</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in student.subjectRows" :key="r._id">
                <td>{{ getSubjectName(r.subjectId) }}</td>
                <td>{{ r.marksObtained }}</td>
                <td>{{ r.totalMarks }}</td>
                <td>{{ r.percentage.toFixed(2) }}%</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td><strong>Overall</strong></td>
                <td><strong>{{ student.totalObtained }}</strong></td>
                <td><strong>{{ student.totalMax }}</strong></td>
                <td>
                  <strong>
                    {{ ((student.totalObtained / student.totalMax) * 100).toFixed(2) }}%
                    ({{ getGrade((student.totalObtained / student.totalMax) * 100) }})
                  </strong>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>

    <div class="all-results">
      <h3>All Submitted Marks ({{ results.length }})</h3>

      <DataTable :columns="columns" :rows="results" row-key="_id" empty-text="No marks submitted by any teacher yet.">
        <template #studentId="{ row }">
          {{ getStudentName(row.studentId) }}
        </template>
        <template #classId="{ row }">
          {{ getClassName(row.classId) }}
        </template>
        <template #sectionId="{ row }">
          {{ getSectionName(row.sectionId) }}
        </template>
        <template #subjectId="{ row }">
          {{ getSubjectName(row.subjectId) }}
        </template>
        <template #percentage="{ row }">
          {{ row.percentage.toFixed(2) }}%
        </template>
        <template #grade="{ row }">
          {{ getGrade(row.percentage) }}
        </template>
        <template #actions="{ row }">
          <button @click="deleteResult(row._id)" class="delete-btn">Delete</button>
        </template>
      </DataTable>
    </div>
  </div>
</template>

<style scoped>
.results {
  padding: 20px;
}

.results h2 {
  margin-bottom: 5px;
  color: #333;
}

.sub-text {
  color: #777;
  margin-bottom: 20px;
  font-size: 14px;
}

.filters {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  align-items: flex-end;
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

.button-group {
  flex: 0 0 auto;
}

.report-btn {
  padding: 9px 20px;
  background-color: var(--sidebar-bg);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.report-btn:hover {
  background-color: var(--sidebar-hover);
}

.report-section {
  margin-bottom: 30px;
  padding: 15px;
  background-color: #f9f9f9;
  border-radius: 4px;
}

.report-section h3 {
  margin-bottom: 15px;
  color: #333;
}

.student-report {
  margin-bottom: 20px;
}

.student-report h4 {
  margin-bottom: 8px;
  color: #333;
}

.all-results h3 {
  margin-bottom: 15px;
  color: #333;
}

.table-scroll {
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
}

.data-table {
  width: 100%;
  min-width: 500px;
  border-collapse: collapse;
  margin-bottom: 15px;
  background-color: white;
}

.data-table th,
.data-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
  color: #333;
}

.data-table th {
  background-color: #f5f5f5;
  font-weight: bold;
}

.data-table tfoot td {
  background-color: #f5f5f5;
  color: #333;
}

.delete-btn {
  padding: 6px 14px;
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
  .results {
    padding: 16px;
  }

  .results h2 {
    font-size: 18px;
  }

  .sub-text {
    font-size: 12px;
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

  .report-btn {
    padding: 8px 16px;
    font-size: 13px;
    width: 100%;
  }

  .report-section {
    padding: 12px;
  }

  .report-section h3 {
    font-size: 16px;
  }

  .student-report h4 {
    font-size: 14px;
  }

  .all-results h3 {
    font-size: 16px;
  }

  .data-table th,
  .data-table td {
    padding: 10px;
    font-size: 12px;
  }

  .delete-btn {
    padding: 5px 10px;
    font-size: 12px;
  }
}

@media screen and (max-width: 480px) {
  .results {
    padding: 12px;
  }

  .results h2 {
    font-size: 16px;
  }

  .report-section {
    padding: 10px;
  }

  .delete-btn {
    padding: 4px 8px;
    font-size: 11px;
  }
}
</style>