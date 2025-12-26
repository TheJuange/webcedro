<template>
  <div data-aos="fade-right" class="text-center mb-12">
            <span class="inline-block bg-green-100 text-cedro-green-dark px-4 py-2 rounded-full text-sm font-medium mb-4">
                Contáctanos
            </span>
            <h1 class="text-3xl font-bold text-gray-800 mb-3">
                ¿Tienes alguna pregunta?
            </h1>
            <p class="text-gray-600">
                Estamos aquí para ayudarte. No dudes en contactarnos para más información
            </p>
        </div>

        <div class="grid md:grid-cols-1 gap-8">

            <div class="bg-green-50 rounded-lg shadow-sm p-8">
                <h2 class="text-xl text-center font-semibold text-gray-800 mb-6">
                    Envíanos un mensaje
                </h2>

                <form class="space-y-5 w-3/4 md:w-2/4 mx-auto">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            Nombre completo
                        </label>
                        <input
                            type="text"
                            placeholder="Tu nombre"
                            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                        >
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            Correo electrónico
                        </label>
                        <input
                            type="email"
                            placeholder="tu@email.com"
                            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                        >
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            Teléfono
                        </label>
                        <input
                            type="tel"
                            placeholder="+123 456 7890"
                            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent bg-white"
                        >
                    </div>
                    <div>
                        <label class="block text-sm font-medium text-gray-700 mb-2">
                            Mensaje
                        </label>
                        <textarea
                            rows="4"
                            placeholder="Escribe tu mensaje aquí..."
                            class="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none bg-white"
                        ></textarea>
                    </div>
                    <button
                        type="submit"
                        class="w-full bg-cedro-green-dark hover:bg-green-800 text-white font-medium py-3 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2"
                    >
                        Enviar Mensaje
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                        </svg>
                    </button>
                </form>
            </div>
        </div>
</template>
