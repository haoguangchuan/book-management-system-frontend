<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="4">
        <v-card class="elevation-12">
          <v-toolbar color="primary" dark flat>
            <v-toolbar-title>注册</v-toolbar-title>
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
                v-model="email"
                label="邮箱"
                prepend-inner-icon="mdi-email"
                type="email"
                :rules="emailRules"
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
              <v-text-field
                v-model="confirmPassword"
                label="确认密码"
                prepend-inner-icon="mdi-lock-check"
                type="password"
                :rules="confirmPasswordRules"
                required
              ></v-text-field>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn text @click="$router.push('/login')">返回登录</v-btn>
            <v-btn color="primary" :loading="loading" @click="handleRegister">注册</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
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
const email = ref('')
const password = ref('')
const confirmPassword = ref('')

const usernameRules = [
  (v: string) => !!v || '请输入用户名',
  (v: string) => (v && v.length >= 3) || '用户名至少3个字符',
]

const emailRules = [
  (v: string) => !!v || '请输入邮箱',
  (v: string) => /.+@.+\..+/.test(v) || '请输入有效的邮箱地址',
]

const passwordRules = [
  (v: string) => !!v || '请输入密码',
  (v: string) => (v && v.length >= 6) || '密码至少6个字符',
]

const confirmPasswordRules = computed(() => [
  (v: string) => !!v || '请确认密码',
  (v: string) => v === password.value || '两次输入的密码不一致',
])

const handleRegister = async () => {
  const { valid: formValid } = await form.value.validate()
  if (!formValid) return

  loading.value = true
  try {
    const result = await authStore.register(username.value, email.value, password.value)
    if (result.success) {
      showSnackbar('注册成功', 'success')
      router.push('/books')
    } else {
      showSnackbar(result.message || '注册失败', 'error')
    }
  } catch (error) {
    showSnackbar('注册失败，请重试', 'error')
  } finally {
    loading.value = false
  }
}
</script>

