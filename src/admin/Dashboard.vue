<script setup>
import { ref, onMounted } from 'vue'
import Navbar from '../components/Navbar.vue'
import Sidebar from '../components/Sidebar.vue'
import Footer from '../components/Footer.vue'
import StudentManagement from './StudentManagement.vue'
import TeacherManagement from './TeacherManagement.vue'
import StaffManagement from './StaffManagement.vue'
import AdminManagement from './AdminManagement.vue'
import ClassManagement from './ClassManagement.vue'
import SectionManagement from './SectionManagement.vue'
import SubjectManagement from './SubjectManagement.vue'
import BranchManagement from './BranchManagement.vue'
import ResultManagement from './ResultManagement.vue'
import TimetableManagement from './TimetableManagement.vue'
import LeaveManagement from './LeaveManagement.vue'
import FeeManagement from './FeeManagement.vue'
import StatCard from '../components/StatCard.vue'

const user = ref(null)
const currentPage = ref('Dashboard')
const sidebarRef = ref(null)

const stats = ref({
  totalStudents: 0,
  totalTeachers: 0,
  totalStaff: 0,
  totalClasses: 0,
  totalSubjects: 0,
  totalBranches: 0,
  pendingLeaves: 0
})

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user'))
  loadStats()
})

const loadStats = async () => {
  try {
    const usersResponse = await fetch('https://school-management-backend-tfo9.onrender.com/api/users')
    const users = await usersResponse.json()

    stats.value.totalStudents = users.filter(u => u.role === 'Student').length
    stats.value.totalTeachers = users.filter(u => u.role === 'Teacher').length
    stats.value.totalStaff = users.filter(u => u.role === 'Staff').length
  } catch (err) {
    console.log('Could not fetch users:', err)
  }

  try {
    const classesResponse = await fetch('https://school-management-backend-tfo9.onrender.com/api/classes')
    const classes = await classesResponse.json()
    stats.value.totalClasses = classes.length
  } catch (err) {
    console.log('Could not fetch classes:', err)
  }

  try {
    const subjectsResponse = await fetch('https://school-management-backend-tfo9.onrender.com/api/subjects')
    const subjects = await subjectsResponse.json()
    stats.value.totalSubjects = subjects.length
  } catch (err) {
    console.log('Could not fetch subjects:', err)
  }

  try {
    const branchesResponse = await fetch('https://school-management-backend-tfo9.onrender.com/api/branches')
    const branches = await branchesResponse.json()
    stats.value.totalBranches = branches.length
  } catch (err) {
    console.log('Could not fetch branches:', err)
  }

  try {
  const leavesResponse = await fetch('https://school-management-backend-tfo9.onrender.com/api/leaves')
  const leaves = await leavesResponse.json()
  stats.value.pendingLeaves = leaves.filter(l => l.status === 'Pending').length
} catch (err) {
  console.log('Could not fetch leaves:', err)
}
}

const handleMenuClick = (page) => {
  currentPage.value = page
  if (page === 'Dashboard') loadStats()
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
          <h2>Admin Dashboard</h2>
          <p>Welcome back, {{ user?.fullName }}!</p>
          <div class="stats-grid">
           <div class="stats-grid">
  <StatCard label="Total Students" :value="stats.totalStudents" />
  <StatCard label="Total Teachers" :value="stats.totalTeachers" />
  <StatCard label="Total Staff" :value="stats.totalStaff" />
  <StatCard label="Total Classes" :value="stats.totalClasses" />
  <StatCard label="Total Subjects" :value="stats.totalSubjects" />
  <StatCard label="Total Branches" :value="stats.totalBranches" />
  <StatCard label="Pending Leaves" :value="stats.pendingLeaves" />
</div>
          </div>
        </div>
        <StudentManagement v-else-if="currentPage === 'Student Management'" />
        <TeacherManagement v-else-if="currentPage === 'Teacher Management'" />
        <StaffManagement v-else-if="currentPage === 'Staff Management'" />
        <AdminManagement v-else-if="currentPage === 'Admin Management'" />
        <ClassManagement v-else-if="currentPage === 'Class Management'" />
        <SectionManagement v-else-if="currentPage === 'Section Management'" />
        <SubjectManagement v-else-if="currentPage === 'Subject Management'" />
        <BranchManagement v-else-if="currentPage === 'Branch Management'" />
        <ResultManagement v-else-if="currentPage === 'Result Management'" />
        <TimetableManagement v-else-if="currentPage === 'Timetable Management'" />
        <LeaveManagement v-else-if="currentPage === 'Leave Management'" />
        <FeeManagement v-else-if="currentPage === 'Fee Management'" />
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
  background-color: #f5f5f5;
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
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 30px;
}




</style>