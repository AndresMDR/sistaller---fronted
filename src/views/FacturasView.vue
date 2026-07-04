<script setup>
import { ref, computed } from 'vue'
import { Plus, X, Printer, FileText, Trash2, Search } from 'lucide-vue-next'

const facturas = ref([
  {
    id: 'FAC-0145',
    cliente: 'Carlos Pérez',
    telefono: '300 123 4567',
    direccion: 'Cra 25 #18-30, Pasto',
    orden: 'OS-0231',
    fecha: '2026-06-20',
    estado: 'Pendiente',
    vehiculo: { marca: 'Chevrolet', modelo: 'Spark GT 2019', placa: 'NAR-123' },
    items: [
      { descripcion: 'Mano de obra - reparación A/C', cantidad: 1, precio: 80000 },
      { descripcion: 'Gas refrigerante R410A', cantidad: 1, precio: 100000 },
    ],
  },
  {
    id: 'FAC-0144',
    cliente: 'Ferretería El Tornillo',
    telefono: '321 456 7890',
    direccion: 'Calle 17 #12-45, Pasto',
    orden: 'OS-0230',
    fecha: '2026-06-22',
    estado: 'Pendiente',
    vehiculo: { marca: 'Toyota', modelo: 'Hilux 2021', placa: 'SOT-456' },
    items: [
      { descripcion: 'Mantenimiento sistema A/C', cantidad: 1, precio: 350000 },
      { descripcion: 'Filtro de cabina', cantidad: 2, precio: 50000 },
    ],
  },
  {
    id: 'FAC-0143',
    cliente: 'Laura Martínez',
    telefono: '315 789 1234',
    direccion: 'Av. Panamericana, Chachagüí',
    orden: 'OS-0229',
    fecha: '2026-06-18',
    estado: 'Pagada',
    vehiculo: { marca: 'Renault', modelo: 'Sandero 2018', placa: 'PSO-789' },
    items: [
      { descripcion: 'Mano de obra - revisión general A/C', cantidad: 1, precio: 120000 },
    ],
  },
])

const mostrarModal = ref(false)
const facturaSeleccionada = ref(null)
const busquedaPlaca = ref('')

const facturasFiltradas = computed(() => {
  if (!busquedaPlaca.value.trim()) return facturas.value
  const termino = busquedaPlaca.value.toLowerCase().trim()
  return facturas.value.filter((f) =>
    f.vehiculo?.placa?.toLowerCase().includes(termino) ||
    f.cliente.toLowerCase().includes(termino)
  )
})

const nuevaFactura = ref({
  cliente: '',
  telefono: '',
  direccion: '',
  orden: '',
  vehiculo: { marca: '', modelo: '', placa: '' },
  items: [{ descripcion: '', cantidad: 1, precio: 0 }],
})

function totalFactura(factura) {
  return factura.items.reduce((sum, i) => sum + i.cantidad * i.precio, 0)
}

const totalPendiente = computed(() =>
  facturas.value
    .filter((f) => f.estado === 'Pendiente')
    .reduce((sum, f) => sum + totalFactura(f), 0)
)

const estadoStyles = {
  Pendiente: 'bg-amber-50 text-amber-600',
  Pagada: 'bg-emerald-50 text-emerald-600',
}

function formatoPesos(valor) {
  return '$' + Math.round(valor).toLocaleString('es-CO')
}

function agregarItem() {
  nuevaFactura.value.items.push({ descripcion: '', cantidad: 1, precio: 0 })
}

function quitarItem(index) {
  if (nuevaFactura.value.items.length === 1) return
  nuevaFactura.value.items.splice(index, 1)
}

function guardarFactura() {
  if (!nuevaFactura.value.cliente.trim()) return
  const itemsValidos = nuevaFactura.value.items.filter((i) => i.descripcion.trim())
  if (itemsValidos.length === 0) return

  const numero = facturas.value.length + 146
  facturas.value.unshift({
    id: `FAC-${numero}`,
    cliente: nuevaFactura.value.cliente,
    telefono: nuevaFactura.value.telefono,
    direccion: nuevaFactura.value.direccion,
    orden: nuevaFactura.value.orden,
    fecha: new Date().toISOString().slice(0, 10),
    estado: 'Pendiente',
    vehiculo: { ...nuevaFactura.value.vehiculo },
    items: itemsValidos.map((i) => ({ ...i, cantidad: Number(i.cantidad), precio: Number(i.precio) })),
  })

  nuevaFactura.value = {
    cliente: '',
    telefono: '',
    direccion: '',
    orden: '',
    vehiculo: { marca: '', modelo: '', placa: '' },
    items: [{ descripcion: '', cantidad: 1, precio: 0 }],
  }
  mostrarModal.value = false
}

