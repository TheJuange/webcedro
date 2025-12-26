<template>
  <div class="relative">
    <div
      class="relative w-64 h-[500px] bg-gray-900 rounded-[3rem] shadow-2xl overflow-hidden border-8 border-gray-900"
    >
      <div class="absolute inset-0 bg-white">
        <div class="bg-blue-600 text-white px-4 py-2 flex items-center justify-between">
          <div class="text-sm font-medium">9:41</div>
          <div class="flex items-center space-x-1">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z"
              />
            </svg>
          </div>
        </div>
        <div class="bg-blue-600 text-white px-4 py-3">
          <div class="flex items-center justify-between mb-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            <h3 class="text-lg font-semibold">Colegio Cedro</h3>
            <div class="w-6"></div>
          </div>
        </div>

        <div class="bg-white mx-4 mt-4 p-4 rounded-lg shadow border border-gray-200">
          <div class="flex items-center space-x-3">
            <div class="w-12 h-12 bg-blue-500 rounded-full"></div>
            <div>
              <h4 class="font-semibold text-gray-900">Estudiante</h4>
              <p class="text-xs text-gray-500">Ver perfil</p>
            </div>
          </div>
        </div>

        <div class="mx-4 mt-4 p-3 bg-gray-50 rounded-lg">
          <h5 class="text-xs font-semibold text-gray-700 mb-2">Horario de Clases</h5>
          <div class="grid grid-cols-5 gap-1">
            <div class="h-8 bg-purple-200 rounded"></div>
            <div class="h-8 bg-blue-200 rounded"></div>
            <div class="h-8 bg-pink-200 rounded"></div>
            <div class="h-8 bg-green-200 rounded"></div>
            <div class="h-8 bg-yellow-200 rounded"></div>
          </div>
        </div>

        <div class="mx-4 mt-4 space-y-2">
          <div class="bg-green-500 text-white p-3 rounded-lg flex items-center justify-between">
            <div class="flex items-center space-x-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span class="text-sm font-medium">Calificaciones</span>
            </div>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>

          <div class="bg-green-500 text-white p-3 rounded-lg flex items-center justify-between">
            <div class="flex items-center space-x-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <span class="text-sm font-medium">Tareas</span>
            </div>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>

          <div class="bg-blue-500 text-white p-3 rounded-lg flex items-center justify-between">
            <div class="flex items-center space-x-2">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
              <span class="text-sm font-medium">Noticias Escolares</span>
            </div>
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
    <div
      class="absolute -bottom-4 -right-4 w-32 h-32 bg-green-400 rounded-full opacity-20 blur-2xl"
    ></div>
    <div
      class="absolute -top-4 -left-4 w-24 h-24 bg-blue-400 rounded-full opacity-20 blur-2xl"
    ></div>
  </div>
</template>
