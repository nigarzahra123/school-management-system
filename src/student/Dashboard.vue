<script setup>
import { ref, onMounted } from 'vue'
import Navbar from '../components/Navbar.vue'
import Sidebar from '../components/Sidebar.vue'
import Footer from '../components/Footer.vue'
import Attendance from './Attendance.vue'
import Results from './Results.vue'
import Timetable from './Timetable.vue'
import ApplyLeave from './ApplyLeave.vue'
import Library from './Library.vue'
import FeeStatus from './FeeStatus.vue'
import StatCard from '../components/StatCard.vue'

const user = ref(null)
const currentPage = ref('Dashboard')
const sidebarRef = ref(null)

const className = ref('—')
const sectionName = ref('—')
const feeStatus = ref('—')

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user'))
  loadDashboardInfo()
})

const loadDashboardInfo = async () => {
  if (!user.value) return

  try {
    const classesResponse = await fetch('https://school-management-backend-tfo9.onrender.com/api/classes')
    const classes = await classesResponse.json()
    const foundClass = classes.find(c => c.id === user.value.classId)
    className.value = foundClass ? foundClass.name : '—'
  } catch (err) {
    console.log('Could not fetch classes:', err)
  }

  try {
    const sectionsResponse = await fetch('https://school-management-backend-tfo9.onrender.com/api/sections')
    const sections = await sectionsResponse.json()
    const foundSection = sections.find(s => s.id === user.value.sectionId)
    sectionName.value = foundSection ? foundSection.name : '—'
  } catch (err) {
    console.log('Could not fetch sections:', err)
  }

  try {
    const feesResponse = await fetch('https://school-management-backend-tfo9.onrender.com/api/fees')
    const fees = await feesResponse.json()
    const foundFee = fees.find(f => f.studentId === Number(user.value.id))
    feeStatus.value = foundFee ? foundFee.status : 'No Record'
  } catch (err) {
    console.log('Could not fetch fees:', err)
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
          <h2>Student Dashboard</h2>
          <p>Welcome back, {{ user?.fullName }}!</p>
          <div class="stats-grid">
  <StatCard label="Name" :value="user?.fullName" />
  <StatCard label="Class" :value="className" />
  <StatCard label="Section" :value="sectionName" />
  <StatCard label="Fee Status" :value="feeStatus" />
</div>
        </div>
        <Attendance v-else-if="currentPage === 'Attendance'" />
        <Results v-else-if="currentPage === 'Results'" />
        <Timetable v-else-if="currentPage === 'Timetable'" />
        <ApplyLeave v-else-if="currentPage === 'Apply Leave'" />
        <Library v-else-if="currentPage === 'Library'" />
        <FeeStatus v-else-if="currentPage === 'Fee Status'" />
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
</style>