<template>
  <div>
    <!-- Loading State -->
    <div v-if="loading" class="text-center py-12">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600"></div>
      <p class="mt-4 text-gray-600">Loading performances...</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="performances.length === 0" class="text-center py-12 bg-white rounded-lg shadow-md">
      <div class="text-6xl mb-4">🎵</div>
      <h3 class="text-xl font-semibold text-gray-700 mb-2">No performances yet</h3>
      <p class="text-gray-500">Click "Add New Performance" to log your first performance!</p>
    </div>

    <!-- Performances Grid -->
    <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <PerformanceCard 
        v-for="performance in performances" 
        :key="performance.id"
        :performance="performance"
        @edit="$emit('edit', performance)"
        @delete="$emit('delete', performance.id)"
      />
    </div>
  </div>
</template>

<script setup>
import PerformanceCard from './PerformanceCard.vue'

defineProps({
  performances: Array,
  loading: Boolean
})

defineEmits(['edit', 'delete'])
</script>