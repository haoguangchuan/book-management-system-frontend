<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title class="d-flex align-center">
            <span class="text-h5">图书管理</span>
            <v-spacer></v-spacer>
            <v-text-field
              v-model="searchText"
              label="搜索图书"
              prepend-inner-icon="mdi-magnify"
              variant="outlined"
              density="compact"
              hide-details
              class="mr-4"
              style="max-width: 300px"
              @input="handleSearch"
            ></v-text-field>
            <v-btn color="primary" prepend-icon="mdi-plus" @click="handleAdd">添加图书</v-btn>
            <v-btn
              icon="mdi-logout"
              variant="text"
              class="ml-2"
              @click="handleLogout"
            ></v-btn>
          </v-card-title>
          <v-divider></v-divider>
          <v-card-text>
            <v-row v-if="booksStore.loading">
              <v-col cols="12" class="text-center">
                <v-progress-circular indeterminate color="primary"></v-progress-circular>
              </v-col>
            </v-row>
            <v-row v-else-if="booksStore.books?.length === 0">
              <v-col cols="12" class="text-center">
                <v-icon size="64" color="grey">mdi-book-open-variant</v-icon>
                <p class="text-h6 mt-4 text-grey">暂无图书</p>
                <v-btn color="primary" class="mt-2" @click="handleAdd">添加第一本图书</v-btn>
              </v-col>
            </v-row>
            <v-row v-else>
              <v-col
                v-for="book in booksStore.books"
                :key="book.id"
                cols="12"
                sm="6"
                md="4"
                lg="3"
              >
                <BookCard
                  :book="book"
                  @view="handleView"
                  @edit="handleEdit"
                  @delete="handleDelete"
                />
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useBooksStore } from '@/store/books'
import { useAuthStore } from '@/store/auth'
import { useSnackbar } from '@/composables/useSnackbar'
import BookCard from '@/components/BookCard.vue'
import type { Book } from '@/types'

const router = useRouter()
const booksStore = useBooksStore()
const authStore = useAuthStore()
const { showSnackbar } = useSnackbar()

const searchText = ref('')
let searchTimeout: ReturnType<typeof setTimeout> | null = null

const handleSearch = () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout)
  }
  searchTimeout = setTimeout(() => {
    booksStore.fetchBooks(searchText.value || undefined)
  }, 500)
}

const handleAdd = () => {
  router.push('/books/add')
}

const handleView = (book: Book) => {
  router.push(`/books/${book.id}`)
}

const handleEdit = (book: Book) => {
  router.push(`/books/${book.id}/edit`)
}

const handleDelete = async (book: Book) => {
  if (confirm(`确定要删除《${book.name}》吗？`)) {
    const result = await booksStore.deleteBook(book.id)
    if (result.success) {
      showSnackbar('删除成功', 'success')
    } else {
      showSnackbar(result.message || '删除失败', 'error')
    }
  }
}

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}

onMounted(() => {
  booksStore.fetchBooks()
})
</script>

