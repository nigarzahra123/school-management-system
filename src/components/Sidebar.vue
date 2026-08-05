<script setup>
import { ref } from 'vue'

const props = defineProps({
  role: String,
  designation: String
})

const emit = defineEmits(['menu-click'])

const currentPage = ref('Dashboard')
const isMobileOpen = ref(false)

const adminMenu = [
  'Dashboard', 'Student Management', 'Teacher Management', 'Staff Management', 'Admin Management',
  'Class Management', 'Section Management', 'Subject Management', 'Branch Management', 
  'Timetable Management', 'Fee Management', 'Result Management', 'Leave Management', 'Logout'
]

const teacherMenu = [
  'Dashboard', 'Attendance',  'Marks', 'Timetable', 'Leave Requests','Apply Leave', 'Logout'
]

const studentMenu = [
  'Dashboard', 'Attendance', 'Results', 'Timetable', 'Fee Status', 'Library', 
  'Apply Leave', 'Logout'
]

const librarianMenu = ['Dashboard', 'Library', 'Logout']

const departmentHeadMenu = ['Dashboard', 'Leave Overview', 'Logout']

const getMenu = () => {
  if (props.role === 'Admin') return adminMenu
  if (props.role === 'Teacher') return teacherMenu
  if (props.role === 'Student') return studentMenu
  if (props.role === 'Staff' && props.designation === 'Librarian') return librarianMenu
  if (props.role === 'Staff' && props.designation === 'Department Head') return departmentHeadMenu
  return []
}

const handleMenuClick = (item) => {
  if (item === 'Logout') {
    localStorage.removeItem('user')
    window.location.href = '/login'
    return
  }
  currentPage.value = item
  emit('menu-click', item)
  // Close mobile sidebar after selecting an item
  if (window.innerWidth <= 768) {
    isMobileOpen.value = false
  }
}

const toggleMobile = () => {
  isMobileOpen.value = !isMobileOpen.value
}

// Expose toggle function to parent
defineExpose({
  toggleMobile
})
</script>

<template>
  <div class="sidebar" :class="{ 'mobile-open': isMobileOpen }">
    <h3>{{ role }} Menu</h3>
    <ul>
      <li v-for="item in getMenu()" :key="item" 
          :class="{ active: currentPage === item, logout: item === 'Logout' }"
          @click="handleMenuClick(item)">
        <span class="dot"></span>
        <span class="label">{{ item }}</span>
      </li>
    </ul>
  </div>
  <!-- Mobile overlay -->
  <div v-if="isMobileOpen" class="sidebar-overlay" @click="toggleMobile"></div>
</template>

<style scoped>
.sidebar {
  width: 200px;
  background-color: var(--sidebar-bg);
  color: white;
  padding: 20px 12px;
  height: 100%;
  overflow-y: auto;
  box-sizing: border-box;
}

.sidebar h3 {
  text-align: center;
  margin-bottom: 18px;
  padding: 0 10px;
  color: var(--primary-100);
  font-weight: 600;
  letter-spacing: 0.3px;
}

.sidebar ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 16px;
  cursor: pointer;
  border-radius: 10px;
  color: #d8d5ec;
  font-size: 14.5px;
  transition: background-color 0.2s ease, transform 0.15s ease, color 0.2s ease;
}

.sidebar li .dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
  opacity: 0;
  transform: scale(0.4);
  transition: opacity 0.2s ease, transform 0.2s ease;
  flex-shrink: 0;
}

.sidebar li:hover {
  background-color: rgba(255, 255, 255, 0.08);
  color: #fff;
  transform: translateX(3px);
}

.sidebar li:hover .dot {
  opacity: 0.6;
  transform: scale(1);
}

.sidebar li.active {
  background: linear-gradient(90deg, rgba(106, 90, 205, 0.5), rgba(106, 90, 205, 0.18));
  color: #fff;
  font-weight: 600;
  transform: translateX(3px);
}

.sidebar li.active .dot {
  opacity: 1;
  transform: scale(1);
  background: #b7aef5;
  box-shadow: 0 0 6px rgba(183, 174, 245, 0.8);
}

.sidebar li.logout {
  color: #f1a7ae;
  margin-top: 10px;
}

.sidebar li.logout:hover {
  background-color: rgba(220, 38, 38, 0.18);
  color: #ffb4bb;
}

.sidebar-overlay {
  display: none;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
}

/* Mobile sidebar styles */
@media screen and (max-width: 768px) {
  .sidebar {
    position: fixed;
    left: -200px;
    top: 0;
    z-index: 1000;
    transition: left 0.3s ease;
    height: 100vh;
  }
  
  .sidebar.mobile-open {
    left: 0;
  }
  
  .sidebar-overlay {
    display: block;
  }
}
</style>