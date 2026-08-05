<script setup>
import { ref, onMounted } from 'vue'
import DataTable from '../components/DataTable.vue'

const books = ref([])
const requests = ref([])
const students = ref([])

const name = ref('')
const author = ref('')
const isbn = ref('')
const quantity = ref('')
const editingId = ref(null)

const bookColumns = [
  { key: 'name', label: 'Name', type: 'text' },
  { key: 'author', label: 'Author', type: 'text' },
  { key: 'isbn', label: 'ISBN', type: 'text' },
  { key: 'quantity', label: 'Quantity', type: 'text' },
  { key: 'available', label: 'Available', type: 'pill' }
]

const requestColumns = [
  { key: 'studentId', label: 'Student', type: 'avatar' },
  { key: 'bookId', label: 'Book', type: 'chip' },
  { key: 'requestDate', label: 'Request Date', type: 'text' },
  { key: 'status', label: 'Status', type: 'text' }
]

onMounted(() => {
  loadBooks()
  loadRequests()
  loadStudents()
})

const loadBooks = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/books')
    books.value = await response.json()
  } catch (err) {
    console.log('Could not fetch books:', err)
  }
}

const loadRequests = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/bookRequests')
    const all = await response.json()
    requests.value = all.filter(r => r.status === 'Pending')
  } catch (err) {
    console.log('Could not fetch requests:', err)
  }
}

const loadStudents = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    students.value = await response.json()
  } catch (err) {
    console.log('Could not fetch students:', err)
  }
}

const getBookName = (bookId) => {
  const book = books.value.find(b => b.id === bookId)
  return book ? book.name : 'Unknown Book'
}

const getStudentName = (studentId) => {
  const student = students.value.find(u => u.id === studentId)
  return student ? student.fullName : 'Unknown Student'
}

const resetForm = () => {
  name.value = ''
  author.value = ''
  isbn.value = ''
  quantity.value = ''
  editingId.value = null
}

const saveBook = async () => {
  if (!name.value || !author.value || !isbn.value || !quantity.value) {
    alert('Please fill all fields')
    return
  }

  try {
    if (editingId.value !== null) {
      const book = books.value.find(b => b.id === editingId.value)
      const diff = Number(quantity.value) - book.quantity

      await fetch(`https://school-management-backend-tfo9.onrender.com/api/books/${book._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.value,
          author: author.value,
          isbn: isbn.value,
          quantity: Number(quantity.value),
          available: book.available + diff
        })
      })
    } else {
      await fetch('https://school-management-backend-tfo9.onrender.com/api/books', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.value,
          author: author.value,
          isbn: isbn.value,
          quantity: Number(quantity.value),
          available: Number(quantity.value)
        })
      })
    }

    resetForm()
    loadBooks()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const editBook = (book) => {
  editingId.value = book.id
  name.value = book.name
  author.value = book.author
  isbn.value = book.isbn
  quantity.value = book.quantity
}

const deleteBook = async (book) => {
  if (!confirm('Delete this book?')) return
  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/books/${book._id}`, {
      method: 'DELETE'
    })
    loadBooks()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const acceptRequest = async (request) => {
  const book = books.value.find(b => b.id === request.bookId)

  if (!book || book.available <= 0) {
    alert('No copies available to approve this request')
    return
  }

  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/books/${book._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ available: book.available - 1 })
    })

    await fetch(`https://school-management-backend-tfo9.onrender.com/api/bookRequests/${request._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Approved' })
    })

    loadBooks()
    loadRequests()
  } catch (err) {
    alert('Could not connect to server')
  }
}

const rejectRequest = async (id) => {
  try {
    await fetch(`https://school-management-backend-tfo9.onrender.com/api/bookRequests/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Rejected' })
    })
    loadRequests()
  } catch (err) {
    alert('Could not connect to server')
  }
}
</script>

<template>
  <div class="library">
    <h2>Library Management</h2>

    <div class="form-box">
      <h3>{{ editingId !== null ? 'Edit Book' : 'Add Book' }}</h3>
      <div class="form-group">
        <label>Book Name:</label>
        <input type="text" v-model="name" placeholder="Book name" />
      </div>
      <div class="form-group">
        <label>Author:</label>
        <input type="text" v-model="author" placeholder="Author name" />
      </div>
      <div class="form-group">
        <label>ISBN:</label>
        <input type="text" v-model="isbn" placeholder="ISBN number" />
      </div>
      <div class="form-group">
        <label>Quantity:</label>
        <input type="number" v-model="quantity" placeholder="Total copies" />
      </div>
      <button @click="saveBook" class="submit-btn">{{ editingId !== null ? 'Update Book' : 'Add Book' }}</button>
      <button v-if="editingId !== null" @click="resetForm" class="cancel-btn">Cancel</button>
    </div>

    <h3>All Books</h3>
    <DataTable :columns="bookColumns" :rows="books" row-key="_id" empty-text="No books added yet">
      <template #actions="{ row }">
        <button @click="editBook(row)" class="edit-btn">Edit</button>
        <button @click="deleteBook(row)" class="delete-btn">Delete</button>
      </template>
    </DataTable>

    <h3>Book Requests</h3>
    <DataTable :columns="requestColumns" :rows="requests" row-key="_id" empty-text="No pending book requests">
      <template #studentId="{ row }">
        {{ getStudentName(row.studentId) }}
      </template>
      <template #bookId="{ row }">
        {{ getBookName(row.bookId) }}
      </template>
      <template #status="{ row }">
        <span class="status-badge pending">{{ row.status }}</span>
      </template>
      <template #actions="{ row }">
        <button @click="acceptRequest(row)" class="approve-btn">Accept</button>
        <button @click="rejectRequest(row._id)" class="reject-btn">Reject</button>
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

.library h3 {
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
  margin-right: 8px;
}

.submit-btn:hover {
  background-color: var(--sidebar-hover);
}

.cancel-btn {
  padding: 10px 20px;
  background-color: #999;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.cancel-btn:hover {
  background-color: #777;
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

.edit-btn {
  padding: 6px 12px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin-right: 5px;
}

.edit-btn:hover {
  background-color: #2980b9;
}

.delete-btn {
  padding: 6px 12px;
  background-color: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.delete-btn:hover {
  background-color: #c0392b;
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

/* Responsive styles */
@media screen and (max-width: 768px) {
  .library {
    padding: 16px;
  }
  
  .library h2 {
    font-size: 18px;
  }
  
  .library h3 {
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
  
  .form-group input {
    padding: 10px;
    font-size: 14px;
  }
  
  .submit-btn,
  .cancel-btn {
    padding: 8px 16px;
    font-size: 13px;
  }
  
  .status-badge {
    font-size: 11px;
    padding: 3px 10px;
  }
  
  .edit-btn,
  .delete-btn,
  .approve-btn,
  .reject-btn {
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
  
  .form-box {
    padding: 12px;
  }
  
  .submit-btn,
  .cancel-btn {
    width: 100%;
    margin-bottom: 8px;
  }
  
  .edit-btn,
  .delete-btn,
  .approve-btn,
  .reject-btn {
    padding: 4px 8px;
    font-size: 11px;
  }
}
</style>