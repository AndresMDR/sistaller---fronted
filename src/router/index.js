import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue'),
  },
  {
    path: '/',
    component: () => import('../layouts/AdminLayout.vue'),
    redirect: '/dashboard',
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('../views/DashboardView.vue'),
      },
      {
        path: 'clientes',
        name: 'Clientes',
        component: () => import('../views/ClientesView.vue'),
      },
      {
        path: 'ordenes',
        name: 'Ordenes',
        component: () => import('../views/OrdenesView.vue'),
      },
      {
        path: 'facturas',
        name: 'Facturas',
        component: () => import('../views/FacturasView.vue'),
      },
      {
        path: 'inventario',
        name: 'Inventario',
        component: () => import('../views/InventarioView.vue'),
      },
      {
        path: 'tecnicos',
        name: 'Tecnicos',
        component: () => import('../views/TecnicosView.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const requiereAuth = to.matched.some((record) => record.meta.requiresAuth)
  const token = localStorage.getItem('sistaller_token')

  if (requiereAuth && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router