<script setup>
import CardServices from '@/components/cardServices.vue';
import  IconMobile  from '@/assets/icons/iconMobile.vue';
import IconEmoji from '@/assets/icons/iconEmoji.vue';
import IconWorld from '@/assets/icons/iconWorld.vue';
import IconMusic from '@/assets/icons/iconMusic.vue';
import IconStart from '@/assets/icons/iconStart.vue';
import IconLaboratory from '@/assets/icons/iconLaboratory.vue';
import IconMyBook from '@/assets/icons/iconMyBook.vue';
import IconPerson from '@/assets/icons/iconPerson.vue';
</script>

<template>
  <div data-aos="fade-right">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div class="text-center">
          <span
            class="inline-block bg-green-100 text-cedro-green-dark px-4 py-2 rounded-full text-sm font-medium mb-4"
          >
            Nuestros Servicios
          </span>
          <h1 class="text-4xl font-bold text-cedro-green-dark mb-4">
            Educación Integral para el Futuro
          </h1>
          <p class="text-lg text-gray-600 max-w-3xl mx-auto">
            Ofrecemos una amplia gama de servicios y programas diseñados para el desarrollo completo
            de nuestros estudiantes
          </p>
        </div>
      </div>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <CardServices
            :myIcon="IconMobile"
            myTitle="Tecnología Educativa"
            myDescription="Aulas equipadas con tecnología de punta para un aprendizaje interactivo"
          />
          <CardServices
            :myIcon="IconEmoji"
            myTitle="Deportes y Recreación"
            myDescription="Programas deportivos que promueven el desarrollo físico y trabajo en equipo"
          />

          <CardServices
            :myIcon="IconWorld"
            myTitle="Idiomas"
            myDescription="Enseñanza de inglés y otros idiomas con metodología comunicativa"
          />

          <CardServices
            :myIcon="IconMusic"
            myTitle="Artes y Música"
            myDescription="Talleres artísticos que desarrollan la creatividad y expresión"
          />
          <CardServices
            :myIcon="IconStart"
            myTitle="Actividades Extracurriculares"
            myDescription="Amplia variedad de clubes y talleres para explorar intereses"
          />

          <CardServices
            :myIcon="IconLaboratory"
            myTitle="Laboratorios"
            myDescription="Espacios modernos para experimentación científica práctica"
          />
          <CardServices
            :myIcon="IconMyBook"
            myTitle="Biblioteca Digital"
            myDescription="Acceso a recursos bibliográficos físicos y digitales"
          />

          <CardServices
            :myIcon="IconPerson"
            myTitle="Orientación Psicológica"
            myDescription="Apoyo profesional para el bienestar emocional de los estudiantes"
          />
        </div>
      </div>
  </div>
</template>
