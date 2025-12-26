<script setup>
import IconFacebook from '@/assets/icons/iconFacebook.vue';
import IconInstagram from '@/assets/icons/iconInstagram.vue';
import IconTwitter from '@/assets/icons/iconTwitter.vue';
import IconMaps from '@/assets/icons/iconMaps.vue';
import logo from '@/assets/image/logo.png'
import ItemFooter from '@/components/itemFooter.vue';
import { MESSAGE } from '@/CONST'
import IconPhone from '@/assets/icons/iconPhone.vue';
import IconMail from '@/assets/icons/iconMail.vue';
</script>

<template>
  <div data-aos="fade-right" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
      <div class="space-y-4">
        <div class="flex items-center space-x-3 mb-6">
          <img class="w-10 h-10" :src="logo" alt="logo" />
          <span class="text-white font-semibold text-lg">{{ MESSAGE.TITLE }}</span>
        </div>
        <p class="text-sm leading-relaxed">
          {{ MESSAGE.DESCRIPTION }}
        </p>
        <div class="flex space-x-4 pt-4">
          <a
            href="#"
            class="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors"
          >
            <IconFacebook />
          </a>
          <a
            href="#"
            class="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors"
          >
            <IconInstagram />
          </a>
          <a
            href="#"
            class="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-lg flex items-center justify-center transition-colors"
          >
           <IconTwitter />
          </a>

        </div>
      </div>

      <!-- Column 2: Enlaces Rápidos -->
      <div>
        <h3 class="text-white font-semibold text-lg mb-6">Enlaces Rápidos</h3>
        <ul class="space-y-3">
          <ItemFooter mylink="#home" mytitle="Inicio" />
          <ItemFooter mylink="#about" mytitle="Nosotros" />
          <ItemFooter mylink="#missionandvision" mytitle="Misión y Visión" />
          <ItemFooter mylink="#services" mytitle="Servicios" />
          <ItemFooter mylink="#contact" mytitle="Contacto" />
        </ul>
      </div>

      <!-- Column 3: Programas -->
      <div>
        <h3 class="text-white font-semibold text-lg mb-6">Programas</h3>
        <ul class="space-y-3">
          <ItemFooter mylink="#" mytitle="Educación Inicial" />
          <ItemFooter mylink="#" mytitle="Primaria" />
          <ItemFooter mylink="#" mytitle="Secundaria" />
          <ItemFooter mylink="#" mytitle="Actividades Extracurriculares" />

        </ul>
      </div>

      <!-- Column 4: Contacto -->
      <div>
        <h3 class="text-white font-semibold text-lg mb-6">Contacto</h3>
        <ul class="space-y-4">
          <li class="flex items-start space-x-3">
            <IconMaps />
            <div>
              <p class="text-sm">C.Santa Rosa Esq. Crisanto Valverde</p>
              <p class="text-sm">Trinidad, Bolivia</p>
            </div>
          </li>
          <li class="flex items-center space-x-3">
            <IconPhone />
            <p class="text-sm">+591 71132933</p>
          </li>
          <li class="flex items-center space-x-3">
            <IconMail />
            <p class="text-sm">colegioelcedro13@gmail.com</p>
          </li>
        </ul>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div
      class="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
    >
      <p class="text-sm text-gray-400">
        © 2025 Unidad Educativa Privada Plena El Cedro. Todos los derechos reservados.
      </p>
      <div class="flex space-x-6">
        <a href="#" class="text-sm text-gray-400 hover:text-green-400 transition-colors"
          >Política de Privacidad</a
        >
        <a href="#" class="text-sm text-gray-400 hover:text-green-400 transition-colors"
          >Términos de Uso</a
        >
      </div>
    </div>
  </div>
</template>
