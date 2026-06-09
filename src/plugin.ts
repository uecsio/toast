import type { App, InjectionKey } from 'vue'
import ToasterComponent from './Toaster.vue'

export interface ToastPluginOptions {
  position?: 'top-left' | 'top-right' | 'top-center' | 'bottom-left' | 'bottom-right' | 'bottom-center'
  duration?: number
  richColors?: boolean
  closeButton?: boolean
  defaultSuccessMessage?: () => string
  defaultErrorMessage?: () => string
}

export const TOAST_OPTIONS_KEY: InjectionKey<Required<Omit<ToastPluginOptions, 'defaultSuccessMessage' | 'defaultErrorMessage'>> & Pick<ToastPluginOptions, 'defaultSuccessMessage' | 'defaultErrorMessage'>> = Symbol('toastOptions')

const ToastPlugin = {
  install(app: App, options: ToastPluginOptions = {}) {
    const resolved = {
      position: 'top-right' as const,
      duration: 4000,
      richColors: true,
      closeButton: true,
      ...options,
    }
    app.provide(TOAST_OPTIONS_KEY, resolved)
    app.component('Toaster', ToasterComponent)
  },
}

export default ToastPlugin
