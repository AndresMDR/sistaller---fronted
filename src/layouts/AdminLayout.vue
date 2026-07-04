<script setup>
import { RouterLink, RouterView, useRouter } from 'vue-router'
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Receipt,
  Boxes,
  Wrench,
  LogOut,
} from 'lucide-vue-next'

const router = useRouter()

const navItems = [
  { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { name: 'Clientes', path: '/clientes', icon: Users },
  { name: 'Órdenes', path: '/ordenes', icon: ClipboardList },
  { name: 'Facturas', path: '/facturas', icon: Receipt },
  { name: 'Inventario', path: '/inventario', icon: Boxes },
  { name: 'Técnicos', path: '/tecnicos', icon: Wrench },
]

function cerrarSesion() {
  localStorage.removeItem('sistaller_token')
  localStorage.removeItem('sistaller_user')
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen flex bg-base-50 font-sans">
    <!-- Sidebar -->
    <aside class="w-64 bg-white border-r border-base-200 flex flex-col">
      <!-- Logo -->
      <div class="flex items-center gap-3 px-6 py-5 border-b border-base-200">
        <div class="w-9 h-9 rounded-lg bg-brand-600 flex items-center justify-center">
          <span class="text-white font-bold text-sm">S</span>
        </div>
        <span class="text-lg font-bold text-slate-800">SISTALLER</span>
      </div>

      <!-- Navegación -->
      <nav class="flex-1 px-3 py-4 space-y-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors"
          :class="$route.path === item.path
            ? 'bg-brand-50 text-brand-700'
            : 'text-slate-500 hover:bg-base-100 hover:text-slate-700'"
        >
          <component :is="item.icon" class="w-5 h-5" />
          {{ item.name }}
        </RouterLink>
      </nav>

      <!-- Usuario / footer -->
      <div class="px-4 py-4 border-t border-base-200">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-8 h-8 rounded-full bg-accent-500 flex items-center justify-center text-white text-xs font-semibold">
            A
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-slate-700 truncate">Administrador</p>
            <p class="text-xs text-slate-400 truncate">admin@sistaller.com</p>
          </div>
        </div>
        <button
          @click="cerrarSesion"
          class="w-full flex items-center gap-2 text-sm text-slate-500 hover:text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors"
        >
          <LogOut class="w-4 h-4" />
          Cerrar sesión
        </button>
      </div>
    </aside>

    <!-- Contenido principal -->
    <div class="flex-1 flex flex-col">
      <!-- Topbar -->
      <header class="h-16 bg-white border-b border-base-200 flex items-center px-6 justify-between">
        <h1 class="text-base font-semibold text-slate-700">Panel de administración</h1>
      </header>

      <!-- Vista activa -->
      <main class="flex-1 p-6 overflow-y-auto">
        <RouterView />
      </main>
    </div>
  </div>
</template>