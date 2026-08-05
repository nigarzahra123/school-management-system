<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const currentStudent = ref(null)
const entries = ref([])
const subjects = ref([])
const teachers = ref([])

const columns = [
  { key: 'day', label: 'Day', type: 'text' },
  { key: 'timeSlot', label: 'Time Slot', type: 'text' },
  { key: 'subjectId', label: 'Subject', type: 'chip' },
  { key: 'teacherId', label: 'Teacher', type: 'avatar' }
]

onMounted(async () => {
  await loadCurrentStudent()
  loadSubjects()
  loadTeachers()
  loadTimetable()
})

const loadCurrentStudent = async () => {
  const loggedInUser = JSON.parse(localStorage.getItem('user'))
  if (!loggedInUser) return

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    const users = await response.json()
    currentStudent.value = users.find(u => u.id === loggedInUser.id)
  } catch (err) {
    console.log('Could not fetch current student:', err)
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

const loadTimetable = async () => {
  if (!currentStudent.value) return

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/timetables')
    const all = await response.json()
    entries.value = all.filter(t =>
      t.type === 'student' &&
      t.classId === Number(currentStudent.value.classId) &&
      t.sectionId === Number(currentStudent.value.sectionId)
    )
  } catch (err) {
    console.log('Could not fetch timetable:', err)
  }
}

const getSubjectName = (subjectId) => {
  const sub = subjects.value.find(s => s.id === subjectId)
  return sub ? sub.name : 'N/A'
}

const getTeacherName = (teacherId) => {
  const teacher = teachers.value.find(t => t.id === teacherId)
  return teacher ? teacher.fullName : 'N/A'
}
</script>

<template>
  <div class="timetable">
    <h2>My Timetable</h2>

    <DataTable :columns="columns" :rows="entries" row-key="_id" empty-text="No timetable entries found">
      <template #subjectId="{ row }">
        {{ getSubjectName(row.subjectId) }}
      </template>
      <template #teacherId="{ row }">
        {{ getTeacherName(row.teacherId) }}
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.timetable {
  padding: 20px;
}

.timetable h2 {
  margin-bottom: 20px;
  color: #333;
}

/* Responsive styles */
@media screen and (max-width: 768px) {
  .timetable {
    padding: 16px;
  }
  
  .timetable h2 {
    font-size: 18px;
  }
}

@media screen and (max-width: 480px) {
  .timetable {
    padding: 12px;
  }
  
  .timetable h2 {
    font-size: 16px;
  }
}
</style>