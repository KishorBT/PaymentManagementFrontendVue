<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { addUser } from '../services/api'

const router = useRouter()
const user = ref({
  name: '',
  email: ''
})
const isSubmitting = ref(false)

const handleSubmit = async () => {
  if (isSubmitting.value) return
  isSubmitting.value = true
  try {
    await addUser({ ...user.value })
    router.push('/users')
  } catch (error) {
    console.error('Failed to add user:', error)
    // Here you could add user-facing error handling
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="form-container">
    <h1>Create New User</h1>
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label for="name">Name</label>
        <input id="name" v-model="user.name" type="text" required />
      </div>
      <div class="form-group">
        <label for="email">Email</label>
        <input id="email" v-model="user.email" type="email" required />
      </div>
      <button type="submit" class="btn btn-primary" :disabled="isSubmitting">
        {{ isSubmitting ? 'Submitting...' : 'Create User' }}
      </button>
    </form>
  </div>
</template>