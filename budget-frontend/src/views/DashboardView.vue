<template>
  <div class="dashboard">
    <h1>Bienvenue {{ authStore.user?.name }} 👋</h1>
    <button @click="handleLogout">Se déconnecter</button>
    <p>Dashboard en construction... 🚧</p>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

function handleLogout() {
  authStore.logout()
  router.push('/login')
}
</script>