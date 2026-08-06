<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const students = ref([])
const fees = ref([])
const classes = ref([])
const sections = ref([])

const selectedStudentId = ref('')
const amount = ref('')
const status = ref('Unpaid')

const columns = [
  { key: 'studentId', label: 'Student', type: 'avatar' },
  { key: 'amount', label: 'Amount', type: 'text' },
  { key: 'status', label: 'Status', type: 'text' },
  { key: 'updatedDate', label: 'Last Updated', type: 'text' }
]

onMounted(() => {
  loadStudents()
  loadFees()
  loadClasses()
  loadSections()
})

const loadStudents = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    const users = await response.json()
    students.value = users.filter(u => u.role === 'Student')
  } catch (err) {
    console.log('Could not fetch students:', err)
  }
}

const loadFees = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/fees')
    fees.value = await response.json()
  } catch (err) {
    console.log('Could not fetch fees:', err)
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

const getStudentName = (studentId) => {
  const student = students.value.find(s => s.id === studentId)
  return student ? student.fullName : 'Unknown Student'
}

const getStudentLabel = (student) => {
  const cls = classes.value.find(c => c.id === student.classId)
  const sec = sections.value.find(s => s.id === student.sectionId)
  const className = cls ? cls.name : 'N/A'
  const sectionName = sec ? sec.name : 'N/A'
  return `${student.fullName} — ${className} ${sectionName}`
}

const getStatusClass = (status) => {
  if (status === 'Paid') return 'approved'
  if (status === 'Unpaid') return 'rejected'
  return 'pending'
}

const saveFee = async () => {
  if (!selectedStudentId.value || !amount.value) {
    alert('Please select a student and enter amount')
    return
  }

  const studentId = Number(selectedStudentId.value)
  const existingFee = fees.value.find(f => f.studentId === studentId)

  const feeData = {
    studentId: studentId,
    amount: Number(amount.value),
    status: status.value,
    updatedDate: new Date().toISOString().split('T')[0]
  }

  try {
    if (existingFee) {
      await fetch(`https://school-management-backend-tfo9.onrender.com/api/fees/${existingFee._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feeData)
      })
    } else {
      await fetch('https://school-management-backend-tfo9.onrender.com/api/fees', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(feeData)
      })
    }

    selectedStudentId.value = ''
    amount.value = ''
    status.value = 'Unpaid'
    loadFees()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const editFee = (fee) => {
  selectedStudentId.value = String(fee.studentId)
  amount.value = fee.amount
  status.value = fee.status
}
</script>

<template>
  <div class="fee-management">
    <h2>Fee Management</h2>

    <div class="form-box">
      <div class="form-group">
        <label>Select Student:</label>
        <select v-model="selectedStudentId">
          <option value="" disabled>-- Select Student --</option>
          <option v-for="s in students" :key="s.id" :value="s.id">{{ getStudentLabel(s) }}</option>
        </select>
      </div>
      <div class="form-group">
        <label>Amount:</label>
        <input type="number" v-model="amount" placeholder="Fee amount" />
      </div>
      <div class="form-group">
        <label>Status:</label>
        <select v-model="status">
          <option value="Paid">Paid</option>
          <option value="Unpaid">Unpaid</option>
          <option value="Partial">Partial</option>
        </select>
      </div>
      <button @click="saveFee" class="submit-btn">Save Fee Record</button>
    </div>

    <h3>All Fee Records</h3>
    <DataTable :columns="columns" :rows="fees" row-key="_id" empty-text="No fee records yet">
      <template #studentId="{ row }">
        {{ getStudentName(row.studentId) }}
      </template>
      <template #amount="{ row }">
        Rs. {{ row.amount }}
      </template>
      <template #status="{ row }">
        <span class="status-badge" :class="getStatusClass(row.status)">{{ row.status }}</span>
      </template>

    </DataTable>
  </div>
</template>

<style scoped>
.fee-management {
  padding: 20px;
}

.fee-management h2 {
  margin-bottom: 20px;
  color: #333;
}

.fee-management h3 {
  margin: 25px 0 15px 0;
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

.form-group select,
.form-group input {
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

.edit-btn {
  padding: 6px 12px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.edit-btn:hover {
  background-color: #2980b9;
}

/* Responsive styles */
@media screen and (max-width: 768px) {
  .fee-management {
    padding: 16px;
  }
  
  .fee-management h2 {
    font-size: 18px;
  }
  
  .fee-management h3 {
    font-size: 16px;
  }
  
  .form-box {
    width: 90%;
    padding: 20px;
    max-width: none;
  }
  
  .form-group {
    margin-bottom: 12px;
  }
  
  .form-group label {
    font-size: 12px;
  }
  
  .form-group select,
  .form-group input {
    padding: 10px;
    font-size: 14px;
  }
  
  .submit-btn {
    padding: 8px 16px;
    font-size: 13px;
    width: 100%;
  }
  
  .edit-btn {
    padding: 5px 10px;
    font-size: 12px;
  }
}

@media screen and (max-width: 480px) {
  .fee-management {
    padding: 12px;
  }
  
  .fee-management h2 {
    font-size: 16px;
  }
  
  .form-box {
    width: 95%;
    padding: 15px;
  }
  
  .edit-btn {
    padding: 4px 8px;
    font-size: 11px;
  }
}
</style>