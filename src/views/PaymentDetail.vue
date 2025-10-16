<script setup>
import { ref, onMounted } from 'vue'
import { getPaymentById } from '../services/api'

const props = defineProps({
  id: {
    type: String,
    required: true
  }
})

const payment = ref(null)
const isLoading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    const fetchedPayment = await getPaymentById(props.id)
    if (fetchedPayment) {
      payment.value = fetchedPayment
    } else {
      throw new Error('Payment not found')
    }
  } catch (err) {
    console.error('Failed to fetch payment details:', err)
    error.value = err.message
  } finally {
    isLoading.value = false
  }
})

const formattedDate = (dateString) => {
  return new Date(dateString).toLocaleString()
}
</script>

<template>
  <div>
    <h1>Payment Details</h1>
    <div v-if="isLoading" class="loading">Loading details...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else-if="payment" class="details-container">
      <p><strong>Payment ID:</strong> {{ payment.id }}</p>
      <p><strong>User:</strong> {{ payment.userName }} (ID: {{ payment.userId }})</p>
      <p><strong>Amount:</strong> {{ payment.amount.toFixed(2) }} {{ payment.currency }}</p>
      <p><strong>Status:</strong> {{ payment.status }}</p>
      <p><strong>Category:</strong> {{ payment.category }}</p>
      <p><strong>Created At:</strong> {{ formattedDate(payment.createdAt) }}</p>
      <p><strong>Last Updated:</strong> {{ formattedDate(payment.updatedAt) }}</p>
      <RouterLink to="/payments" class="btn btn-secondary">Back to List</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.details-container {
  background-color: #fff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}
.details-container p {
  font-size: 1.1rem;
  line-height: 1.8;
}
</style>