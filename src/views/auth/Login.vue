<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12">
          <v-toolbar color="primary" dark flat>
            <v-toolbar-title>登录</v-toolbar-title>
          </v-toolbar>
          <v-card-text>
            <v-form ref="form" v-model="valid" lazy-validation>
              <v-text-field
                v-model="username"
                label="用户名"
                prepend-inner-icon="mdi-account"
                :rules="usernameRules"
                required
              ></v-text-field>
              <v-text-field
                v-model="password"
                label="密码"
                prepend-inner-icon="mdi-lock"
                type="password"
                :rules="passwordRules"
                required
              ></v-text-field>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="primary" :loading="loading" @click="handleLogin">登录</v-btn>
            <v-btn text @click="$router.push('/register')">注册</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import { useSnackbar } from '@/composables/useSnackbar'

const router = useRouter()
const authStore = useAuthStore()
const { showSnackbar } = useSnackbar()

const form = ref()
const valid = ref(false)
const loading = ref(false)
const username = ref('')
const password = ref('')

const usernameRules = [
  (v: string) => !!v || '请输入用户名',
]

const passwordRules = [
  (v: string) => !!v || '请输入密码',
  (v: string) => (v && v.length >= 6) || '密码至少6个字符',
]

const handleLogin = async () => {
  const { valid: formValid } = await form.value.validate()
  if (!formValid) return

  loading.value = true
  try {
    const result = await authStore.login(username.value, password.value)
    if (result.success) {
      showSnackbar('登录成功', 'success')
      router.push('/books')
    } else {
      showSnackbar(result.message || '登录失败', 'error')
    }
  } catch (error) {
    showSnackbar('登录失败，请重试', 'error')
  } finally {
    loading.value = false
  }
}
</script>

