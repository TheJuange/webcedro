<script setup>
  defineProps({
    myicon: Object,
    mytitle: String,
    mydescription: String
  })
</script>
<template>
  <div class="space-y-3">
    <div class="flex items-center space-x-2">
      <component :is="myicon" />
      <h3 class="font-semibold text-lg">{{ mytitle }}</h3>
    </div>
    <p class="text-sm text-green-50">{{ mydescription }}</p>
  </div>
</template>
