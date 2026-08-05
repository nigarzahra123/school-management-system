<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const user = ref(null)
const entries = ref([])
const subjects = ref([])
const classes = ref([])
const sections = ref([])

const columns = [
  { key: 'day', label: 'Day', type: 'text' },
  { key: 'timeSlot', label: 'Time Slot', type: 'text' },
  { key: 'subjectId', label: 'Subject', type: 'chip' },
  { key: 'classId', label: 'Class', type: 'text' },
  { key: 'sectionId', label: 'Section', type: 'text' }
]

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user'))
  loadSubjects()
  loadClasses()
  loadSections()
  loadTimetable()
})

const loadSubjects = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/subjects')
    subjects.value = await response.json()
  } catch (err) {
    console.log('Could not fetch subjects:', err)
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

const loadTimetable = async () => {
  if (!user.value) return
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/timetables')
    const all = await response.json()
    entries.value = all.filter(t =>
      t.type === 'teacher' && t.teacherId === Number(user.value.id)
    )
  } catch (err) {
    console.log('Could not fetch timetable:', err)
  }
}

const getSubjectName = (subjectId) => {
  const sub = subjects.value.find(s => s.id === subjectId)
  return sub ? sub.name : 'N/A'
}

const getClassName = (classId) => {
  const cls = classes.value.find(c => c.id === classId)
  return cls ? cls.name : '-'
}

const getSectionName = (sectionId) => {
  const sec = sections.value.find(s => s.id === sectionId)
  return sec ? sec.name : '-'
}
</script>

<template>
  <div class="timetable">
    <h2>My Timetable</h2>

    <DataTable :columns="columns" :rows="entries" row-key="_id" empty-text="No timetable entries found">
      <template #subjectId="{ row }">
        {{ getSubjectName(row.subjectId) }}
      </template>
      <template #classId="{ row }">
        {{ row.classId ? getClassName(row.classId) : '-' }}
      </template>
      <template #sectionId="{ row }">
        {{ row.sectionId ? getSectionName(row.sectionId) : '-' }}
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