function verFactura(factura) {
  facturaSeleccionada.value = factura
}

function imprimirFactura() {
  window.print()
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header (se oculta al imprimir) -->
    <div class="flex items-center justify-between print:hidden">
      <div>
        <h2 class="text-xl font-bold text-slate-800">Facturas</h2>
        <p class="text-sm text-slate-400">
          {{ facturas.length }} facturas ·
          <span class="text-amber-600 font-medium">{{ formatoPesos(totalPendiente) }} por cobrar</span>
        </p>
      </div>
      <button
        @click="mostrarModal = true"
        class="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2.5 rounded-lg flex items-center gap-2 transition-colors"
      >
        <Plus class="w-4 h-4" />
        Nueva factura
      </button>
    </div>

    <!-- Buscador por placa o cliente (se oculta al imprimir) -->
    <div class="relative max-w-sm print:hidden">
      <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
      <input
        v-model="busquedaPlaca"
        type="text"
        placeholder="Buscar por placa o cliente (para garantías)..."
        class="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-base-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
      />
    </div>

    <!-- Tabla (se oculta al imprimir) -->
    <div class="bg-white rounded-xl border border-base-200 overflow-hidden print:hidden">
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-slate-400 text-xs uppercase tracking-wide bg-base-50">
            <th class="px-5 py-3 font-medium">Factura</th>
            <th class="px-5 py-3 font-medium">Cliente</th>
            <th class="px-5 py-3 font-medium">Placa</th>
            <th class="px-5 py-3 font-medium">Orden</th>
            <th class="px-5 py-3 font-medium">Valor</th>
            <th class="px-5 py-3 font-medium">Fecha</th>
            <th class="px-5 py-3 font-medium">Estado</th>
            <th class="px-5 py-3 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="factura in facturasFiltradas"
            :key="factura.id"
            class="border-t border-base-100 hover:bg-base-50"
          >
            <td class="px-5 py-3 font-medium text-slate-700">
              <span class="flex items-center gap-2">
                <FileText class="w-4 h-4 text-slate-400" />
                {{ factura.id }}
              </span>
            </td>
            <td class="px-5 py-3 text-slate-600">{{ factura.cliente }}</td>
            <td class="px-5 py-3">
              <span class="text-xs font-mono font-semibold px-2 py-1 rounded bg-slate-100 text-slate-600">
                {{ factura.vehiculo?.placa || '—' }}
              </span>
            </td>
            <td class="px-5 py-3 text-slate-500">{{ factura.orden }}</td>
            <td class="px-5 py-3 text-slate-700 font-medium">{{ formatoPesos(totalFactura(factura)) }}</td>
            <td class="px-5 py-3 text-slate-400">{{ factura.fecha }}</td>
            <td class="px-5 py-3">
              <button
                @click="factura.estado = factura.estado === 'Pendiente' ? 'Pagada' : 'Pendiente'"
                class="text-xs font-medium px-2.5 py-1 rounded-full transition-colors"
                :class="estadoStyles[factura.estado]"
              >
                {{ factura.estado }}
              </button>
            </td>
            <td class="px-5 py-3 text-right">
              <button
                @click="verFactura(factura)"
                class="text-xs font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1.5 ml-auto"
              >
                <Printer class="w-3.5 h-3.5" />
                Ver / Imprimir
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal nueva factura (se oculta al imprimir) -->
    <div
      v-if="mostrarModal"
      class="fixed inset-0 bg-slate-900/40 flex items-center justify-center z-50 print:hidden"
      @click.self="mostrarModal = false"
    >
      <div class="bg-white rounded-xl p-6 w-full max-w-lg shadow-xl max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between mb-5">
          <h3 class="text-lg font-semibold text-slate-800">Nueva factura</h3>
          <button @click="mostrarModal = false" class="text-slate-400 hover:text-slate-600">
            <X class="w-5 h-5" />
          </button>
        </div>

        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-3">
            <div class="col-span-2">
              <label class="text-sm font-medium text-slate-600 block mb-1.5">Cliente</label>
              <input
                v-model="nuevaFactura.cliente"
                type="text"
                placeholder="Nombre del cliente"
                class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
            </div>
            <div>
              <label class="text-sm font-medium text-slate-600 block mb-1.5">Teléfono</label>
              <input
                v-model="nuevaFactura.telefono"
                type="text"
                placeholder="300 123 4567"
                class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
            </div>
            <div>
              <label class="text-sm font-medium text-slate-600 block mb-1.5">Orden de servicio</label>
              <input
                v-model="nuevaFactura.orden"
                type="text"
                placeholder="Ej: OS-0231"
                class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
            </div>
            <div class="col-span-2">
              <label class="text-sm font-medium text-slate-600 block mb-1.5">Dirección</label>
              <input
                v-model="nuevaFactura.direccion"
                type="text"
                placeholder="Calle, ciudad"
                class="w-full px-3.5 py-2.5 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
              />
            </div>
          </div>

          <!-- Datos del vehículo -->
          <div class="bg-base-50 rounded-lg p-4 border border-base-200">
            <p class="text-sm font-medium text-slate-600 mb-3">Datos del vehículo</p>
            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="text-xs font-medium text-slate-500 block mb-1.5">Marca</label>
                <input
                  v-model="nuevaFactura.vehiculo.marca"
                  type="text"
                  placeholder="Ej: Chevrolet"
                  class="w-full px-3 py-2 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
                />
              </div>
              <div>
                <label class="text-xs font-medium text-slate-500 block mb-1.5">Modelo</label>
                <input
                  v-model="nuevaFactura.vehiculo.modelo"
                  type="text"
                  placeholder="Ej: Spark GT 2019"
                  class="w-full px-3 py-2 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
                />
              </div>
              <div>
                <label class="text-xs font-medium text-slate-500 block mb-1.5">Placa</label>
                <input
                  v-model="nuevaFactura.vehiculo.placa"
                  type="text"
                  placeholder="Ej: NAR-123"
                  class="w-full px-3 py-2 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500 uppercase"
                />
              </div>
            </div>
          </div>

          <!-- Ítems -->
          <div>
            <div class="flex items-center justify-between mb-2">
              <label class="text-sm font-medium text-slate-600">Ítems de la factura</label>
              <button
                @click="agregarItem"
                class="text-xs font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1"
              >
                <Plus class="w-3.5 h-3.5" />
                Agregar ítem
              </button>
            </div>

            <div class="space-y-2">
              <div
                v-for="(item, index) in nuevaFactura.items"
                :key="index"
                class="flex gap-2 items-start"
              >
                <input
                  v-model="item.descripcion"
                  type="text"
                  placeholder="Descripción (ej: Mano de obra)"
                  class="flex-1 px-3 py-2 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
                />
                <input
                  v-model="item.cantidad"
                  type="number"
                  min="1"
                  placeholder="Cant."
                  class="w-16 px-2 py-2 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
                />
                <input
                  v-model="item.precio"
                  type="number"
                  placeholder="Precio"
                  class="w-28 px-2 py-2 text-sm rounded-lg border border-base-200 focus:outline-none focus:ring-2 focus:ring-brand-500/30 focus:border-brand-500"
                />
                <button
                  @click="quitarItem(index)"
                  class="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 class="w-4 h-4" />
                </button>
              </div>
            </div>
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
            @click="guardarFactura"
            class="flex-1 text-sm font-medium px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white"
          >
            Crear factura
          </button>
        </div>
      </div>
    </div>

    <!-- Modal factura imprimible -->
    <div
      v-if="facturaSeleccionada"
      class="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4 print:bg-white print:p-0 print:static"
    >
      <div class="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto print:max-h-none print:shadow-none print:rounded-none print:max-w-full">
        <!-- Barra de acciones (oculta al imprimir) -->
        <div class="flex items-center justify-between px-6 py-4 border-b border-base-200 print:hidden">
          <h3 class="text-sm font-semibold text-slate-700">Vista previa de factura</h3>
          <div class="flex items-center gap-2">
            <button
              @click="imprimirFactura"
              class="bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2 rounded-lg flex items-center gap-2"
            >
              <Printer class="w-4 h-4" />
              Imprimir
            </button>
            <button
              @click="facturaSeleccionada = null"
              class="text-slate-400 hover:text-slate-600 p-2"
            >
              <X class="w-5 h-5" />
            </button>
          </div>
        </div>

        <!-- Contenido de la factura (esto SÍ se imprime) -->
        <div class="p-10 print:p-8">
          <!-- Encabezado del taller -->
          <div class="flex items-start justify-between pb-6 border-b-2 border-brand-600">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-lg bg-brand-600 flex items-center justify-center">
                <span class="text-white font-bold text-xl">S</span>
              </div>
              <div>
                <p class="text-xl font-bold text-slate-800">SISTALLER</p>
                <p class="text-xs text-slate-500">Taller de Aire Acondicionado y Refrigeración</p>
                <p class="text-xs text-slate-400">Nariño, Colombia</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-xs uppercase text-slate-400 font-medium">Factura</p>
              <p class="text-lg font-bold text-brand-700">{{ facturaSeleccionada.id }}</p>
              <p class="text-xs text-slate-400">{{ facturaSeleccionada.fecha }}</p>
            </div>
          </div>

          <!-- Datos del cliente -->
          <div class="grid grid-cols-2 gap-6 py-6 text-sm">
            <div>
              <p class="text-xs uppercase text-slate-400 font-medium mb-1">Cliente</p>
              <p class="font-medium text-slate-700">{{ facturaSeleccionada.cliente }}</p>
              <p class="text-slate-500">{{ facturaSeleccionada.telefono }}</p>
              <p class="text-slate-500">{{ facturaSeleccionada.direccion }}</p>
            </div>
            <div class="text-right">
              <p class="text-xs uppercase text-slate-400 font-medium mb-1">Orden de servicio</p>
              <p class="font-medium text-slate-700">{{ facturaSeleccionada.orden || '—' }}</p>
              <p class="text-xs uppercase text-slate-400 font-medium mt-3 mb-1">Estado</p>
              <span
                class="text-xs font-medium px-2.5 py-1 rounded-full"
                :class="estadoStyles[facturaSeleccionada.estado]"
              >
                {{ facturaSeleccionada.estado }}
              </span>
            </div>
          </div>

          <!-- Datos del vehículo -->
          <div class="bg-base-50 rounded-lg p-4 border border-base-200 mb-6">
            <p class="text-xs uppercase text-slate-400 font-medium mb-2">Vehículo</p>
            <div class="grid grid-cols-3 gap-4 text-sm">
              <div>
                <p class="text-xs text-slate-400">Marca</p>
                <p class="font-medium text-slate-700">{{ facturaSeleccionada.vehiculo?.marca || '—' }}</p>
              </div>
              <div>
                <p class="text-xs text-slate-400">Modelo</p>
                <p class="font-medium text-slate-700">{{ facturaSeleccionada.vehiculo?.modelo || '—' }}</p>
              </div>
              <div>
                <p class="text-xs text-slate-400">Placa</p>
                <p class="font-mono font-bold text-brand-700 text-base">{{ facturaSeleccionada.vehiculo?.placa || '—' }}</p>
              </div>
            </div>
          </div>

          <!-- Tabla de ítems -->
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-base-200 text-left text-xs uppercase text-slate-400">
                <th class="py-2 font-medium">Descripción</th>
                <th class="py-2 font-medium text-center w-20">Cant.</th>
                <th class="py-2 font-medium text-right w-32">Precio unit.</th>
                <th class="py-2 font-medium text-right w-32">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(item, index) in facturaSeleccionada.items"
                :key="index"
                class="border-b border-base-100"
              >
                <td class="py-3 text-slate-700">{{ item.descripcion }}</td>
                <td class="py-3 text-center text-slate-500">{{ item.cantidad }}</td>
                <td class="py-3 text-right text-slate-500">{{ formatoPesos(item.precio) }}</td>
                <td class="py-3 text-right text-slate-700 font-medium">
                  {{ formatoPesos(item.cantidad * item.precio) }}
                </td>
              </tr>
            </tbody>
          </table>

          <!-- Total -->
          <div class="flex justify-end pt-6">
            <div class="w-56 space-y-2">
              <div class="flex justify-between text-sm">
                <span class="text-slate-500">Subtotal</span>
                <span class="text-slate-700 font-medium">{{ formatoPesos(totalFactura(facturaSeleccionada)) }}</span>
              </div>
              <div class="flex justify-between text-base font-bold pt-2 border-t border-base-200">
                <span class="text-slate-800">Total</span>
                <span class="text-brand-700">{{ formatoPesos(totalFactura(facturaSeleccionada)) }}</span>
              </div>
            </div>
          </div>

          <!-- Pie -->
          <div class="mt-10 pt-6 border-t border-base-200 text-center">
            <p class="text-xs text-slate-400">Gracias por confiar en SISTALLER</p>
            <p class="text-xs text-slate-400">Garantía de 30 días en mano de obra</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>