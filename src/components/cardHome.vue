<script setup>
  defineProps({
    mytitle:String,
    mydescription:String
  });
</script>
<template>
    <div class="bg-white rounded-xl p-4 shadow-md">
      <div class="text-2xl font-bold text-cedro-green-dark">{{ mytitle }}</div>
      <div class="text-sm text-gray-600 mt-1">{{ mydescription }}</div>
    </div>
</template>
