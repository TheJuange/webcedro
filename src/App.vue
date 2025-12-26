<script setup>
import AboutView from './views/AboutView.vue'
import ContactView from './views/ContactView.vue'
import HomeView from './views/HomeView.vue'
import menuGlobal from '@/components/menuGlobal.vue'
import MissionAndVision from './views/MissionAndVision.vue'
import FooterView from './views/FooterView.vue'
import PortalAppView from './views/PortalAppView.vue'
import ServicesView from './views/ServicesView.vue'
</script>

<template>
  <div class="font-poppins w-full min-h-screen">
    <nav class="bg-white shadow-sm fixed w-full top-0 z-50">
      <menuGlobal />
    </nav>

    <section id="home"
      class="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 min-h-screen"
    >
      <HomeView />
    </section>

    <section id="about" class="pt-24 pb-16">
      <AboutView />
    </section>

    <section id="missionandvision"
      class="pt-24 pb-16 bg-gradient-to-br from-green-700 via-green-600 to-green-800 text-white"
    >
      <MissionAndVision />
    </section>

    <section id="services" class="pt-24 pb-16">
      <ServicesView />
    </section>

    <section id="portalapp" class="pt-24 pb-16">
      <PortalAppView />
    </section>


    <section id="contact" class="max-w-6xl mx-auto">
      <ContactView />
    </section>


    <footer id="footer" class="bg-gray-900 text-gray-300 pt-16 pb-8">
      <FooterView />
    </footer>
  </div>
</template>
