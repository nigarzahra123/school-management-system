<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true }
})
</script>

<template>
  <div class="stat-card">
    <h3>{{ label }}</h3>
    <p class="stat-number">{{ value }}</p>
  </div>
</template>

<style scoped>
.stat-card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.08);
  border-left: 4px solid var(--sidebar-active);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.stat-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 14px rgba(99, 102, 241, 0.18);
}

.stat-card h3 {
  color: #666;
  font-size: 14px;
  margin-bottom: 10px;
  font-weight: 500;
}

.stat-number {
  color: var(--primary-600);
  font-size: 32px;
  font-weight: bold;
  margin: 0;
}
</style>