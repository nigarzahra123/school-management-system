<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const user = ref(null)
const books = ref([])
const myRequests = ref([])

const columns = [
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'author', label: 'Author', type: 'text' },
  { key: 'available', label: 'Available', type: 'pill' },
  { key: 'myStatus', label: 'My Status', type: 'text' }
]

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user'))
  loadBooks()
  loadMyRequests()
})

const loadBooks = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/books')
    books.value = await response.json()
  } catch (err) {
    console.log('Could not fetch books:', err)
  }
}

const loadMyRequests = async () => {
  if (!user.value) return
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/bookRequests')
    const all = await response.json()
    myRequests.value = all.filter(r => r.studentId === Number(user.value.id))
  } catch (err) {
    console.log('Could not fetch requests:', err)
  }
}

const getRequestStatus = (bookId) => {
  const req = myRequests.value.find(r => r.bookId === bookId)
  return req ? req.status : null
}

const isPending = (bookId) => {
  return getRequestStatus(bookId) === 'Pending'
}

const getStatusClass = (status) => {
  if (status === 'Approved') return 'approved'
  if (status === 'Rejected') return 'rejected'
  return 'pending'
}

const requestBook = async (bookId) => {
  const request = {
    bookId: bookId,
    studentId: Number(user.value.id),
    status: 'Pending',
    requestDate: new Date().toISOString().split('T')[0]
  }

  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/bookRequests', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request)
    })

    if (!response.ok) {
      alert('Could not submit request')
      return
    }

    alert('Book request submitted')
    loadMyRequests()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="library">
    <h2>Library</h2>

    <DataTable :columns="columns" :rows="books" row-key="_id" empty-text="No books available">
      <template #myStatus="{ row }">
        <span v-if="getRequestStatus(row.id)" class="status-badge" :class="getStatusClass(getRequestStatus(row.id))">
          {{ getRequestStatus(row.id) }}
        </span>
        <span v-else>—</span>
      </template>
      <template #actions="{ row }">
        <button @click="requestBook(row.id)" :disabled="isPending(row.id)" class="request-btn">
          Request
        </button>
      </template>
    </DataTable>
  </div>
</template>

<style scoped>
.library {
  padding: 20px;
}

.library h2 {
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

.request-btn {
  padding: 6px 12px;
  background-color: var(--sidebar-bg);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.request-btn:hover:not(:disabled) {
  background-color: var(--sidebar-hover);
}

.request-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

/* Responsive styles */
@media screen and (max-width: 768px) {
  .library {
    padding: 16px;
  }
  
  .library h2 {
    font-size: 18px;
  }
  
  .status-badge {
    font-size: 11px;
    padding: 3px 10px;
  }
  
  .request-btn {
    padding: 5px 10px;
    font-size: 12px;
  }
}

@media screen and (max-width: 480px) {
  .library {
    padding: 12px;
  }
  
  .library h2 {
    font-size: 16px;
  }
  
  .request-btn {
    padding: 4px 8px;
    font-size: 11px;
  }
}
</style>