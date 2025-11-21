import { inject } from 'vue'

export function useSnackbar() {
  const snackbar = inject<{ showSnackbar: (message: string, color?: 'success' | 'error' | 'info' | 'warning') => void }>('snackbar')

  const showSnackbar = (message: string, color: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    snackbar?.showSnackbar(message, color)
  }

  return {
    showSnackbar,
  }
}
