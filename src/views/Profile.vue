<script setup>
import { computed } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import Icon from '@/components/Icon.vue'
import { useAuthStore } from '@/stores/auth'
import { userInitials } from '@/domain/auth/user'

const auth = useAuthStore()

const initials = computed(() => userInitials(auth.user))

const activity = [
  { ts: '2 hours ago', text: 'Approved disbursement EX-10243', icon: 'check' },
  { ts: 'Yesterday', text: 'Routed DOC-2026-00411 to Procurement', icon: 'send' },
  { ts: '2 days ago', text: 'Updated personal contact information', icon: 'pencil' },
  { ts: '1 week ago', text: 'Generated FY2026 Q1 SAOB report', icon: 'document' }
]
</script>

<template>
  <PageHeader eyebrow="Account" title="My Profile" subtitle="Personal information, signing authorities and recent activity." />

  <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
    <div class="card card-pad text-center">
      <div class="mx-auto h-24 w-24 rounded-2xl bg-brand-700 text-white grid place-items-center font-serif font-semibold text-3xl">
        {{ initials }}
      </div>
      <h2 class="font-serif text-xl font-semibold mt-4">{{ auth.user?.name }}</h2>
      <p class="text-sm text-ink-500">{{ auth.roleLabel }}</p>
      <p class="text-xs text-ink-400 mt-1">{{ auth.user?.agency }}</p>
      <span :class="['badge ring-1 mt-3 mx-auto', auth.roleBadge]">{{ auth.user?.role.replace('_', ' ') }}</span>
      <button class="btn-secondary w-full justify-center mt-4"><Icon name="upload" :size="14"/>Upload photo</button>
    </div>

    <div class="card card-pad lg:col-span-2 space-y-5">
      <h2 class="section-title">Personal information</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label class="label">Full name</label>
          <input class="input" :value="auth.user?.name" />
        </div>
        <div>
          <label class="label">Email</label>
          <input class="input" :value="auth.user?.email" />
        </div>
        <div>
          <label class="label">Position</label>
          <input class="input" placeholder="e.g. Finance Officer IV" />
        </div>
        <div>
          <label class="label">Office</label>
          <input class="input" :value="auth.user?.agency" />
        </div>
        <div>
          <label class="label">Phone</label>
          <input class="input" placeholder="+63 9XX XXX XXXX" />
        </div>
        <div>
          <label class="label">Employee ID</label>
          <input class="input" placeholder="EMP-XXXX" />
        </div>
      </div>
      <div class="flex justify-end gap-2 pt-4 border-t border-ink-100">
        <button class="btn-secondary">Cancel</button>
        <button class="btn-primary">Save profile</button>
      </div>
    </div>
  </div>

  <div class="card card-pad mt-6">
    <h2 class="section-title mb-4">Recent activity</h2>
    <ol class="relative border-l-2 border-ink-100 ml-3 space-y-4">
      <li v-for="(a, i) in activity" :key="i" class="ml-5">
        <span class="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full bg-brand-600 ring-4 ring-white" />
        <div class="flex items-center gap-2 text-sm text-ink-900">
          <Icon :name="a.icon" :size="14" class="text-brand-700"/>
          {{ a.text }}
        </div>
        <p class="text-[11px] text-ink-500 mt-0.5">{{ a.ts }}</p>
      </li>
    </ol>
  </div>
</template>
