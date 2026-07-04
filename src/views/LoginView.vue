<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-vue-next'

const router = useRouter()

const email = ref('')
const password = ref('')
const mostrarPassword = ref(false)
const error = ref('')
const cargando = ref(false)

function iniciarSesion() {
  error.value = ''

  if (!email.value.trim() || !password.value.trim()) {
    error.value = 'Completa correo y contraseña.'
    return
  }

  cargando.value = true

  // Simulación de validación (luego esto será un POST real a FastAPI)
  setTimeout(() => {
    if (email.value === 'admin@sistaller.com' && password.value === 'admin123') {
      localStorage.setItem('sistaller_token', 'fake-token-demo')
      localStorage.setItem('sistaller_user', JSON.stringify({ nombre: 'Administrador', email: email.value }))
      router.push('/dashboard')
    } else {
      error.value = 'Correo o contraseña incorrectos.'
    }
    cargando.value = false
  }, 600)
}
</script>

<template>
  <div class="min-h-screen bg-base-50 flex items-center justify-center font-sans px-4">
    <div class="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md border border-base-200">
      <div class="flex items-center gap-3 mb-8">
        <div class="w-10 h-10 rounded-lg bg-brand-600 flex items-center justify-center">
          <span class="text-white font-bold text-lg">S</span>
        </div>
        <h1 class="text-2xl font-bold text-slate-800">SISTALLER</h1>
      </div>

      <h2 class="text-lg font-semibold text-slate-700 mb-1">Iniciar sesión</h2>
      <p class="text-sm text-slate-400 mb-6">Sistema de gestión del taller</p>

      <form @submit.prevent="iniciarSesion" class="space-y-4">
        <div>
          <label class="text-sm font-medium text-slate-600 block mb-1.5">Correo electrónico</label>
          <div class="relative">
            <Mail class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              v-model="email"
              type="email"
              placeholder="admin@sistaller.com"
              class="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
        </div>

        <div>
          <label class="text-sm font-medium text-slate-600 block mb-1.5">Contraseña</label>
          <div class="relative">
            <Lock class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              v-model="password"
              :type="mostrarPassword ? 'text' : 'password'"
              placeholder="••••••••"
              class="w-full pl-9 pr-10 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
            <button
              type="button"
              @click="mostrarPassword = !mostrarPassword"
              class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <Eye v-if="!mostrarPassword" class="w-4 h-4" />
              <EyeOff v-else class="w-4 h-4" />
            </button>
          </div>
        </div>

        <div v-if="error" class="flex items-center gap-2 text-sm text-red-600 bg-red-50 px-3 py-2.5 rounded-lg">
          <AlertCircle class="w-4 h-4 flex-shrink-0" />
          {{ error }}
        </div>

        <button
          type="submit"
          :disabled="cargando"
          class="w-full bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white font-medium py-2.5 rounded-lg transition-colors"
        >
          {{ cargando ? 'Ingresando...' : 'Ingresar' }}
        </button>
      </form>

      <p class="text-xs text-accent-600 mt-4 text-center cursor-pointer hover:underline">
        ¿Olvidaste tu contraseña?
      </p>

      <p class="text-xs text-slate-400 mt-6 text-center">
        Demo: admin@sistaller.com / admin123
      </p>
    </div>
  </div>
</template>