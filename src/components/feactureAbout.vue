<script setup>
defineProps({
  myIcon: Object,
  mytitle: String,
  mydescription: String,
})
</script>

<template>
  <div class="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
    <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
      <component :is="myIcon" class="w-6 h-6 text-cedro-green-dark" />
    </div>
    <h3 class="text-lg font-semibold text-cedro-green-dark mb-2">{{ mytitle }}</h3>
    <p class="text-sm text-gray-600">
      {{ mydescription }}
    </p>
  </div>
</template>
