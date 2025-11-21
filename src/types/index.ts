// 用户类型
export interface User {
  id: string
  username: string
  email: string
  token?: string
}

// 图书类型
export interface Book {
  id: string
  name: string
  author: string
  description?: string
  coverImage?: string
  bookFile?: string
  createdAt?: string
  updatedAt?: string
}

// 登录请求
export interface LoginRequest {
  username: string
  password: string
}

// 注册请求
export interface RegisterRequest {
  username: string
  email: string
  password: string
}

// API 响应
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

// 图书表单数据
export interface BookFormData {
  title: string
  author: string
  description: string
  coverImage?: File | string
  bookFile?: File | string
}

