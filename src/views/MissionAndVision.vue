<script setup lang="ts">
import IconCircleCheck from '@/assets/icons/iconCircleCheck.vue'
import IconEye from '@/assets/icons/iconEye.vue'
import IconHeart from '@/assets/icons/iconHeart.vue';
import CardMisionVision from '@/components/cardMisionVision.vue'
import CardValues from '@/components/cardValues.vue';
</script>

<template>
  <div data-aos="fade-right" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="text-center mb-12">
      <span
        class="inline-block bg-green-400 bg-opacity-40 px-4 py-2 rounded-full text-sm font-medium mb-4"
      >
        Nuestro Propósito
      </span>
      <h1 class="text-4xl md:text-5xl font-bold mb-4">Misión, Visión y Valores</h1>
      <p class="text-lg text-green-50 max-w-3xl mx-auto">
        Conoce los principios que guían nuestro trabajo diario y nuestra proyección hacia el futuro
      </p>
    </div>

    <!-- Misión y Visión Cards -->
    <div class="grid md:grid-cols-2 gap-6 mb-12">
      <!-- Misión Card -->
      <CardMisionVision
        :myicon="IconCircleCheck"
        mytitle="Nuestra Misión"
        mydescription="Proporcionar una educación integral de excelencia que forme personas competentes, criticas y comnprometidas con su desarrollo personal y social. Fomentamos el pensamiento critico, la creatividad y los valores éticos que permitan a nuestros estudiantes convertirse en agentes de cambio positivo en sus comunidades."
      />
      <CardMisionVision
        :myicon="IconEye"
        mytitle="Nuestra Visión"
        mydescription=" Ser reconocidos como la institución educativa líder en innovación pedagógica y formación
          integral, que prepara a los estudiantes para enfrentar con éxito los desafíos del siglo
          XXI. Aspiramos a ser referentes en excelencia académica y desarrollo de competencias para
          la vida."
      />
    </div>

    <!-- Valores Section -->
    <div
      class="bg-cedro-green-dark bg-opacity-40 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-green-500 border-opacity-30"
    >
      <div class="flex items-center mb-8">
        <div class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4">
          <IconHeart/>
        </div>
        <h2 class="text-3xl font-bold">Nuestros Valores</h2>
      </div>

      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Respeto -->
         <CardValues
          :myicon="IconCircleCheck"
          mytitle="Respeto"
          mydescription="Valoramos la dignidad y diversidad de cada persona"
        />
        <CardValues
          :myicon="IconCircleCheck"
          mytitle="Responsabilidad"
          mydescription="Actuamos con compromiso y consciencia de nuestros actos"
        />
        <CardValues
          :myicon="IconCircleCheck"
          mytitle="Excelencia"
          mydescription="Buscamos siempre dar lo mejor en todo lo que hacemos"
        />
        <CardValues
          :myicon="IconCircleCheck"
          mytitle="Integridad"
          mydescription="Actuamos con honestidad y coherencia en nuestro diario vivir"
        />
        <CardValues
          :myicon="IconCircleCheck"
          mytitle="Solidaridad"
          mydescription="Fomentamos la empatía y el apoyo mutuo"
        />
        <CardValues
          :myicon="IconCircleCheck"
          mytitle="Innovación"
          mydescription="Promovemos la creatividad y el pensamiento crítico"
        />

        <CardValues
          :myicon="IconCircleCheck"
          mytitle="Perseverancia"
          mydescription="Cultivamos la determinación para alcanzar nuestras metas"
        />

        <CardValues
          :myicon="IconCircleCheck"
          mytitle="Trabajo en Equipo"
          mydescription="Valoramos la colaboración para lograr objetivos comunes"
        />
      </div>
    </div>
  </div>
</template>
