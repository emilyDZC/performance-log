<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-teal-600 text-white shadow-lg">
      <div class="container mx-auto px-4 py-6">
        <h1 class="text-3xl font-bold">🎻 Orchestra Performance Log</h1>
        <p class="text-teal-100 mt-1">Track your musical journey</p>
      </div>
    </header>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-8">
      <!-- Notification -->
      <div 
        v-if="notification.show" 
        class="mb-6 p-4 rounded-lg shadow-md"
        :class="notification.type === 'success' ? 'bg-teal-50 text-teal-800 border border-teal-200' : 'bg-red-50 text-red-800 border border-red-200'"
      >
        {{ notification.message }}
      </div>

      <!-- Add New Button -->
      <div class="mb-6">
        <button 
          @click="openForm()" 
          class="bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition duration-200 flex items-center gap-2"
        >
          <span class="text-xl">+</span>
          Add New Performance
        </button>
      </div>

      <!-- Form Modal -->
      <PerformanceForm 
        v-if="showForm"
        :performance="selectedPerformance"
        @save="savePerformance"
        @delete="deletePerformance"
        @cancel="closeForm"
      />

      <!-- Performances List -->
      <PerformanceList 
        :performances="performances"
        :loading="loading"
        @edit="openForm"
        @delete="deletePerformance"
      />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import PerformanceList from './components/PerformanceList.vue'
import PerformanceForm from './components/PerformanceForm.vue'

const API_URL = import.meta.env.VITE_API_URL
// const API_URL = 'http://localhost:3000/api'

const performances = ref([])
const loading = ref(false)
const showForm = ref(false)
const selectedPerformance = ref(null)
const notification = ref({
  show: false,
  message: '',
  type: 'success'
})

// Fetch all performances
const fetchPerformances = async () => {
  loading.value = true
  try {
    const response = await fetch(`${API_URL}/performances`)
    performances.value = await response.json()
  } catch (error) {
    showNotification('Error loading performances', 'error')
  } finally {
    loading.value = false
  }
}

// Open form for add or edit
const openForm = (performance = null) => {
  selectedPerformance.value = performance
  showForm.value = true
}

// Close form
const closeForm = () => {
  showForm.value = false
  selectedPerformance.value = null
}

// Save performance (create or update)
const savePerformance = async (performance) => {
  try {
    const isEdit = !!performance.id
    const url = isEdit 
      ? `${API_URL}/performances/${performance.id}` 
      : `${API_URL}/performances`
    const method = isEdit ? 'PUT' : 'POST'

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(performance)
    })

    if (response.ok) {
      showNotification(
        isEdit ? 'Performance updated successfully!' : 'Performance added successfully!',
        'success'
      )
      closeForm()
      fetchPerformances()
    } else {
      throw new Error('Failed to save performance')
    }
  } catch (error) {
    showNotification('Error saving performance', 'error')
  }
}

// Delete performance
const deletePerformance = async (id) => {
  if (!confirm('Are you sure you want to delete this performance?')) return

  try {
    const response = await fetch(`${API_URL}/performances/${id}`, {
      method: 'DELETE'
    })

    if (response.ok) {
      showNotification('Performance deleted successfully!', 'success')
      fetchPerformances()
    } else {
      throw new Error('Failed to delete performance')
    }
  } catch (error) {
    showNotification('Error deleting performance', 'error')
  }
}

// Show notification
const showNotification = (message, type = 'success') => {
  notification.value = { show: true, message, type }
  setTimeout(() => {
    notification.value.show = false
  }, 3000)
}

onMounted(() => {
  fetchPerformances()
})
</script>