<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { getUsers, addPayment, updatePayment, getPaymentById } from '../services/api'

const props = defineProps({
  id: {
    type: String,
    default: null
  }
})

const router = useRouter()
const isEditMode = computed(() => !!props.id)
const formTitle = computed(() => isEditMode.value ? 'Edit Payment' : 'Create New Payment')

const payment = ref({
  userId: '',
  amount: 0,
  currency: 'USD',
  status: 'Pending',
  category: ''
})
const users = ref([])
const isSubmitting = ref(false)
const isLoading = ref(true)

onMounted(async () => {
  try {
    users.value = await getUsers()
    if (isEditMode.value) {
      const existingPayment = await getPaymentById(props.id)
      if (existingPayment) {
        // Only update the fields that are part of the form
        payment.value.userId = existingPayment.userId;
        payment.value.amount = existingPayment.amount;
        payment.value.currency = existingPayment.currency;
        payment.value.status = existingPayment.status;
        payment.value.category = existingPayment.category;
      }
    }
  } catch (error) {
    console.error('Error loading form data:', error)
  } finally {
    isLoading.value = false
  }
})

const handleSubmit = async () => {
  isSubmitting.value = true
  try {
    if (isEditMode.value) {
      await updatePayment(props.id, payment.value)
    } else {
      await addPayment(payment.value)
    }
    router.push('/payments')
  } catch (error) {
    console.error('Failed to save payment:', error)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="form-container">
    <h1>{{ formTitle }}</h1>
    <div v-if="isLoading" class="loading">Loading form...</div>
    <form v-else @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="user">User</label>
        <select id="user" v-model="payment.userId" required>
          <option disabled value="">Please select a user</option>
          <option v-for="user in users" :key="user.id" :value="user.id">
            {{ user.name }}
          </option>
        </select>
      </div>
      <div class="form-group">
        <label for="amount">Amount</label>
        <input id="amount" v-model.number="payment.amount" type="number" step="0.01" required />
      </div>
      <div class="form-group">
        <label for="currency">Currency</label>
        <input id="currency" v-model="payment.currency" type="text" required maxlength="3" />
      </div>
       <div class="form-group">
        <label for="category">Category</label>
        <input id="category" v-model="payment.category" type="text" required />
      </div>
      <div class="form-group">
        <label for="status">Status</label>
        <select id="status" v-model="payment.status" required>
          <option>Pending</option>
          <option>Completed</option>
          <option>Failed</option>
        </select>
      </div>
      <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
        {{ isSubmitting ? 'Saving...' : 'Save Payment' }}
      </button>
    </form>
  </div>
</template>