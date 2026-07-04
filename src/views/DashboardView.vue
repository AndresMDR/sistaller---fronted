<script setup>
import {
  ClipboardList,
  Users,
  Wrench,
  Receipt,
  ArrowUpRight,
} from 'lucide-vue-next'

const stats = [
  {
    label: 'Órdenes activas',
    value: '12',
    change: '+3 esta semana',
    icon: ClipboardList,
    color: 'brand',
  },
  {
    label: 'Clientes registrados',
    value: '58',
    change: '+5 este mes',
    icon: Users,
    color: 'accent',
  },
  {
    label: 'Técnicos disponibles',
    value: '4',
    change: 'de 6 totales',
    icon: Wrench,
    color: 'brand',
  },
  {
    label: 'Facturas pendientes',
    value: '7',
    change: '$1.250.000 por cobrar',
    icon: Receipt,
    color: 'accent',
  },
]

const ordenesRecientes = [
  { id: 'OS-0231', cliente: 'Carlos Pérez', equipo: 'Split 12000 BTU', estado: 'En reparación' },
  { id: 'OS-0230', cliente: 'Ferretería El Tornillo', equipo: 'Aire central', estado: 'Pendiente' },
  { id: 'OS-0229', cliente: 'Laura Martínez', equipo: 'Split 9000 BTU', estado: 'Listo' },
  { id: 'OS-0228', cliente: 'Restaurante Sabor', equipo: 'Cámara de refrigeración', estado: 'Entregado' },
]

const estadoStyles = {
  'Pendiente': 'bg-slate-100 text-slate-600',
  'En reparación': 'bg-amber-50 text-amber-600',
  'Listo': 'bg-blue-50 text-blue-600',
  'Entregado': 'bg-emerald-50 text-emerald-600',
}
</script>

<template>
  <div class="space-y-6">
    <div>
      <h2 class="text-xl font-bold text-slate-800">Dashboard</h2>
      <p class="text-sm text-slate-400">Resumen general del taller</p>
    </div>

    <!-- Tarjetas de estadísticas -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-white rounded-xl border border-base-200 p-5 hover:shadow-md transition-shadow"
      >
        <div class="flex items-center justify-between mb-3">
          <div
            class="w-10 h-10 rounded-lg flex items-center justify-center"
            :class="stat.color === 'brand' ? 'bg-brand-50' : 'bg-accent-50'"
          >
            <component
              :is="stat.icon"
              class="w-5 h-5"
              :class="stat.color === 'brand' ? 'text-brand-600' : 'text-accent-600'"
            />
          </div>
        </div>
        <p class="text-2xl font-bold text-slate-800">{{ stat.value }}</p>
        <p class="text-sm text-slate-500">{{ stat.label }}</p>
        <p class="text-xs text-slate-400 mt-1">{{ stat.change }}</p>
      </div>
    </div>

    <!-- Tabla de órdenes recientes -->
    <div class="bg-white rounded-xl border border-base-200">
      <div class="flex items-center justify-between px-5 py-4 border-b border-base-200">
        <h3 class="text-sm font-semibold text-slate-700">Órdenes recientes</h3>
        <a href="#" class="text-xs font-medium text-brand-600 hover:text-brand-700 flex items-center gap-1">
          Ver todas
          <ArrowUpRight class="w-3.5 h-3.5" />
        </a>
      </div>
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-slate-400 text-xs uppercase tracking-wide">
            <th class="px-5 py-3 font-medium">Orden</th>
            <th class="px-5 py-3 font-medium">Cliente</th>
            <th class="px-5 py-3 font-medium">Equipo</th>
            <th class="px-5 py-3 font-medium">Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="orden in ordenesRecientes"
            :key="orden.id"
            class="border-t border-base-100 hover:bg-base-50"
          >
            <td class="px-5 py-3 font-medium text-slate-700">{{ orden.id }}</td>
            <td class="px-5 py-3 text-slate-600">{{ orden.cliente }}</td>
            <td class="px-5 py-3 text-slate-500">{{ orden.equipo }}</td>
            <td class="px-5 py-3">
              <span
                class="text-xs font-medium px-2.5 py-1 rounded-full"
                :class="estadoStyles[orden.estado]"
              >
                {{ orden.estado }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>