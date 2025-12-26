<script setup>
  defineProps({
    myicon: Object,
    mytitle: String,
    mydescription: String
  })
</script>


<template>
  <div
    class="bg-cedro-green-dark bg-opacity-40 backdrop-blur-sm rounded-2xl p-8 border border-green-500 border-opacity-30"
  >
    <div class="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center mb-6">
      <component :is="myicon" class="w-7 h-7 text-white" />
    </div>
    <h2 class="text-2xl font-bold mb-4">{{ mytitle }}</h2>
    <p class="text-green-50 leading-relaxed">
      {{ mydescription }}
    </p>
  </div>
</template>
