<script setup>
import { ref, onMounted } from 'vue'
import Navbar from '../components/Navbar.vue'
import Sidebar from '../components/Sidebar.vue'
import Footer from '../components/Footer.vue'
import Attendance from './Attendance.vue'
import Marks from './Marks.vue'
import Timetable from './Timetable.vue'
import ApplyLeave from './ApplyLeave.vue'
import LeaveRequests from './LeaveRequests.vue'
import StatCard from '../components/StatCard.vue'

const user = ref(null)
const currentPage = ref('Dashboard')
const sidebarRef = ref(null)

const pendingLeaveRequests = ref(0)

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user'))
  loadDashboardInfo()
})

const loadDashboardInfo = async () => {
  try {
    const response = await fetch('https://school-management-backend-tfo9.onrender.com/api/leaves')
    const leaves = await response.json()
    pendingLeaveRequests.value = leaves.filter(l => l.applicantRole === 'Student' && l.status === 'Pending').length
  } catch (err) {
    console.log('Could not fetch leaves:', err)
  }
}
const handleMenuClick = (page) => {
  currentPage.value = page
  if (page === 'Dashboard') loadDashboardInfo()
}

const toggleSidebar = () => {
  if (sidebarRef.value) {
    sidebarRef.value.toggleMobile()
  }
}
</script>

<template>
  <div class="layout">
    <Navbar @toggle-sidebar="toggleSidebar" />
    <div class="main-content">
      <Sidebar ref="sidebarRef" :role="user?.role" @menu-click="handleMenuClick" />
      <div class="content">
        <div v-if="currentPage === 'Dashboard'">
          <h2>Teacher Dashboard</h2>
          <p>Welcome back, {{ user?.fullName }}!</p>
         <div class="stats-grid">
  <StatCard label="Name" :value="user?.fullName" />
  <StatCard label="Subject" :value="user?.subject" />
  <StatCard label="Pending Leave Requests" :value="pendingLeaveRequests" />
</div>
        </div>
        <Attendance v-else-if="currentPage === 'Attendance'" />
        <Marks v-else-if="currentPage === 'Marks'" />
        <Timetable v-else-if="currentPage === 'Timetable'" />
        <ApplyLeave v-else-if="currentPage === 'Apply Leave'" />
        <LeaveRequests v-else-if="currentPage === 'Leave Requests'" />
        <div v-else>
          <h2>{{ currentPage }}</h2>
          <p>This section is built in a later phase</p>
        </div>
      </div>
    </div>
    <Footer />
  </div>
</template>

<style scoped>
.layout {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.main-content {
  display: flex;
  flex: 1;
}
.content {
  flex: 1;
  padding: 20px;
  background-color: var(--bg-light);
}
.content h2 {
  color: var(--sidebar-bg);
  margin-bottom: 6px;
  font-size: 24px;
  font-weight: 700;
  position: relative;
  display: inline-block;
  padding-bottom: 8px;
}

.content h2::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 50px;
  height: 3px;
  background-color: var(--primary-500);
  border-radius: 2px;
}

.content p {
  color: #7a7a8c;
  font-size: 14px;
  margin-bottom: 8px;
  margin-top: 12px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 30px;
}

.stat-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.stat-card h3 {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
}

.stat-text {
  color: #3498db;
  font-size: 22px;
  font-weight: bold;
  margin: 0;
}

.stat-number {
  color: #3498db;
  font-size: 32px;
  font-weight: bold;
  margin: 0;
}
</style>