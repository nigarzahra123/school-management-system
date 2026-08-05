<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const leaves = ref([])

const columns = [
  { key: 'applicantName', label: 'Applicant', type: 'text' },
  { key: 'applicantRole', label: 'Role', type: 'chip' },
  { key: 'reason', label: 'Reason', type: 'text' },
  { key: 'fromDate', label: 'From', type: 'text' },
  { key: 'toDate', label: 'To', type: 'text' },
  { key: 'appliedDate', label: 'Applied On', type: 'text' },
  { key: 'status', label: 'Status', type: 'text' }
]

onMounted(() => {
  loadLeaves()
})

const loadLeaves = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/leaves')
    const all = await response.json()
    leaves.value = all.filter(l => l.applicantRole === 'Teacher')
  } catch (err) {
    console.log('Could not fetch leaves:', err)
  }
}

const getStatusClass = (status) => {
  if (status.includes('Approved')) return 'approved'
  if (status.includes('Rejected')) return 'rejected'
  return 'pending'
}

const approveLeave = async (id) => {
  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/leaves/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Approved by Admin' })
    })
    loadLeaves()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const rejectLeave = async (id) => {
  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/leaves/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Rejected by Admin' })
    })
    loadLeaves()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="leave-management">
    <h2>Leave Management (Teacher Leaves)</h2>

    <DataTable :columns="columns" :rows="leaves" row-key="_id" empty-text="No leave applications found">
      <template #status="{ row }">
        <span class="status-badge" :class="getStatusClass(row.status)">{{ row.status }}</span>
      </template>
      <template #actions="{ row }">
        <button
          v-if="row.status === 'Pending'"
          @click="approveLeave(row._id)"
          class="approve-btn"
        >
          Approve
        </button>
        <button
          v-if="row.status === 'Pending'"
          @click="rejectLeave(row._id)"
          class="reject-btn"
        >
          Reject
        </button>
        <span v-if="row.status !== 'Pending'" class="decided">—</span>
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.leave-management {
  padding: 20px;
}

.leave-management h2 {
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

.approve-btn {
  padding: 6px 12px;
  background-color: #27ae60;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 5px;
}

.approve-btn:hover {
  background-color: #219150;
}

.reject-btn {
  padding: 6px 12px;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.reject-btn:hover {
  background-color: #c0392b;
}

.decided {
  color: #999;
}

/* Responsive styles */
@media screen and (max-width: 768px) {
  .leave-management {
    padding: 16px;
  }
  
  .leave-management h2 {
    font-size: 18px;
  }
  
  .status-badge {
    font-size: 11px;
    padding: 3px 10px;
  }
  
  .approve-btn,
  .reject-btn {
    padding: 5px 10px;
    font-size: 12px;
  }
}

@media screen and (max-width: 480px) {
  .leave-management {
    padding: 12px;
  }
  
  .leave-management h2 {
    font-size: 16px;
  }
  
  .approve-btn,
  .reject-btn {
    padding: 4px 8px;
    font-size: 11px;
  }
}
</style>