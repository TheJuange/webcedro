<script setup>
defineProps({
    mylink:String,
    mytitle:String
  });
</script>
<template>
  <a :href="mylink" class="text-gray-700 hover:text-cedro-green-dark">{{ mytitle }}</a>
</template>
