<template>
  <div class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
    <!-- Card Header -->
    <div class="bg-gradient-to-r from-teal-500 to-teal-600 text-white p-4">
      <h3 class="font-bold text-lg mb-1">{{ performance.orchestra }}</h3>
      <p class="text-teal-50 text-sm">{{ formatDate(performance.date) }}</p>
    </div>

    <!-- Card Body -->
    <div class="p-4 space-y-3">
      <!-- Venue -->
      <div>
        <span class="text-xs font-semibold text-gray-500 uppercase">Venue</span>
        <p class="text-gray-800">{{ performance.venue }}</p>
      </div>

      <!-- Music -->
      <div>
        <span class="text-xs font-semibold text-gray-500 uppercase">Music Performed</span>
        <ul class="list-disc list-inside text-gray-800 mt-1">
          <li v-for="(piece, index) in performance.music" :key="index" class="text-sm">
            {{ piece }}
          </li>
        </ul>
      </div>

      <!-- Conductor -->
      <div>
        <span class="text-xs font-semibold text-gray-500 uppercase">Conductor</span>
        <p class="text-gray-800">{{ performance.conductor }}</p>
      </div>

      <!-- Soloist (if present) -->
      <div v-if="performance.soloist">
        <span class="text-xs font-semibold text-gray-500 uppercase">Soloist</span>
        <p class="text-gray-800">{{ performance.soloist }}</p>
      </div>

      <!-- Notes (if present) -->
      <div v-if="performance.notes">
        <span class="text-xs font-semibold text-gray-500 uppercase">Notes</span>
        <p class="text-gray-600 text-sm italic">{{ performance.notes }}</p>
      </div>
    </div>

    <!-- Card Footer - Actions -->
    <div class="px-4 py-3 bg-gray-50 border-t border-gray-100 flex gap-2">
      <button 
        @click="$emit('edit', performance)"
        class="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-medium py-2 px-4 rounded transition duration-200"
      >
        Edit
      </button>
      <button 
        @click="$emit('delete', performance.id)"
        class="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-4 rounded transition duration-200"
      >
        Delete
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  performance: Object
})

defineEmits(['edit', 'delete'])

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  })
}
</script>