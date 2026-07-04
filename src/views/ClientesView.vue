<script setup>
import { ref } from 'vue'
import { Plus, Search, Phone, MapPin, X } from 'lucide-vue-next'

const clientes = ref([
  { id: 1, nombre: 'Carlos Pérez', telefono: '300 123 4567', direccion: 'Cra 25 #18-30, Pasto', equipos: 2 },
  { id: 2, nombre: 'Ferretería El Tornillo', telefono: '321 456 7890', direccion: 'Calle 17 #12-45, Pasto', equipos: 1 },
  { id: 3, nombre: 'Laura Martínez', telefono: '315 789 1234', direccion: 'Av. Panamericana, Chachagüí', equipos: 1 },
  { id: 4, nombre: 'Restaurante Sabor', telefono: '312 654 9876', direccion: 'Cra 27 #14-10, Pasto', equipos: 3 },
])

const busqueda = ref('')
const mostrarModal = ref(false)

const nuevoCliente = ref({
  nombre: '',
  telefono: '',
  direccion: '',
})

const clientesFiltrados = () => {
  if (!busqueda.value.trim()) return clientes.value
  return clientes.value.filter((c) =>
    c.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
  )
}

function guardarCliente() {
  if (!nuevoCliente.value.nombre.trim()) return

  clientes.value.push({
    id: clientes.value.length + 1,
    nombre: nuevoCliente.value.nombre,
    telefono: nuevoCliente.value.telefono,
    direccion: nuevoCliente.value.direccion,
    equipos: 0,
  })

  nuevoCliente.value = { nombre: '', telefono: '', direccion: '' }
  mostrarModal.value = false
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-xl font-bold text-slate-800">Clientes</h2>
        <p class="text-sm text-slate-400">{{ clientes.length }} clientes registrados</p>
      </div>
      <button
        @click="mostrarModal = true"
        class="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
      >
        <Plus class="w-4 h-4" />
        Nuevo cliente
      </button>
    </div>

    <!-- Buscador -->
    <div class="relative max-w-sm">
      <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
      <input
        v-model="busqueda"
        type="text"
        placeholder="Buscar cliente..."
        class="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-base-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
      />
    </div>

    <!-- Tabla -->
    <div class="bg-white rounded-xl border border-base-200 overflow-hidden">
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-slate-400 text-xs uppercase tracking-wide bg-base-50">
            <th class="px-5 py-3 font-medium">Cliente</th>
            <th class="px-5 py-3 font-medium">Teléfono</th>
            <th class="px-5 py-3 font-medium">Dirección</th>
            <th class="px-5 py-3 font-medium">Equipos</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="cliente in clientesFiltrados()"
            :key="cliente.id"
            class="border-t border-base-100 hover:bg-base-50"
          >
            <td class="px-5 py-3 font-medium text-slate-700">{{ cliente.nombre }}</td>
            <td class="px-5 py-3 text-slate-500">
              <span class="flex items-center gap-1.5">
                <Phone class="w-3.5 h-3.5 text-slate-400" />
                {{ cliente.telefono }}
              </span>
            </td>
            <td class="px-5 py-3 text-slate-500">
              <span class="flex items-center gap-1.5">
                <MapPin class="w-3.5 h-3.5 text-slate-400" />
                {{ cliente.direccion }}
              </span>
            </td>
            <td class="px-5 py-3">
              <span class="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-50 text-brand-700">
                {{ cliente.equipos }} equipo(s)
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal nuevo cliente -->
    <div
      v-if="mostrarModal"
      class="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50"
      @click.self="mostrarModal = false"
    >
      <div class="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold text-slate-800">Nuevo cliente</h3>
          <button @click="mostrarModal = false" class="text-slate-400 hover:text-slate-600">
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="space-y-4">
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Nombre</label>
            <input
              v-model="nuevoCliente.nombre"
              type="text"
              placeholder="Nombre completo o empresa"
              class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Teléfono</label>
            <input
              v-model="nuevoCliente.telefono"
              type="text"
              placeholder="300 123 4567"
              class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Dirección</label>
            <input
              v-model="nuevoCliente.direccion"
              type="text"
              placeholder="Calle, ciudad"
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
            @click="guardarCliente"
            class="flex-1 text-sm font-medium px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>