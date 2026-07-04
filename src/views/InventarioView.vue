<script setup>
import { ref, computed } from 'vue'
import { Plus, X, AlertTriangle, Package } from 'lucide-vue-next'

const items = ref([
  { id: 1, nombre: 'Gas refrigerante R410A', categoria: 'Refrigerantes', stock: 8, minimo: 5, unidad: 'cilindros' },
  { id: 2, nombre: 'Capacitor 35uF', categoria: 'Eléctricos', stock: 3, minimo: 5, unidad: 'unidades' },
  { id: 3, nombre: 'Tubería de cobre 1/4"', categoria: 'Tubería', stock: 25, minimo: 10, unidad: 'metros' },
  { id: 4, nombre: 'Filtro de aire universal', categoria: 'Filtros', stock: 2, minimo: 8, unidad: 'unidades' },
  { id: 5, nombre: 'Cinta aislante', categoria: 'Consumibles', stock: 15, minimo: 5, unidad: 'rollos' },
])

const mostrarModal = ref(false)
const nuevoItem = ref({ nombre: '', categoria: '', stock: 0, minimo: 0, unidad: '' })

const itemsConAlerta = computed(() =>
  items.value.filter((i) => i.stock <= i.minimo).length
)

function guardarItem() {
  if (!nuevoItem.value.nombre.trim()) return

  items.value.push({
    id: items.value.length + 1,
    nombre: nuevoItem.value.nombre,
    categoria: nuevoItem.value.categoria,
    stock: Number(nuevoItem.value.stock),
    minimo: Number(nuevoItem.value.minimo),
    unidad: nuevoItem.value.unidad,
  })

  nuevoItem.value = { nombre: '', categoria: '', stock: 0, minimo: 0, unidad: '' }
  mostrarModal.value = false
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-xl font-bold text-slate-800">Inventario</h2>
        <p class="text-sm text-slate-400">
          {{ items.length }} ítems registrados
          <span v-if="itemsConAlerta > 0" class="text-amber-600 font-medium">
            · {{ itemsConAlerta }} con stock bajo
          </span>
        </p>
      </div>
      <button
        @click="mostrarModal = true"
        class="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
      >
        <Plus class="w-4 h-4" />
        Nuevo ítem
      </button>
    </div>

    <!-- Tabla -->
    <div class="bg-white rounded-xl border border-base-200 overflow-hidden">
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-slate-400 text-xs uppercase tracking-wide bg-base-50">
            <th class="px-5 py-3 font-medium">Ítem</th>
            <th class="px-5 py-3 font-medium">Categoría</th>
            <th class="px-5 py-3 font-medium">Stock</th>
            <th class="px-5 py-3 font-medium">Mínimo</th>
            <th class="px-5 py-3 font-medium">Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in items"
            :key="item.id"
            class="border-t border-base-100 hover:bg-base-50"
          >
            <td class="px-5 py-3 font-medium text-slate-700">
              <span class="flex items-center gap-2">
                <Package class="w-4 h-4 text-slate-400" />
                {{ item.nombre }}
              </span>
            </td>
            <td class="px-5 py-3 text-slate-500">{{ item.categoria }}</td>
            <td class="px-5 py-3 text-slate-600 font-medium">
              {{ item.stock }} {{ item.unidad }}
            </td>
            <td class="px-5 py-3 text-slate-400">{{ item.minimo }} {{ item.unidad }}</td>
            <td class="px-5 py-3">
              <span
                v-if="item.stock <= item.minimo"
                class="text-xs font-medium px-2.5 py-1 rounded-full bg-amber-50 text-amber-600 flex items-center gap-1 w-fit"
              >
                <AlertTriangle class="w-3 h-3" />
                Stock bajo
              </span>
              <span
                v-else
                class="text-xs font-medium px-2.5 py-1 rounded-full bg-brand-50 text-brand-700 w-fit"
              >
                Normal
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal nuevo ítem -->
    <div
      v-if="mostrarModal"
      class="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50"
      @click.self="mostrarModal = false"
    >
      <div class="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold text-slate-800">Nuevo ítem de inventario</h3>
          <button @click="mostrarModal = false" class="text-slate-400 hover:text-slate-600">
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="space-y-4">
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Nombre</label>
            <input
              v-model="nuevoItem.nombre"
              type="text"
              placeholder="Ej: Gas refrigerante R32"
              class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Categoría</label>
            <input
              v-model="nuevoItem.categoria"
              type="text"
              placeholder="Ej: Refrigerantes"
              class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
            />
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-sm font-medium text-slate-600 block mb-1.5">Stock actual</label>
              <input
                v-model="nuevoItem.stock"
                type="number"
                placeholder="0"
                class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
            </div>
            <div>
              <label class="text-sm font-medium text-slate-600 block mb-1.5">Mínimo</label>
              <input
                v-model="nuevoItem.minimo"
                type="number"
                placeholder="0"
                class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
            </div>
          </div>
          <div>
            <label class="text-sm font-medium text-slate-600 block mb-1.5">Unidad</label>
            <input
              v-model="nuevoItem.unidad"
              type="text"
              placeholder="Ej: unidades, metros, cilindros"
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
            @click="guardarItem"
            class="flex-1 text-sm font-medium px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white"
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>