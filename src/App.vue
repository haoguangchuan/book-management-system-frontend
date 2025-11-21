<template>
  <v-app>
    <v-main>
      <router-view />
    </v-main>
    <v-snackbar
      v-model="snackbar.show"
      :color="snackbar.color"
      :timeout="3000"
      location="top"
    >
      {{ snackbar.message }}
      <template v-slot:actions>
        <v-btn variant="text" @click="snackbar.show = false">关闭</v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<script setup lang="ts">
import { reactive, provide } from 'vue'

const snackbar = reactive({
  show: false,
  message: '',
  color: 'info' as 'success' | 'error' | 'info' | 'warning',
})

const showSnackbar = (message: string, color: 'success' | 'error' | 'info' | 'warning' = 'info') => {
  snackbar.message = message
  snackbar.color = color
  snackbar.show = true
}

provide('snackbar', { showSnackbar })
</script>
