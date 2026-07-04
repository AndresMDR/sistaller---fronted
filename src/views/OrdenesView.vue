<script setup>
import { ref, computed } from 'vue'
import { Plus, X, Wrench } from 'lucide-vue-next'

const ordenes = ref([
  { id: 'OS-0231', cliente: 'Carlos Pérez', equipo: 'Split 12000 BTU', tecnico: 'Andrés Ortiz', estado: 'En reparación', fecha: '2026-06-20' },
  { id: 'OS-0230', cliente: 'Ferretería El Tornillo', equipo: 'Aire central', tecnico: 'Sin asignar', estado: 'Pendiente', fecha: '2026-06-22' },
  { id: 'OS-0229', cliente: 'Laura Martínez', equipo: 'Split 9000 BTU', tecnico: 'Juan Calderón', estado: 'Listo', fecha: '2026-06-18' },
  { id: 'OS-0228', cliente: 'Restaurante Sabor', equipo: 'Cámara de refrigeración', tecnico: 'Andrés Ortiz', estado: 'Entregado', fecha: '2026-06-15' },
])

const tecnicos = ['Sin asignar', 'Andrés Ortiz', 'Juan Calderón', 'María Fernanda']
const estados = ['Pendiente', 'En reparación', 'Listo', 'Entregado']

const filtroEstado = ref('Todos')
const mostrarModal = ref(false)

const nuevaOrden = ref({
  cliente: '',
  equipo: '',
  tecnico: 'Sin asignar',
  estado: 'Pendiente',
})

const ordenesFiltradas = computed(() => {
  if (filtroEstado.value === 'Todos') return ordenes.value
  return ordenes.value.filter((o) => o.estado === filtroEstado.value)
})

const estadoStyles = {
  'Pendiente': 'bg-slate-100 text-slate-600',
  'En reparación': 'bg-amber-50 text-amber-600',
  'Listo': 'bg-blue-50 text-blue-600',
  'Entregado': 'bg-emerald-50 text-emerald-600',
}

function guardarOrden() {
  if (!nuevaOrden.value.cliente.trim() || !nuevaOrden.value.equipo.trim()) return

  const numero = ordenes.value.length + 232
  ordenes.value.unshift({
    id: `OS-${numero}`,
    cliente: nuevaOrden.value.cliente,
    equipo: nuevaOrden.value.equipo,
    tecnico: nuevaOrden.value.tecnico,
    estado: nuevaOrden.value.estado,
    fecha: new Date().toISOString().slice(0, 10),
  })

  nuevaOrden.value = { cliente: '', equipo: '', tecnico: 'Sin asignar', estado: 'Pendiente' }
  mostrarModal.value = false
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-xl font-bold text-slate-800">Órdenes de servicio</h2>
        <p class="text-sm text-slate-400">{{ ordenes.length }} órdenes registradas</p>
      </div>
      <button
        @click="mostrarModal = true"
        class="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
      >
        <Plus class="w-4 h-4" />
        Nueva orden
      </button>
    </div>

    <!-- Filtros por estado -->
    <div class="flex gap-2 flex-wrap">
      <button
        v-for="opcion in ['Todos', ...estados]"
        :key="opcion"
        @click="filtroEstado = opcion"
        class="text-xs font-medium px-3.5 py-1.5 rounded-full border transition-colors"
        :class="filtroEstado === opcion
          ? 'bg-brand-600 text-white border-brand-600'
          : 'bg-white text-slate-500 border-base-200 hover:border-brand-300'"
      >
        {{ opcion }}
      </button>
    </div>

    <!-- Tabla -->
    <div class="bg-white rounded-xl border border-base-200 overflow-hidden">
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-slate-400 text-xs uppercase tracking-wide bg-base-50">
            <th class="px-5 py-3 font-medium">Orden</th>
            <th class="px-5 py-3 font-medium">Cliente</th>
            <th class="px-5 py-3 font-medium">Equipo</th>
            <th class="px-5 py-3 font-medium">Técnico</th>
            <th class="px-5 py-3 font-medium">Fecha</th>
            <th class="px-5 py-3 font-medium">Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="orden in ordenesFiltradas"
            :key="orden.id"
            class="border-t border-base-100 hover:bg-base-50"
          >
            <td class="px-5 py-3 font-medium text-slate-700">{{ orden.id }}</td>
            <td class="px-5 py-3 text-slate-600">{{ orden.cliente }}</td>
            <td class="px-5 py-3 text-slate-500">{{ orden.equipo }}</td>
            <td class="px-5 py-3 text-slate-500">
              <span class="flex items-center gap-1.5">
                <Wrench class="w-3.5 h-3.5 text-slate-400" />
                {{ orden.tecnico }}
              </span>
            </td>
            <td class="px-5 py-3 text-slate-400">{{ orden.fecha }}</td>
            <td class="px-5 py-3">
              <select
                v-model="orden.estado"
                class="text-xs font-medium px-2.5 py-1 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-brand-500/30 cursor-pointer"
                :class="estadoStyles[orden.estado]"
              >
                <option v-for="e in estados" :key="e" :value="e">{{ e }}</option>
              </select>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="ordenesFiltradas.length === 0" class="text-center py-10 text-sm text-slate-400">
        No hay órdenes con este estado.
      </div>
    </div>

    <!-- Modal nueva orden -->
    <div
      v-if="mostrarModal"
      class="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50"
      @click.self="mostrarModal = false"
    >
      <div class="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold text-slate-800">Nueva orden de servicio</h3>
          <button @click="mostrarModal = false" class="text-slate-400 hover:text-slate-600">
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="space-y-4">
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Cliente</label>
            <input
              v-model="nuevaOrden.cliente"
              type="text"
              placeholder="Nombre del cliente"
              class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Equipo</label>
            <input
              v-model="nuevaOrden.equipo"
              type="text"
              placeholder="Ej: Split 12000 BTU"
              class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Técnico asignado</label>
            <select
              v-model="nuevaOrden.tecnico"
              class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            >
              <option v-for="t in tecnicos" :key="t" :value="t">{{ t }}</option>
            </select>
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
            @click="guardarOrden"
            class="flex-1 text-sm font-medium px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white"
          >
            Crear orden
          </button>
        </div>
      </div>
    </div>
  </div>
</template>