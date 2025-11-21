import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Book } from '@/types'
import { booksApi } from '@/api/books'

export const useBooksStore = defineStore('books', () => {
  const books = ref<Book[]>([])
  const currentBook = ref<Book | null>(null)
  const loading = ref(false)

  const fetchBooks = async (search?: string) => {
    loading.value = true
    try {
      const response = await booksApi.getBooks(search)
      if (response.code === 200) {
        books.value = response.data
      }
    } catch (error) {
      console.error('Fetch books error:', error)
    } finally {
      loading.value = false
    }
  }

  const fetchBookById = async (id: string) => {
    console.log(id, 'id');
    loading.value = true
    try {
      const response = await booksApi.getBookById(id)
      if (response.code === 200) {
        currentBook.value = response.data
      }
    } catch (error) {
      console.error('Fetch book error:', error)
    } finally {
      loading.value = false
    }
  }

  const addBook = async (formData: FormData) => {
    try {
      const response = await booksApi.createBook(formData)
      console.log(response, 'response');
      if (response.code === 200) {
        await fetchBooks()
        return response
      } else {
        return response
      }
    } catch (error: any) {
      return { success: false, message: error.response?.data?.message || '添加失败' }
    }
  }

  const updateBook = async (id: string, formData: FormData) => {
    try {
      const response = await booksApi.updateBook(id, formData)
      if (response.code === 200) {
        await fetchBooks()
        return { success: true }
      } else {
        return { success: false, message: response.message }
      }
    } catch (error: any) {
      return { success: false, message: error.response?.data?.message || '更新失败' }
    }
  }

  const deleteBook = async (id: string) => {
    try {
      const response = await booksApi.deleteBook(id)
      if (response.code === 200) {
        await fetchBooks()
        return { success: true }
      } else {
        return { success: false, message: response.message }
      }
    } catch (error: any) {
      return { success: false, message: error.response?.data?.message || '删除失败' }
    }
  }

  return {
    books,
    currentBook,
    loading,
    fetchBooks,
    fetchBookById,
    addBook,
    updateBook,
    deleteBook,
  }
})

