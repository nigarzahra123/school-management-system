<script setup>
import { ref, onMounted, computed } from 'vue'

const user = ref(null)
const emit = defineEmits(['toggle-sidebar'])

onMounted(() => {
  user.value = JSON.parse(localStorage.getItem('user'))
})

const initials = computed(() => {
  if (!user.value?.fullName) return ''
  return user.value.fullName
    .split(' ')
    .map(word => word[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
})

const logout = () => {
  localStorage.removeItem('user')
  window.location.href = '/login'
}
</script>

<template>
  <div class="navbar" v-if="user">
    <button @click="emit('toggle-sidebar')" class="menu-toggle">☰</button>
    <div class="user-info">
      <div class="avatar">{{ initials }}</div>
      <div class="user-text">
        <span class="user-name">{{ user.fullName }}</span>
        <span class="role-badge">
          {{ user.role }}<span v-if="user.designation"> · {{ user.designation }}</span>
        </span>
      </div>
    </div>
    <button @click="logout" class="logout-btn">Logout</button>
  </div>
</template>

<style scoped>
.navbar {
  background-color: var(--sidebar-bg);
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--sidebar-hover);
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 24px;
  cursor: pointer;
  padding: 4px 8px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-color: var(--primary-500);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  flex-shrink: 0;
}

.user-text {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: white;
}

.role-badge {
  font-size: 12px;
  font-weight: 700;
  color: var(--primary-300);
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.logout-btn {
  padding: 6px 16px;
  background-color: transparent;
  color: #f87171;
  border: 1.5px solid #f87171;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.1s ease;
}

.logout-btn:hover {
  background-color: #f87171;
  color: var(--sidebar-bg);
}

.logout-btn:active {
  transform: scale(0.96);
}

/* Mobile menu toggle */
@media screen and (max-width: 768px) {
  .menu-toggle {
    display: block;
  }
}
</style>