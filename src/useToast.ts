import { inject } from 'vue'
import { toast } from 'vue-sonner'
import { TOAST_OPTIONS_KEY } from './plugin'

type ServerError = { response?: { data?: { message?: string | string[] } } }

export function useToast() {
  const opts = inject(TOAST_OPTIONS_KEY, {
    position: 'top-right' as const,
    duration: 4000,
    richColors: true,
    closeButton: true,
    defaultSuccessMessage: undefined,
    defaultErrorMessage: undefined,
  })

  const success = (msg?: string) => {
    toast.success(msg ?? opts.defaultSuccessMessage?.() ?? 'Saved')
  }

  const error = (err?: unknown, fallback?: string) => {
    const raw = (err as ServerError)?.response?.data?.message
    const fromServer = Array.isArray(raw) ? raw.join(', ') : raw
    toast.error(fromServer || fallback || opts.defaultErrorMessage?.() || 'Error')
  }

  return { success, error }
}
