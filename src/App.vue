<script setup>
import { RouterView } from 'vue-router'
import ToastHost from '@/components/ToastHost.vue'
import RouteProgress from '@/components/RouteProgress.vue'
</script>

<template>
  <RouteProgress />
  <RouterView v-slot="{ Component, route }">
    <transition name="fade" mode="out-in">
      <component :is="Component" :key="route.fullPath" />
    </transition>
  </RouterView>
  <ToastHost />
</template>
