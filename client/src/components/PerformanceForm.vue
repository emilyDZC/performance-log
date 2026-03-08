<template>
  <div class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
    <div class="bg-white rounded-lg shadow-xl max-w-2xl w-full my-8">
      <!-- Form Header -->
      <div class="bg-teal-600 text-white px-6 py-4 rounded-t-lg">
        <h2 class="text-2xl font-bold">
          {{ isEdit ? 'Edit Performance' : 'Add New Performance' }}
        </h2>
      </div>

      <!-- Form Body -->
      <form @submit.prevent="handleSubmit" class="p-6 space-y-4">
        <!-- Orchestra -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">
            Orchestra <span class="text-red-500">*</span>
          </label>
          <input 
            v-model="form.orchestra"
            type="text" 
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="e.g., London Symphony Orchestra"
          />
        </div>

        <!-- Venue -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">
            Venue <span class="text-red-500">*</span>
          </label>
          <input 
            v-model="form.venue"
            type="text" 
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="e.g., Royal Albert Hall"
          />
        </div>

        <!-- Date -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">
            Performance Date <span class="text-red-500">*</span>
          </label>
          <input 
            v-model="form.date"
            type="date" 
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <!-- Music (Multiple entries) -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">
            Music Performed <span class="text-red-500">*</span>
          </label>
          <div class="space-y-2">
            <div 
              v-for="(piece, index) in form.music" 
              :key="index"
              class="flex gap-2"
            >
              <input 
                v-model="form.music[index]"
                type="text" 
                required
                class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                :placeholder="`Piece ${index + 1}`"
              />
              <button 
                v-if="form.music.length > 1"
                type="button"
                @click="removeMusicPiece(index)"
                class="px-3 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition duration-200"
              >
                ✕
              </button>
            </div>
          </div>
          <button 
            type="button"
            @click="addMusicPiece"
            class="mt-2 text-teal-600 hover:text-teal-700 font-medium text-sm flex items-center gap-1"
          >
            <span class="text-lg">+</span> Add another piece
          </button>
        </div>

        <!-- Conductor -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">
            Conductor <span class="text-red-500">*</span>
          </label>
          <input 
            v-model="form.conductor"
            type="text" 
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="e.g., Simon Rattle"
          />
        </div>

        <!-- Soloist (Optional) -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">
            Soloist <span class="text-gray-400 text-xs">(optional)</span>
          </label>
          <input 
            v-model="form.soloist"
            type="text" 
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="e.g., Yo-Yo Ma"
          />
        </div>

        <!-- Notes (Optional) -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">
            Notes <span class="text-gray-400 text-xs">(optional)</span>
          </label>
          <textarea 
            v-model="form.notes"
            rows="3"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="Any additional notes about the performance..."
          ></textarea>
        </div>

        <!-- Form Actions -->
        <div class="flex flex-col sm:flex-row gap-3 pt-4">
          <button 
            type="submit"
            class="flex-1 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            {{ isEdit ? 'Update Performance' : 'Save Performance' }}
          </button>

          <button 
            type="button"
            @click="$emit('cancel')"
            class="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            Cancel
          </button>

          <button
            v-if="isEdit"
            type="button"
            @click="handleDelete"
            class="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
          >
            Delete
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  performance: Object
})

const emit = defineEmits(['save', 'cancel', 'delete'])

const handleDelete = () => {
  if (!form.value.id) return
  if (!confirm('Are you sure you want to delete this performance?')) return
  emit('delete', form.value.id)
}

const isEdit = computed(() => !!props.performance)

const form = ref({
  orchestra: '',
  venue: '',
  date: '',
  music: [''],
  conductor: '',
  soloist: '',
  notes: ''
})

// Populate form if editing
watch(() => props.performance, (performance) => {
  if (performance) {
    form.value = {
      id: performance.id,
      orchestra: performance.orchestra,
      venue: performance.venue,
      date: performance.date,
      music: [...performance.music],
      conductor: performance.conductor,
      soloist: performance.soloist || '',
      notes: performance.notes || ''
    }
  }
}, { immediate: true })

const addMusicPiece = () => {
  form.value.music.push('')
}

const removeMusicPiece = (index) => {
  form.value.music.splice(index, 1)
}

const handleSubmit = () => {
  // Filter out empty music pieces
  const cleanedMusic = form.value.music.filter(piece => piece.trim() !== '')
  
  if (cleanedMusic.length === 0) {
    alert('Please add at least one piece of music')
    return
  }

  emit('save', {
    ...form.value,
    music: cleanedMusic
  })
}
</script>