<script setup>
import { ref } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import Icon from '@/components/Icon.vue'
import { useNotify } from '@/composables/useNotify'

const notify = useNotify()
const section = ref('general')

const sections = [
  { k: 'general', label: 'General', icon: 'settings' },
  { k: 'notifications', label: 'Notifications', icon: 'bell' },
  { k: 'security', label: 'Security', icon: 'shield' },
  { k: 'integrations', label: 'Integrations', icon: 'command' }
]

const form = ref({
  agency: 'Bangsamoro Government · Office of the Chief Minister',
  fiscalYear: 2026,
  timezone: 'Asia/Manila',
  language: 'English',
  emailUpdates: true,
  weeklyDigest: true,
  systemAlerts: true,
  twoFactor: true,
  sessionTimeout: 30
})

function save() {
  notify.success('Settings saved', 'Your preferences have been updated.')
}
</script>

<template>
  <PageHeader eyebrow="Account" title="Settings" subtitle="Personalize your BG-ERP workspace and security preferences." />

  <div class="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6">
    <nav class="card overflow-hidden">
      <ul>
        <li v-for="s in sections" :key="s.k">
          <button
            @click="section = s.k"
            :class="['w-full flex items-center gap-3 px-4 py-3 text-sm border-l-2 transition',
                     section === s.k
                       ? 'border-brand-700 bg-brand-50 text-brand-900 font-semibold'
                       : 'border-transparent text-ink-700 hover:bg-ink-50']"
          >
            <Icon :name="s.icon" :size="16" />
            {{ s.label }}
          </button>
        </li>
      </ul>
    </nav>

    <div class="card card-pad">
      <div v-if="section === 'general'" class="space-y-5">
        <h2 class="section-title">General</h2>
        <div>
          <label class="label">Agency / Office</label>
          <input v-model="form.agency" class="input" />
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label class="label">Fiscal Year</label>
            <select v-model.number="form.fiscalYear" class="input">
              <option :value="2026">2026</option>
              <option :value="2025">2025</option>
            </select>
          </div>
          <div>
            <label class="label">Time zone</label>
            <select v-model="form.timezone" class="input">
              <option>Asia/Manila</option>
              <option>UTC</option>
            </select>
          </div>
          <div>
            <label class="label">Language</label>
            <select v-model="form.language" class="input">
              <option>English</option>
              <option>Filipino</option>
            </select>
          </div>
        </div>
      </div>

      <div v-else-if="section === 'notifications'" class="space-y-4">
        <h2 class="section-title">Notifications</h2>
        <label v-for="opt in [
          { k: 'emailUpdates', t: 'Email updates', d: 'Receive email when items need your action.' },
          { k: 'weeklyDigest', t: 'Weekly digest', d: 'Summary of activity sent every Monday.' },
          { k: 'systemAlerts', t: 'System alerts', d: 'Critical security and operational alerts.' }
        ]" :key="opt.k" class="flex items-start justify-between gap-4 p-4 rounded-xl border border-ink-100">
          <div>
            <p class="font-medium text-ink-900 text-sm">{{ opt.t }}</p>
            <p class="text-xs text-ink-500 mt-0.5">{{ opt.d }}</p>
          </div>
          <label class="inline-flex items-center cursor-pointer">
            <input type="checkbox" v-model="form[opt.k]" class="sr-only peer" />
            <span class="w-10 h-6 bg-ink-200 rounded-full relative peer-checked:bg-brand-700 transition">
              <span class="absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-4" :class="form[opt.k] && 'translate-x-4'" />
            </span>
          </label>
        </label>
      </div>

      <div v-else-if="section === 'security'" class="space-y-5">
        <h2 class="section-title">Security</h2>
        <div class="flex items-start justify-between gap-4 p-4 rounded-xl border border-ink-100">
          <div>
            <p class="font-medium text-ink-900 text-sm">Two-factor authentication</p>
            <p class="text-xs text-ink-500 mt-0.5">Required for all administrators. Recommended for everyone.</p>
          </div>
          <span class="badge bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">Enabled</span>
        </div>
        <div>
          <label class="label">Session timeout (minutes)</label>
          <input type="number" v-model.number="form.sessionTimeout" class="input max-w-[140px]" />
        </div>
        <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm flex gap-3">
          <Icon name="alert" :size="18" class="shrink-0 mt-0.5"/>
          Last password change was 73 days ago. We recommend rotating credentials every 90 days.
        </div>
      </div>

      <div v-else-if="section === 'integrations'" class="space-y-4">
        <h2 class="section-title">Integrations</h2>
        <div v-for="i in [
          { name: 'BIR e-Filing', desc: 'Submit BIR forms directly from Finance.', status: 'Connected' },
          { name: 'GSIS Portal', desc: 'Sync personnel benefits with GSIS records.', status: 'Connected' },
          { name: 'PhilGEPS', desc: 'Procurement opportunities and bids.', status: 'Disconnected' },
          { name: 'COA DocuSign', desc: 'E-signature for audit-ready documents.', status: 'Disconnected' }
        ]" :key="i.name" class="flex items-center justify-between gap-4 p-4 rounded-xl border border-ink-100">
          <div>
            <p class="font-medium text-ink-900 text-sm">{{ i.name }}</p>
            <p class="text-xs text-ink-500 mt-0.5">{{ i.desc }}</p>
          </div>
          <button :class="i.status === 'Connected' ? 'btn-secondary' : 'btn-primary'">
            {{ i.status === 'Connected' ? 'Manage' : 'Connect' }}
          </button>
        </div>
      </div>

      <div class="mt-6 flex justify-end gap-2 pt-5 border-t border-ink-100">
        <button class="btn-secondary">Discard</button>
        <button class="btn-primary" @click="save">Save changes</button>
      </div>
    </div>
  </div>
</template>
