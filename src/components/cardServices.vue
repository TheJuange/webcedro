<script setup>
  defineProps({
    myIcon:Object,
    myTitle:String,
    myDescription:String
  });
</script>
<template>
  <div class="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow">
            <div
              class="w-14 h-14 bg-cedro-green-dark rounded-xl flex items-center justify-center mb-4"
            >
              <component :is="myIcon"/>
            </div>
            <h3 class="text-xl font-semibold text-cedro-green-dark mb-3">{{ myTitle }}</h3>
            <p class="text-sm text-gray-600">
              {{ myDescription }}
            </p>
          </div>
</template>
