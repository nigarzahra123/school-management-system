<script setup>
import { ref, onMounted } from 'vue'

const user = ref(null)
const myFee = ref(null)

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user'))
  loadFee()
})

const loadFee = async () => {
  if (!user.value) return
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/fees')
    const all = await response.json()
    const found = all.find(f => f.studentId === Number(user.value.id))
    myFee.value = found || null
  } catch (err) {
    console.log('Could not fetch fee:', err)
  }
}

const getStatusClass = (status) => {
  if (status === 'Paid') return 'approved'
  if (status === 'Unpaid') return 'rejected'
  return 'pending'
}
</script>

<template>
  <div class="fee-status">
    <h2>Fee Status</h2>
    <div v-if="myFee" class="fee-card">
      <p><strong>Amount:</strong> Rs. {{ myFee.amount }}</p>
      <p><strong>Status:</strong> <span class="status-badge" :class="getStatusClass(myFee.status)">{{ myFee.status }}</span></p>
      <p><strong>Last Updated:</strong> {{ myFee.updatedDate }}</p>
    </div>
    <p v-else class="no-data">No fee record yet</p>
  </div>
</template>

<style scoped>
.fee-status {
  padding: 20px;
}

.fee-status h2 {
  margin-bottom: 20px;
  color: #333;
}

.fee-card {
  background: white;
  padding: 20px;
  border-radius: 14px;
  max-width: 400px;
  box-shadow: 0 10px 30px -18px rgba(42, 38, 64, 0.25);
  border-left: 4px solid var(--sidebar-active);
}

.fee-card p {
  margin-bottom: 10px;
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

.no-data {
  text-align: center;
  color: #999;
  margin-top: 20px;
}

/* Responsive styles */
@media screen and (max-width: 768px) {
  .fee-status {
    padding: 16px;
  }
  
  .fee-status h2 {
    font-size: 18px;
  }
  
  .fee-card {
    max-width: 100%;
    padding: 16px;
  }
  
  .status-badge {
    font-size: 12px;
    padding: 3px 10px;
  }
}

@media screen and (max-width: 480px) {
  .fee-status {
    padding: 12px;
  }
  
  .fee-status h2 {
    font-size: 16px;
  }
  
  .fee-card {
    padding: 12px;
  }
}
</style>