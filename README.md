# @uecsio/toast

Toast notification package for `@uecsio` admin apps, wrapping [vue-sonner](https://vue-sonner.vercel.app/).

## Installation

```bash
npm install @uecsio/toast
```

## Setup

Register the plugin in your Vue app and add the `<Toaster>` component to your root layout.

```ts
// main.ts
import { createApp } from 'vue'
import ToastPlugin from '@uecsio/toast'
import '@uecsio/toast/dist/toast.css'

const app = createApp(App)
app.use(ToastPlugin, {
  position: 'top-right',   // default
  duration: 4000,          // default
  richColors: true,        // default
  closeButton: true,       // default
})
app.mount('#app')
```

```vue
<!-- App.vue -->
<template>
  <Toaster />
  <RouterView />
</template>
```

## Usage

```vue
<script setup lang="ts">
import { useToast } from '@uecsio/toast'

const { success, error } = useToast()

async function save() {
  try {
    await api.save()
    success('Saved!')
  } catch (err) {
    error(err, 'Failed to save')
  }
}
</script>
```

### `success(msg?)`

Shows a success toast. Falls back to `defaultSuccessMessage()` → `'Saved'`.

### `error(err?, fallback?)`

Extracts the message from `err.response.data.message` (supports string or string array). Falls back to `fallback` → `defaultErrorMessage()` → `'Error'`.

## Plugin Options

| Option | Type | Default | Description |
|---|---|---|---|
| `position` | `string` | `'top-right'` | Toast position on screen |
| `duration` | `number` | `4000` | Visible duration in ms |
| `richColors` | `boolean` | `true` | Enable colored success/error styling |
| `closeButton` | `boolean` | `true` | Show close button on toasts |
| `defaultSuccessMessage` | `() => string` | — | Global fallback for success text |
| `defaultErrorMessage` | `() => string` | — | Global fallback for error text |

**Position values:** `top-left` · `top-right` · `top-center` · `bottom-left` · `bottom-right` · `bottom-center`

## License

MIT
