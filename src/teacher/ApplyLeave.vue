<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const user = ref(null)
const myLeaves = ref([])

const reason = ref('')
const fromDate = ref('')
const toDate = ref('')

const columns = [
  { key: 'reason', label: 'Reason', type: 'text' },
  { key: 'fromDate', label: 'From', type: 'text' },
  { key: 'toDate', label: 'To', type: 'text' },
  { key: 'appliedDate', label: 'Applied On', type: 'text' },
  { key: 'status', label: 'Status', type: 'text' }
]

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user'))
  loadMyLeaves()
})

const loadMyLeaves = async () => {
  if (!user.value) return
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/leaves')
    const allLeaves = await response.json()
    myLeaves.value = allLeaves.filter(l => l.applicantId === Number(user.value.id))
  } catch (err) {
    console.log('Could not fetch leaves:', err)
  }
}

const getStatusClass = (status) => {
  if (status.includes('Approved')) return 'approved'
  if (status.includes('Rejected')) return 'rejected'
  return 'pending'
}

const submitLeave = async () => {
  if (!reason.value || !fromDate.value || !toDate.value) {
    alert('Please fill all fields')
    return
  }

  const leave = {
    applicantId: Number(user.value.id),
    applicantName: user.value.fullName,
    applicantRole: 'Teacher',
    reason: reason.value,
    fromDate: fromDate.value,
    toDate: toDate.value,
    status: 'Pending',
    appliedDate: new Date().toISOString().split('T')[0]
  }

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/leaves', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leave)
    })

    if (!response.ok) {
      alert('Could not submit leave application')
      return
    }

    reason.value = ''
    fromDate.value = ''
    toDate.value = ''

    alert('Leave application submitted')
    loadMyLeaves()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="leave">
    <h2>Apply Leave</h2>

    <div class="form-box">
      <div class="form-group">
        <label>Reason:</label>
        <textarea v-model="reason" rows="3" placeholder="Reason for leave"></textarea>
      </div>
      <div class="form-group">
        <label>From Date:</label>
        <input type="date" v-model="fromDate" />
      </div>
      <div class="form-group">
        <label>To Date:</label>
        <input type="date" v-model="toDate" />
      </div>
      <button @click="submitLeave" class="submit-btn">Submit Leave Application</button>
    </div>

    <h3>My Leave History</h3>
    <DataTable :columns="columns" :rows="myLeaves" row-key="_id" empty-text="No leave applications yet">
      <template #status="{ row }">
        <span class="status-badge" :class="getStatusClass(row.status)">{{ row.status }}</span>
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.leave {
  padding: 20px;
}

.leave h2 {
  margin-bottom: 20px;
  color: #333;
}

.leave h3 {
  margin: 30px 0 15px 0;
  color: #333;
}

.form-box {
  background: white;
  padding: 20px;
  border-radius: 8px;
  max-width: 500px;
  margin-bottom: 20px;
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
.form-group textarea {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  box-sizing: border-box;
  font-family: inherit;
}

.submit-btn {
  padding: 10px 20px;
  background-color: var(--sidebar-bg);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.submit-btn:hover {
  background-color: var(--sidebar-hover);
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
  .leave {
    padding: 16px;
  }
  
  .leave h2 {
    font-size: 18px;
  }
  
  .leave h3 {
    font-size: 16px;
  }
  
  .form-box {
    max-width: 100%;
    padding: 16px;
  }
  
  .form-group {
    margin-bottom: 12px;
  }
  
  .form-group label {
    font-size: 12px;
  }
  
  .form-group input,
  .form-group textarea {
    padding: 10px;
    font-size: 14px;
  }
  
  .submit-btn {
    padding: 8px 16px;
    font-size: 13px;
    width: 100%;
  }
  
  .status-badge {
    font-size: 11px;
    padding: 3px 10px;
  }
}

@media screen and (max-width: 480px) {
  .leave {
    padding: 12px;
  }
  
  .leave h2 {
    font-size: 16px;
  }
  
  .form-box {
    padding: 12px;
  }
  
  .submit-btn {
    padding: 10px;
    font-size: 12px;
  }
}
</style>