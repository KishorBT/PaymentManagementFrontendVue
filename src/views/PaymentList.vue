<script setup>
import { ref, onMounted, computed } from 'vue'
import { getPayments } from '../services/api'
import { RouterLink } from 'vue-router'

const payments = ref([])
const isLoading = ref(true)
const filterStatus = ref('All')

onMounted(async () => {
  try {
    payments.value = await getPayments()
  } catch (error) {
    console.error('Failed to fetch payments:', error)
  } finally {
    isLoading.value = false
  }
})

const filteredPayments = computed(() => {
  if (filterStatus.value === 'All') {
    return payments.value
  }
  return payments.value.filter(p => p.status === filterStatus.value)
})

const getStatusClass = (status) => {
  switch (status) {
    case 'Completed': return 'status-completed';
    case 'Pending': return 'status-pending';
    case 'Failed': return 'status-failed';
    default: return '';
  }
}
</script>

<template>
  <div>
    <div class="page-header">
      <h1>Payments Dashboard</h1>
      <RouterLink to="/payments/new" class="btn btn-primary">New Payment</RouterLink>
    </div>

    <div class="filters">
      <label for="status-filter">Filter by status: </label>
      <select id="status-filter" v-model="filterStatus">
        <option>All</option>
        <option>Completed</option>
        <option>Pending</option>
        <option>Failed</option>
      </select>
    </div>

    <div v-if="isLoading" class="loading">Loading payments...</div>
    <div v-else>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="payment in filteredPayments" :key="payment.id">
            <td>{{ payment.id }}</td>
            <td>{{ payment.userName }}</td>
            <td>{{ payment.amount.toFixed(2) }} {{ payment.currency }}</td>
            <td>{{ payment.category }}</td>
            <td>
              <span :class="['status-badge', getStatusClass(payment.status)]">
                {{ payment.status }}
              </span>
            </td>
            <td>
              <RouterLink :to="`/payments/${payment.id}`">View</RouterLink> |
              <RouterLink :to="`/payments/${payment.id}/edit`">Edit</RouterLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.filters {
  margin-bottom: 1rem;
  background-color: #fff;
  padding: 1rem;
  border-radius: 5px;
  box-shadow: 0 1px 3px rgba(0,0,0,0.05);
}
</style>