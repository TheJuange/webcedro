<script setup>
import ItemOption from '@/components/itemOption.vue';
import PhoneApp from '@/components/phoneApp.vue';
</script>

<template>
  <div data-aos="fade-right" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div class="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div class="grid lg:grid-cols-2 gap-0">
            <div class="p-8 lg:p-12 flex flex-col justify-center">
              <div
                class="inline-flex items-center space-x-2 bg-green-100 text-cedro-green-dark px-4 py-2 rounded-full text-sm font-medium mb-6 w-fit"
              >
                <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"
                  />
                </svg>
                <span>Próximamente</span>
              </div>

              <h2 class="text-3xl lg:text-4xl font-bold text-cedro-green-dark mb-4">
                Portal de Aplicación Móvil
              </h2>
              <p class="text-gray-600 leading-relaxed mb-8">
                Próximamente, lanzaremos nuestra aplicación móvil que permitirá a padres,
                estudiantes y profesores acceder a información en tiempo real, calificaciones,
                horarios, comunicaciones y mucho más.
              </p>

              <div class="space-y-4 mb-8">
                <ItemOption mydescription="Consulta de calificaciones en tiempo real" />
                <ItemOption mydescription="Comunicación directa con docentes" />
                <ItemOption mydescription="Notificaciones de eventos y actividades" />
                <ItemOption mydescription="Gestión de pagos y documentos" />
              </div>

              <div>
                <button
                  class="bg-cedro-green-dark hover:bg-green-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors inline-flex items-center space-x-2"
                >
                  <span>Más Información</span>
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <div
              class="relative bg-gradient-to-br from-green-50 to-emerald-100 lg:min-h-[600px] flex items-center justify-center p-8"
            >
             <PhoneApp />
            </div>
          </div>
        </div>
      </div>
</template>
