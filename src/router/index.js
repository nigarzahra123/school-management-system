import { createRouter, createWebHistory } from 'vue-router'
import Login from '../views/Login.vue'
import AdminDashboard from '../admin/Dashboard.vue'
import TeacherDashboard from '../teacher/Dashboard.vue'
import StudentDashboard from '../student/Dashboard.vue'
import LibrarianDashboard from '../staff/LibrarianDashboard.vue'
import DepartmentHeadDashboard from '../staff/DepartmentHeadDashboard.vue'

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { 
    path: '/admin', 
    component: AdminDashboard,
    meta: { requiresAuth: true, role: 'Admin' }
  },
  { 
    path: '/teacher', 
    component: TeacherDashboard,
    meta: { requiresAuth: true, role: 'Teacher' }
  },
  { 
    path: '/student', 
    component: StudentDashboard,
    meta: { requiresAuth: true, role: 'Student' }
  },
  { 
    path: '/staff/librarian', 
    component: LibrarianDashboard,
    meta: { requiresAuth: true, role: 'Staff', designation: 'Librarian' }
  },
  { 
    path: '/staff/department-head', 
    component: DepartmentHeadDashboard,
    meta: { requiresAuth: true, role: 'Staff', designation: 'Department Head' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  if (to.meta.requiresAuth) {
    if (!user) {
      if (to.path !== '/login') next('/login')
      else next()
    } else if (to.meta.role && user.role !== to.meta.role) {
      if (to.path !== '/login') next('/login')
      else next()
    } else if (to.meta.designation && user.designation !== to.meta.designation) {
      if (to.path !== '/login') next('/login')
      else next()
    } else {
      next()
    }
  } else {
    if (to.path === '/login' && user) {
      if (user.role === 'Admin') next('/admin')
      else if (user.role === 'Teacher') next('/teacher')
      else if (user.role === 'Student') next('/student')
      else if (user.role === 'Staff' && user.designation === 'Librarian') next('/staff/librarian')
      else if (user.role === 'Staff' && user.designation === 'Department Head') next('/staff/department-head')
      else next()
    } else {
      next()
    }
  }
})
export default router
