<script setup>
import { ref } from 'vue'
import logo from '@/assets/image/logo.png'
import ItemNavbar from './itemNavbar.vue'
import IconMenu from '@/assets/icons/iconMenu.vue'
import { MESSAGE } from '@/CONST'

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<template>
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex justify-between items-center h-16">
      <!-- Logo -->
      <div class="flex items-center space-x-3">
        <img class="w-10 h-10" :src="logo" alt="logo" />
        <span class="text-cedro-green-dark font-semibold text-lg">{{ MESSAGE.TITLE }}</span>
      </div>

      <!-- Desktop Menu -->
      <div class="hidden md:flex items-center space-x-4">
        <ItemNavbar mylink="#home" mytitle="Inicio" />
        <ItemNavbar mylink="#about" mytitle="Nosotros" />
        <ItemNavbar mylink="#missionandvision" mytitle="Misión y Visión" />
        <ItemNavbar mylink="#services" mytitle="Servicios" />
        <ItemNavbar mylink="#contact" mytitle="Contacto" />
        <button
          class="bg-cedro-green-dark hover:bg-cedro-green-dark text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          Portal App
        </button>
      </div>

      <!-- Mobile Menu Button -->
      <button
        @click="toggleMenu"
        class="md:hidden text-gray-700 p-2 hover:bg-gray-100 rounded-lg transition-colors"
        aria-label="Toggle menu"
      >
        <IconMenu />
      </button>
    </div>

    <transition
      enter-active-class="transition ease-out duration-200"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-150"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="isMenuOpen"
        class="md:hidden absolute left-0 right-0 top-0 bg-white shadow-lg border-t border-gray-200 z-50"
      >
        <div class="px-4 py-3 space-y-1">
          <ItemNavbar
            mylink="#home"
            mytitle="Inicio"
            @click="closeMenu"
            class="block w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors"
          />
          <ItemNavbar
            mylink="#about"
            mytitle="Nosotros"
            @click="closeMenu"
            class="block w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors"
          />
          <ItemNavbar
            mylink="#missionandvision"
            mytitle="Misión y Visión"
            @click="closeMenu"
            class="block w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors"
          />
          <ItemNavbar
            mylink="#services"
            mytitle="Servicios"
            @click="closeMenu"
            class="block w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors"
          />
          <ItemNavbar
            mylink="#contact"
            mytitle="Contacto"
            @click="closeMenu"
            class="block w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors"
          />
          <button
            @click="closeMenu"
            class="w-full bg-cedro-green-dark hover:bg-cedro-green-dark text-white px-6 py-3 rounded-lg font-medium transition-colors mt-2"
          >
            Portal App
          </button>
        </div>
      </div>
    </transition>
  </div>
  <transition
    enter-active-class="transition ease-out duration-200"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition ease-in duration-150"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isMenuOpen"
      @click="closeMenu"
      class="md:hidden fixed inset-0 bg-black bg-opacity-25 z-40"
    ></div>
  </transition>
</template>
