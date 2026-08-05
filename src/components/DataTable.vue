<script setup>
defineProps({
  columns: {
    // Each column: { key: 'fullName', label: 'Full Name', type: 'text' | 'chip' | 'pill' | 'avatar' }
    type: Array,
    required: true
  },
  rows: {
    type: Array,
    required: true
  },
  rowKey: {
    type: String,
    default: '_id'
  },
  emptyText: {
    type: String,
    default: 'No records found'
  }
})

const initials = (value) => {
  if (!value) return '?'
  return String(value).trim().charAt(0).toUpperCase()
}
</script>

<template>
  <div class="table-card">
    <table v-if="rows.length > 0">
      <thead>
        <tr>
          <th v-for="col in columns" :key="col.key">{{ col.label }}</th>
          <th v-if="$slots.actions">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row[rowKey]">
          <td v-for="col in columns" :key="col.key">
            <slot :name="col.key" :row="row" :value="row[col.key]">

              <span v-if="col.type === 'pill'" class="id-pill">{{ row[col.key] }}</span>

              <span v-else-if="col.type === 'chip'" class="chip">{{ row[col.key] }}</span>

              <div v-else-if="col.type === 'avatar'" class="student-cell">
                <div class="mini-avatar">{{ initials(row[col.key]) }}</div>
                {{ row[col.key] }}
              </div>

              <span v-else>{{ row[col.key] }}</span>

            </slot>
          </td>
          <td v-if="$slots.actions" class="actions">
            <slot name="actions" :row="row"></slot>
          </td>
        </tr>
      </tbody>
    </table>
    <p v-else class="no-data">{{ emptyText }}</p>
  </div>
</template>

<style scoped>
.table-card {
  background: var(--card, #ffffff);
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 10px 30px -18px rgba(42, 38, 64, 0.25);
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead th {
  text-align: left;
  font-size: 12px;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: #7a7690;
  font-weight: 700;
  padding: 16px 20px;
  border-bottom: 1.5px solid #eceafa;
  background: #faf9fe;
}

tbody tr {
  transition: background 0.15s ease;
}

tbody tr:hover {
  background: #faf9ff;
}

tbody td {
  padding: 14px 20px;
  border-bottom: 1px solid #eceafa;
  font-size: 14px;
  color: #231f36;
}

tbody tr:last-child td {
  border-bottom: none;
}

.id-pill {
  display: inline-block;
  min-width: 26px;
  text-align: center;
  background: #eeecfb;
  color: #5b52d6;
  font-weight: 700;
  font-size: 12.5px;
  padding: 4px 8px;
  border-radius: 7px;
}

.student-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.mini-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: linear-gradient(155deg, #8f85e8, #5b52d6);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12.5px;
  font-weight: 700;
  flex-shrink: 0;
}

.chip {
  display: inline-block;
  padding: 4px 11px;
  border-radius: 20px;
  font-size: 12.5px;
  font-weight: 600;
  background: #eef0fb;
  color: #4b4472;
}

.actions {
  display: flex;
  gap: 8px;
}

.no-data {
  text-align: center;
  color: #999;
  margin: 0;
  padding: 30px 20px;
}

/* Responsive table styles */
@media screen and (max-width: 768px) {
  .table-card {
    overflow-x: auto;
  }
  
  table {
    min-width: 600px;
  }
  
  thead th {
    padding: 12px 14px;
    font-size: 11px;
  }
  
  tbody td {
    padding: 12px 14px;
    font-size: 13px;
  }
  
  .actions {
    flex-direction: column;
    gap: 4px;
  }
  
  .student-cell {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
  
  .mini-avatar {
    width: 24px;
    height: 24px;
    font-size: 10px;
  }
}

@media screen and (max-width: 480px) {
  table {
    min-width: 500px;
  }
  
  thead th {
    padding: 10px 12px;
    font-size: 10px;
  }
  
  tbody td {
    padding: 10px 12px;
    font-size: 12px;
  }
}
</style>