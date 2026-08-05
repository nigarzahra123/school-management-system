<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const user = ref(null)
const attendanceRecords = ref([])

const columns = [
  { key: 'date', label: 'Date', type: 'text' },
  { key: 'status', label: 'Status', type: 'chip' }
]

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user'))
  loadAttendance()
})

const loadAttendance = async () => {
  if (!user.value) return

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/attendance')
    const allAttendance = await response.json()
    attendanceRecords.value = allAttendance.filter(a => a.studentId === user.value.id)
  } catch (err) {
    console.log('Could not fetch attendance:', err)
  }
}
</script>

<template>
  <div class="attendance">
    <h2>My Attendance</h2>

    <DataTable :columns="columns" :rows="attendanceRecords" row-key="_id" empty-text="No attendance records found">
      <template #status="{ row }">
        <span :class="row.status.toLowerCase()">{{ row.status }}</span>
      </template>
    </DataTable>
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

.present {
  color: #27ae60;
  font-weight: bold;
}

.absent {
  color: #e74c3c;
  font-weight: bold;
}

/* Responsive styles */
@media screen and (max-width: 768px) {
  .attendance {
    padding: 16px;
  }
  
  .attendance h2 {
    font-size: 18px;
  }
}

@media screen and (max-width: 480px) {
  .attendance {
    padding: 12px;
  }
  
  .attendance h2 {
    font-size: 16px;
  }
}
</style>