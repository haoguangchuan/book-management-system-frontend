import api from './index'
import type { Book, ApiResponse } from '@/types'

export const booksApi = {
  // 获取图书列表
  getBooks: (search?: string): Promise<ApiResponse<Book[]>> => {
    const params = search ? { search } : {}
    return api.get('/books', { params })
  },

  // 获取图书详情
  getBookById: (id: string): Promise<ApiResponse<Book>> => {
    return api.get(`/books/${id}`)
  },

  // 创建图书
  createBook: (data: FormData): Promise<ApiResponse<Book>> => {
    console.log(data, 'createBook data');
    return api.post('/books', data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },

  // 更新图书
  updateBook: (id: string, data: FormData): Promise<ApiResponse<Book>> => {
    return api.put(`/books/${id}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
  },

  // 删除图书
  deleteBook: (id: string): Promise<ApiResponse> => {
    return api.delete(`/books/${id}`)
  },
}

