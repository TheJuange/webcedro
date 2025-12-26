<script setup>
  defineProps({
    mytitle:String,
    mydescription:String
  })
</script>

<template>
  <div class="bg-green-50 rounded-xl p-6">
    <div class="text-3xl font-bold text-cedro-green-dark mb-2">{{ mytitle }}</div>
    <div class="text-sm text-gray-700 font-medium">{{ mydescription }}</div>
  </div>
</template>
