<template>
  <VueSonnerToaster
    :position="opts.position"
    :duration="opts.duration"
    :rich-colors="opts.richColors"
    :close-button="opts.closeButton"
  />
</template>

<script setup lang="ts">
import { inject } from 'vue'
import { Toaster as VueSonnerToaster } from 'vue-sonner'
import { TOAST_OPTIONS_KEY } from './plugin'

const opts = inject(TOAST_OPTIONS_KEY, {
  position: 'top-right' as const,
  duration: 4000,
  richColors: true,
  closeButton: true,
  defaultSuccessMessage: undefined,
  defaultErrorMessage: undefined,
})
</script>
