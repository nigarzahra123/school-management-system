<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const leaveColumns = [
  { key: 'applicantName', label: 'Applicant' },
  { key: 'applicantRole', label: 'Role' },
  { key: 'reason', label: 'Reason' },
  { key: 'fromDate', label: 'From' },
  { key: 'toDate', label: 'To' },
  { key: 'appliedDate', label: 'Applied On' },
  { key: 'status', label: 'Status' }
]

const leaves = ref([])

onMounted(() => {
  loadLeaves()
})

const loadLeaves = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/leaves')
    leaves.value = await response.json()
  } catch (err) {
    console.log('Could not fetch leaves:', err)
  }
}

const getStatusClass = (status) => {
  if (status.includes('Approved')) return 'approved'
  if (status.includes('Rejected')) return 'rejected'
  return 'pending'
}
</script>

<template>
  <div class="leave-view">
    <h2>Leave Overview</h2>

    <DataTable :columns="leaveColumns" :rows="leaves" row-key="_id" empty-text="No leave applications found">
      <template #status="{ row }">
        <span class="status-badge" :class="getStatusClass(row.status)">{{ row.status }}</span>
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.leave-view {
  padding: 20px;
}

.leave-view h2 {
  margin-bottom: 20px;
  color: #333;
}

.status-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
}

.status-badge.pending {
  background: #fff3cd;
  color: #856404;
}

.status-badge.approved {
  background: #d4edda;
  color: #155724;
}

.status-badge.rejected {
  background: #f8d7da;
  color: #721c24;
}

/* Responsive styles */
@media screen and (max-width: 768px) {
  .leave-view {
    padding: 16px;
  }
  
  .leave-view h2 {
    font-size: 18px;
  }
  
  .status-badge {
    font-size: 11px;
    padding: 3px 10px;
  }
}

@media screen and (max-width: 480px) {
  .leave-view {
    padding: 12px;
  }
  
  .leave-view h2 {
    font-size: 16px;
  }
}
</style>