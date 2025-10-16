<script setup>
import { ref, onMounted } from 'vue'
import { getUsers } from '../services/api'
import { RouterLink } from 'vue-router'

const users = ref([])
const isLoading = ref(true)

onMounted(async () => {
  try {
    users.value = await getUsers()
  } catch (error) {
    console.error('Failed to fetch users:', error)
  } finally {
    isLoading.value = false
  }
})
</script>

<template>
  <div>
    <div class="page-header">
      <h1>Users</h1>
      <RouterLink to="/users/new" class="btn btn-primary">Add User</RouterLink>
    </div>
    <div v-if="isLoading" class="loading">Loading users...</div>
    <div v-else>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>{{ new Date(user.createdAt).toLocaleDateString() }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>