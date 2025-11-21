import api from './index'
import type { LoginRequest, RegisterRequest, ApiResponse, User } from '@/types'

export const authApi = {
  // 登录
  login: (data: LoginRequest): Promise<ApiResponse<{ user: User; token: string }>> => {
    return api.post('/user/login', data)
  },

  // 注册
  register: (data: RegisterRequest): Promise<ApiResponse<{ user: User; token: string }>> => {
    return api.post('/user/register', data)
  },

  // 登出
  logout: (): Promise<ApiResponse> => {
    return api.post('/user/logout')
  },
}

