<script setup>
import { ref } from 'vue'
import { Plus, X, Phone, Wrench, ClipboardList } from 'lucide-vue-next'

const tecnicos = ref([
  { id: 1, nombre: 'Andrés Ortiz', telefono: '300 555 1122', especialidad: 'Aires centrales', activas: 2, disponible: true },
  { id: 2, nombre: 'Juan Calderón', telefono: '315 444 3322', especialidad: 'Split residencial', activas: 1, disponible: true },
  { id: 3, nombre: 'María Fernanda', telefono: '320 999 8877', especialidad: 'Refrigeración comercial', activas: 0, disponible: true },
  { id: 4, nombre: 'Pedro Gómez', telefono: '312 222 4455', especialidad: 'Split residencial', activas: 3, disponible: false },
])

const mostrarModal = ref(false)
const nuevoTecnico = ref({ nombre: '', telefono: '', especialidad: '' })

function guardarTecnico() {
  if (!nuevoTecnico.value.nombre.trim()) return

  tecnicos.value.push({
    id: tecnicos.value.length + 1,
    nombre: nuevoTecnico.value.nombre,
    telefono: nuevoTecnico.value.telefono,
    especialidad: nuevoTecnico.value.especialidad,
    activas: 0,
    disponible: true,
  })

  nuevoTecnico.value = { nombre: '', telefono: '', especialidad: '' }
  mostrarModal.value = false
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-xl font-bold text-slate-800">Técnicos</h2>
        <p class="text-sm text-slate-400">{{ tecnicos.length }} técnicos registrados</p>
      </div>
      <button
        @click="mostrarModal = true"
        class="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
      >
        <Plus class="w-4 h-4" />
        Nuevo técnico
      </button>
    </div>

    <!-- Tarjetas de técnicos -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="tecnico in tecnicos"
        :key="tecnico.id"
        class="bg-white rounded-xl border border-base-200 p-5 hover:shadow-md transition-shadow"
      >
        <div class="flex items-start justify-between mb-4">
          <div class="flex items-center gap-3">
            <div class="w-11 h-11 rounded-full bg-accent-500 flex items-center justify-center text-white font-semibold">
              {{ tecnico.nombre.charAt(0) }}
            </div>
            <div>
              <p class="font-semibold text-slate-800 text-sm">{{ tecnico.nombre }}</p>
              <p class="text-xs text-slate-400">{{ tecnico.especialidad }}</p>
            </div>
          </div>
          <span
            class="text-xs font-medium px-2.5 py-1 rounded-full"
            :class="tecnico.disponible ? 'bg-brand-50 text-brand-700' : 'bg-slate-100 text-slate-500'"
          >
            {{ tecnico.disponible ? 'Disponible' : 'Ocupado' }}
          </span>
        </div>

        <div class="space-y-2 text-sm">
          <div class="flex items-center gap-2 text-slate-500">
            <Phone class="w-3.5 h-3.5 text-slate-400" />
            {{ tecnico.telefono }}
          </div>
          <div class="flex items-center gap-2 text-slate-500">
            <ClipboardList class="w-3.5 h-3.5 text-slate-400" />
            {{ tecnico.activas }} orden(es) activa(s)
          </div>
        </div>
      </div>
    </div>

    <!-- Modal nuevo técnico -->
    <div
      v-if="mostrarModal"
      class="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50"
      @click.self="mostrarModal = false"
    >
      <div class="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold text-slate-800">Nuevo técnico</h3>
          <button @click="mostrarModal = false" class="text-slate-400 hover:text-slate-600">
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="space-y-4">
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Nombre</label>
            <input
              v-model="nuevoTecnico.nombre"
              type="text"
              placeholder="Nombre completo"
              class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Teléfono</label>
            <input
              v-model="nuevoTecnico.telefono"
              type="text"
              placeholder="300 123 4567"
              class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Especialidad</label>
            <input
              v-model="nuevoTecnico.especialidad"
              type="text"
              placeholder="Ej: Split residencial"
              class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
        </div>

        <div class="flex gap-3 mt-6">
          <button
            @click="mostrarModal = false"
            class="flex-1 text-sm font-medium px-4 py-2.5 rounded-lg border border-base-200 text-slate-600 hover:bg-base-50"
          >
            Cancelar
          </button>
          <button
            @click="guardarTecnico"
            class="flex-1 text-sm font-medium px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>