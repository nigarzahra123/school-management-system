<script setup>
import { ref, onMounted, computed } from 'vue'
import DataTable from '../components/DataTable.vue'

const user = ref(null)
const results = ref([])
const subjects = ref([])

const columns = [
  { key: 'subjectId', label: 'Subject', type: 'chip' },
  { key: 'marksObtained', label: 'Marks Obtained', type: 'text' },
  { key: 'totalMarks', label: 'Total Marks', type: 'text' },
  { key: 'percentage', label: 'Percentage', type: 'text' },
  { key: 'grade', label: 'Grade', type: 'chip' }
]

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user'))
  loadSubjects()
  loadResults()
})

const loadSubjects = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/subjects')
    subjects.value = await response.json()
  } catch (err) {
    console.log('Could not fetch subjects:', err)
  }
}

const loadResults = async () => {
  if (!user.value) return
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/results')
    const allResults = await response.json()
    results.value = allResults.filter(r => r.studentId === user.value.id)
  } catch (err) {
    console.log('Could not fetch results:', err)
  }
}

const getSubjectName = (subjectId) => {
  const sub = subjects.value.find(s => s.id === subjectId)
  return sub ? sub.name : 'N/A'
}

const getGrade = (percentage) => {
  if (percentage >= 80) return 'A'
  if (percentage >= 60) return 'B'
  if (percentage >= 40) return 'C'
  return 'F'
}

const totalObtained = computed(() =>
  results.value.reduce((sum, r) => sum + r.marksObtained, 0)
)

const totalMax = computed(() =>
  results.value.reduce((sum, r) => sum + r.totalMarks, 0)
)

const overallPercentage = computed(() =>
  totalMax.value > 0 ? (totalObtained.value / totalMax.value) * 100 : 0
)
</script>

<template>
  <div class="results">
    <h2>My Results</h2>

    <DataTable :columns="columns" :rows="results" row-key="_id" empty-text="No results published yet">
      <template #subjectId="{ row }">
        {{ getSubjectName(row.subjectId) }}
      </template>
      <template #percentage="{ row }">
        {{ row.percentage.toFixed(2) }}%
      </template>
      <template #grade="{ row }">
        {{ getGrade(row.percentage) }}
      </template>
    </DataTable>

    <div v-if="results.length > 0" class="summary-box">
      <span>Overall: <strong>{{ totalObtained }} / {{ totalMax }}</strong></span>
      <span>{{ overallPercentage.toFixed(2) }}%</span>
      <span class="grade-chip">Grade {{ getGrade(overallPercentage) }}</span>
    </div>
  </div>
</template>

<style scoped>
.results {
  padding: 20px;
}

.results h2 {
  margin-bottom: 20px;
  color: #333;
}

.summary-box {
  margin-top: 16px;
  padding: 14px 20px;
  background: var(--primary-50);
  border-radius: 10px;
  display: flex;
  gap: 24px;
  align-items: center;
  font-size: 14px;
  color: var(--text-dark);
}

.grade-chip {
  background: var(--sidebar-active);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 700;
}

/* Responsive styles */
@media screen and (max-width: 768px) {
  .results {
    padding: 16px;
  }
  
  .results h2 {
    font-size: 18px;
  }
  
  .summary-box {
    flex-direction: column;
    gap: 12px;
    padding: 12px;
    font-size: 13px;
  }
}

@media screen and (max-width: 480px) {
  .results {
    padding: 12px;
  }
  
  .results h2 {
    font-size: 16px;
  }
  
  .summary-box {
    font-size: 12px;
    padding: 10px;
  }
}
</style>