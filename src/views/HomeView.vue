<script setup>
import foto1 from '@/assets/image/foto1.png'
import CardHome from '@/components/cardHome.vue';
import { MESSAGE } from '@/CONST';
</script>

<template>
  <div data-aos="fade-right" class="max-w-7xl mx-auto">
    <div class="grid lg:grid-cols-2 gap-12 items-center">
      <div class="space-y-6">
        <div
          class="inline-flex items-center space-x-2 bg-cedro-green-dark text-white px-4 py-2 rounded-full text-sm font-medium"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
            />
          </svg>
          <span>Educación de Calidad</span>
        </div>
        <h1 class="text-3xl lg:text-3xl font-bold text-cedro-green-dark leading-tight">
          Bienvenidos a Unidad Educativa El Cedro
        </h1>
        <p class="text-lg text-gray-600 leading-relaxed">
          {{ MESSAGE.DESCRIPTION }}

        </p>
        <div class="flex flex-wrap gap-4">
          <button
            class="bg-cedro-green-dark hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
          >
            <span>Contáctanos</span>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </button>
          <button
            class="bg-white hover:bg-gray-50 text-cedro-green-dark px-8 py-3 rounded-lg font-semibold border-2 border-green-600 transition-colors"
          >
            Conocer Más
          </button>
        </div>


        <div class="grid grid-cols-3 gap-6 pt-8">
          <CardHome
            mytitle="25+"
            mydescription="Años de Experiencia"
          />
          <CardHome
            mytitle="1000+"
            mydescription="Estudiantes"
          />
          <CardHome
            mytitle="95%"
            mydescription="Éxito Académico"
          />

        </div>
      </div>

      <div class="relative">
        <div class="relative rounded-2xl overflow-hidden shadow-2xl">
          <img :src="foto1" alt="Estudiantes en clase" class="w-full h-auto object-cover" />
        </div>
      </div>
    </div>
  </div>
</template>
