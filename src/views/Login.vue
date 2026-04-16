<script setup>
import { ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useNotify } from '@/composables/useNotify'
import Icon from '@/components/Icon.vue'

const auth = useAuthStore()
const notify = useNotify()
const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const remember = ref(true)
const loading = ref(false)
const errorMsg = ref('')

async function submit() {
  if (loading.value) return
  errorMsg.value = ''
  loading.value = true
  try {
    await auth.login({ email: email.value, password: password.value })
    notify.success('Welcome back', `Signed in as ${auth.user.name}`)
    const target = route.query.redirect || { name: 'dashboard' }
    router.push(target)
  } catch (e) {
    errorMsg.value = e.message
  } finally {
    loading.value = false
  }
}

function quickFill(account) {
  email.value = account.email
  // demo passwords are predictable; pull from accounts dataset hint
  const map = {
    'admin@bangsamoro.gov.ph': 'admin123',
    'finance@bangsamoro.gov.ph': 'finance123',
    'hr@bangsamoro.gov.ph': 'hr123',
    'planner@bangsamoro.gov.ph': 'plan123',
    'staff@bangsamoro.gov.ph': 'staff123'
  }
  password.value = map[account.email] || ''
}
</script>

<template>
  <div class="min-h-screen flex flex-col lg:flex-row bg-ink-950 text-ink-100">
    <!-- Brand panel -->
    <section class="hidden lg:flex flex-col justify-between w-[46%] xl:w-[40%] p-12 relative overflow-hidden">
      <div class="absolute inset-0 opacity-30 pointer-events-none"
           style="background:radial-gradient(circle at 20% 20%, #1a348c 0%, transparent 55%), radial-gradient(circle at 80% 80%, #1f4bd6 0%, transparent 50%);" />
      <div class="absolute inset-0 opacity-[0.06] pointer-events-none"
           style="background-image:linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px);background-size:42px 42px;" />

      <div class="relative">
        <div class="flex items-center gap-3">
          <div class="grid place-items-center h-11 w-11 rounded-xl bg-gold-500/15 ring-1 ring-gold-500/40 text-gold-400">
            <span class="font-serif font-bold text-sm tracking-wide">BG</span>
          </div>
          <div>
            <p class="font-serif font-semibold text-white">Bangsamoro Government Enterprise Resource Planning</p>
            <p class="text-xs text-ink-300 mt-0.5">Bangsamoro Autonomous Region in Muslim Mindanao</p>
          </div>
        </div>
      </div>

      <div class="relative">
        <h1 class="font-serif text-4xl xl:text-5xl font-semibold text-white leading-tight">
          A unified platform for <span class="text-gold-400">good governance</span>.
        </h1>
        <p class="mt-5 text-ink-300 max-w-md leading-relaxed">
          Manage finance, personnel, documents, and projects across your agency
          with the clarity, accountability, and transparency citizens deserve.
        </p>

        <div class="mt-10 grid grid-cols-2 gap-4 max-w-lg">
          <div v-for="f in [
            { i:'wallet', t:'Finance', d:'Budget & expenditure' },
            { i:'users', t:'HRIS', d:'Personnel & payroll' },
            { i:'files', t:'Documents', d:'Routing & tracking' },
            { i:'target', t:'Planning', d:'Projects & KPIs' }
          ]" :key="f.t"
            class="p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm"
          >
            <Icon :name="f.i" :size="18" class="text-gold-400" />
            <p class="font-semibold text-white mt-2 text-sm">{{ f.t }}</p>
            <p class="text-xs text-ink-300 mt-0.5">{{ f.d }}</p>
          </div>
        </div>
      </div>

      <div class="relative text-xs text-ink-400 flex items-center gap-2">
        <Icon name="lock" :size="14" />
        <span>Secured connection · ISO 27001 aligned</span>
      </div>
    </section>

    <!-- Form panel -->
    <section class="flex-1 flex items-center justify-center px-5 py-10 sm:p-12 bg-white text-ink-900">
      <div class="w-full max-w-md">
        <div class="lg:hidden mb-8 flex items-center gap-3">
          <div class="grid place-items-center h-10 w-10 rounded-xl bg-ink-950 text-gold-400 font-serif font-bold text-xs tracking-wide">BG</div>
          <div class="min-w-0">
            <p class="font-serif font-semibold leading-tight">BG-ERP</p>
            <p class="text-xs text-ink-500 mt-0.5 truncate">Bangsamoro Government ERP</p>
          </div>
        </div>

        <h2 class="font-serif text-3xl font-semibold">Sign in to your account</h2>
        <p class="text-ink-500 mt-2">Use your government-issued credentials to continue.</p>

        <form @submit.prevent="submit" class="mt-8 space-y-4" novalidate>
          <div>
            <label class="label" for="email">Official email</label>
            <div class="relative">
              <Icon name="mail" :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                id="email" v-model="email" type="email" required autocomplete="email"
                class="input pl-9" placeholder="name@gov.ph"
              />
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between">
              <label class="label" for="password">Password</label>
              <button type="button" class="text-xs text-brand-700 hover:underline">Forgot password?</button>
            </div>
            <div class="relative">
              <Icon name="lock" :size="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input
                id="password" v-model="password"
                :type="showPassword ? 'text' : 'password'" required autocomplete="current-password"
                class="input pl-9 pr-10" placeholder="••••••••"
              />
              <button
                type="button" class="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-ink-400 hover:text-ink-700"
                @click="showPassword = !showPassword" :aria-label="showPassword ? 'Hide password' : 'Show password'"
              >
                <Icon name="eye" :size="16" />
              </button>
            </div>
          </div>

          <label class="flex items-center gap-2 text-sm text-ink-700 select-none">
            <input v-model="remember" type="checkbox" class="rounded border-ink-300 text-brand-700 focus:ring-brand-500" />
            Keep me signed in on this device
          </label>

          <div v-if="errorMsg" role="alert" class="flex items-center gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            <Icon name="alert" :size="16" />
            {{ errorMsg }}
          </div>

          <button type="submit" :disabled="loading" class="btn-primary w-full justify-center py-2.5">
            <span v-if="!loading">Sign in</span>
            <span v-else class="flex items-center gap-2">
              <span class="h-3.5 w-3.5 rounded-full border-2 border-white/40 border-t-white animate-spin" />
              Authenticating…
            </span>
          </button>
        </form>

        <div class="mt-8 p-4 rounded-xl border border-dashed border-ink-200 bg-ink-50/60">
          <p class="text-[11px] uppercase tracking-wider text-ink-500 font-semibold">Demo accounts</p>
          <ul class="mt-2 space-y-1.5">
            <li v-for="acc in auth.demoAccounts" :key="acc.email">
              <button
                @click="quickFill(acc)"
                class="w-full flex items-center justify-between text-left px-2 py-1.5 rounded-lg hover:bg-white text-sm"
              >
                <span>
                  <span class="font-medium text-ink-900">{{ acc.name }}</span>
                  <span class="text-ink-500"> · {{ acc.role.replace('_',' ') }}</span>
                </span>
                <span class="font-mono text-[11px] text-ink-500">{{ acc.email }}</span>
              </button>
            </li>
          </ul>
          <p class="text-[11px] text-ink-500 mt-2">Click an account to auto-fill credentials.</p>
        </div>

        <p class="text-xs text-ink-500 mt-6 text-center">
          By signing in you agree to the
          <a href="#" class="text-brand-700 hover:underline">Acceptable Use Policy</a>.
        </p>
      </div>
    </section>
  </div>
</template>
