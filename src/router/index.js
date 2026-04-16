import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useUiStore } from '@/stores/ui'

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Login.vue'),
    meta: { public: true, title: 'Sign in' }
  },
  {
    path: '/',
    component: () => import('@/layouts/AppShell.vue'),
    children: [
      { path: '', redirect: '/dashboard' },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/views/Dashboard.vue'),
        meta: { title: 'Dashboard', icon: 'grid' }
      },

      // Finance
      {
        path: 'finance',
        name: 'finance',
        component: () => import('@/views/finance/FinanceHome.vue'),
        meta: { title: 'Finance', module: 'finance', roles: ['admin', 'finance_officer'] }
      },
      {
        path: 'finance/budget',
        name: 'finance.budget',
        component: () => import('@/views/finance/Budget.vue'),
        meta: { title: 'Budget Allocation', module: 'finance' }
      },
      {
        path: 'finance/expenditures',
        name: 'finance.expenditures',
        component: () => import('@/views/finance/Expenditures.vue'),
        meta: { title: 'Expenditures', module: 'finance' }
      },
      {
        path: 'finance/reports',
        name: 'finance.reports',
        component: () => import('@/views/finance/Reports.vue'),
        meta: { title: 'Financial Reports', module: 'finance' }
      },

      // HRIS
      {
        path: 'hris',
        name: 'hris',
        component: () => import('@/views/hris/HrisHome.vue'),
        meta: { title: 'HRIS', module: 'hris', roles: ['admin', 'hr_officer'] }
      },
      {
        path: 'hris/employees',
        name: 'hris.employees',
        component: () => import('@/views/hris/Employees.vue'),
        meta: { title: 'Employee Directory', module: 'hris' }
      },
      {
        path: 'hris/attendance',
        name: 'hris.attendance',
        component: () => import('@/views/hris/Attendance.vue'),
        meta: { title: 'Attendance & Leave', module: 'hris' }
      },
      {
        path: 'hris/payroll',
        name: 'hris.payroll',
        component: () => import('@/views/hris/Payroll.vue'),
        meta: { title: 'Payroll', module: 'hris' }
      },

      // DTS
      {
        path: 'dts',
        name: 'dts',
        component: () => import('@/views/dts/DtsHome.vue'),
        meta: { title: 'Document Tracking', module: 'dts' }
      },
      {
        path: 'dts/inbox',
        name: 'dts.inbox',
        component: () => import('@/views/dts/Inbox.vue'),
        meta: { title: 'Document Inbox', module: 'dts' }
      },
      {
        path: 'dts/route',
        name: 'dts.route',
        component: () => import('@/views/dts/Routing.vue'),
        meta: { title: 'Routing Logs', module: 'dts' }
      },

      // Planning
      {
        path: 'planning',
        name: 'planning',
        component: () => import('@/views/planning/PlanningHome.vue'),
        meta: { title: 'Planning & Monitoring', module: 'planning' }
      },
      {
        path: 'planning/projects',
        name: 'planning.projects',
        component: () => import('@/views/planning/Projects.vue'),
        meta: { title: 'Projects', module: 'planning' }
      },
      {
        path: 'planning/kpis',
        name: 'planning.kpis',
        component: () => import('@/views/planning/KPIs.vue'),
        meta: { title: 'KPIs', module: 'planning' }
      },

      // Admin
      {
        path: 'admin/users',
        name: 'admin.users',
        component: () => import('@/views/admin/Users.vue'),
        meta: { title: 'User Management', roles: ['admin'] }
      },
      {
        path: 'admin/audit',
        name: 'admin.audit',
        component: () => import('@/views/admin/AuditLog.vue'),
        meta: { title: 'Audit Log', roles: ['admin'] }
      },
      {
        path: 'settings',
        name: 'settings',
        component: () => import('@/views/Settings.vue'),
        meta: { title: 'Settings' }
      },
      {
        path: 'profile',
        name: 'profile',
        component: () => import('@/views/Profile.vue'),
        meta: { title: 'Profile' }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFound.vue'),
    meta: { public: true, title: 'Not found' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach((to, from) => {
  const auth = useAuthStore()
  auth.hydrate()

  if (!to.meta.public && !auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.name === 'login' && auth.isAuthenticated) {
    return { name: 'dashboard' }
  }

  const required = to.meta.roles
  if (required && required.length && !required.includes(auth.user?.role)) {
    return { name: 'dashboard' }
  }

  document.title = to.meta.title ? `${to.meta.title} · BG-ERP` : 'BG-ERP'

  // Show progress bar only when actually changing routes (not initial load).
  if (from.name) useUiStore().startNavigation()
})

router.afterEach(() => { useUiStore().endNavigation() })
router.onError(() => { useUiStore().endNavigation() })

export default router
