<script setup>
import IconCheck from '@/assets/icons/iconCheck.vue'
import IconUsers from '@/assets/icons/iconUsers.vue'
import IconBook from '@/assets/icons/iconBook.vue'
import cole from '@/assets/image/cole.png'
import CardAbout from '@/components/cardAbout.vue'
import FeactureAbout from '@/components/feactureAbout.vue'
import IconHeart from '@/assets/icons/iconHeart.vue'
</script>

<template>
  <div data-aos="fade-right">
    <div  class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
      <div class="text-center">
        <span
          class="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-medium mb-4"
        >
          Sobre Nosotros
        </span>
        <h1 class="text-4xl font-bold text-cedro-green-dark mb-4">Nuestra Institución</h1>
        <p class="text-lg text-gray-600 max-w-3xl mx-auto">
          Somos una institución educativa dedicada a formar personas íntegras, comprometidas con su
          comunidad y preparadas para los desafíos del futuro.
        </p>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-12 items-center mb-16">
        <div class="relative">
          <div class="rounded-2xl overflow-hidden shadow-xl">
            <img :src="cole" alt="Edificio El Cedro" class="w-full h-auto object-cover" />
          </div>
        </div>

        <div class="space-y-6">
          <h2 class="text-2xl font-bold text-cedro-green-dark">
            Una Tradición de Excelencia Educativa
          </h2>

          <p class="text-gray-600 leading-relaxed">
            Desde nuestra fundación, hemos mantenido un compromiso firme con la educación de
            calidad. Nuestras instalaciones modernas, personal altamente calificado y metodologías
            innovadoras nos posicionan como líderes en el sector educativo.
          </p>

          <p class="text-gray-600 leading-relaxed">
            Creemos en el desarrollo integral de nuestros estudiantes, fomentando no solo la
            excelencia académica, sino también el crecimiento personal, social y emocional de cada
            uno de ellos.
          </p>
          <div class="grid grid-cols-2 gap-4 pt-4">
            <CardAbout mytitle="50+" mydescription="Años de Experiencia" />
            <CardAbout mytitle="15" mydescription="Programas Educativos" />
          </div>
        </div>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FeactureAbout
          :myIcon="IconCheck"
          mytitle="Comunidad Inclusiva"
          mydescription="Fomentamos un ambiente de respeto y diversidad"
        />
        <FeactureAbout
          :myIcon="IconUsers"
          mytitle="Docentes Calificados"
          mydescription="Equipo de profesionales comprometidos con la educación integral"
        />
        <FeactureAbout
          :myIcon="IconBook"
          mytitle="Metodología Innovadora"
          mydescription="Técnicas de enseñanza modernas adaptadas a cada estudiante"
        />
        <FeactureAbout
          :myIcon="IconHeart"
          mytitle="Formación en Valores"
          mydescription="Desarrollo de ciudadanos responsables y éticos"
        />
      </div>
    </div>
  </div>
</template>
