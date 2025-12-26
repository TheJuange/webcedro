<script setup>
  defineProps({
      mylink:String,
      mytitle:String
    });
</script>


<template>
  <li>
    <a :href="mylink" class="text-sm hover:text-green-400 transition-colors">{{ mytitle }}</a>
  </li>
</template>
