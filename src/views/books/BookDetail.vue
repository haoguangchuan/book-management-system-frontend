<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title class="d-flex align-center">
            <span class="text-h5">图书详情</span>
            <v-spacer></v-spacer>
            <v-btn variant="text" @click="router.back()">返回</v-btn>
            <v-btn
              color="primary"
              prepend-icon="mdi-pencil"
              class="ml-2"
              @click="handleEdit"
            >编辑</v-btn>
          </v-card-title>
          <v-divider></v-divider>
          <v-card-text v-if="booksStore.loading">
            <div class="text-center py-8">
              <v-progress-circular indeterminate color="primary"></v-progress-circular>
            </div>
          </v-card-text>
          <v-card-text v-else-if="booksStore.currentBook">
            <v-row>
              <v-col cols="12" md="4">
                <v-img
                  :src="booksStore.currentBook.coverImage || '/placeholder-cover.jpg'"
                  height="400"
                  cover
                  class="rounded"
                >
                  <template v-slot:placeholder>
                    <div class="d-flex align-center justify-center fill-height">
                      <v-icon size="64" color="grey">mdi-image-off</v-icon>
                    </div>
                  </template>
                </v-img>
              </v-col>
              <v-col cols="12" md="8">
                <v-list>
                  <v-list-item>
                    <v-list-item-title class="text-h6">书名</v-list-item-title>
                    <v-list-item-subtitle class="text-h5 mt-2" style="line-height: 1.5;">
                      {{ booksStore.currentBook.name }}
                    </v-list-item-subtitle>
                  </v-list-item>
                  <v-divider class="my-4"></v-divider>
                  <v-list-item>
                    <v-list-item-title class="text-h6">作者</v-list-item-title>
                    <v-list-item-subtitle class="text-h5 mt-2" style="line-height: 1.5;">
                      {{ booksStore.currentBook.author }}
                    </v-list-item-subtitle>
                  </v-list-item>
                  <v-divider class="my-4" v-if="booksStore.currentBook.description"></v-divider>
                  <v-list-item v-if="booksStore.currentBook.description">
                    <v-list-item-title class="text-h6">描述</v-list-item-title>
                    <v-list-item-subtitle class="mt-2" style="line-height: 1.5;">
                      {{ booksStore.currentBook.description }}
                    </v-list-item-subtitle>
                  </v-list-item>
                  <v-divider class="my-4" v-if="booksStore.currentBook.bookFile"></v-divider>
                  <v-list-item v-if="booksStore.currentBook.bookFile">
                    <v-list-item-title class="text-h6">图书文件</v-list-item-title>
                    <v-btn
                      color="primary"
                      prepend-icon="mdi-download"
                      class="mt-2"
                      @click="handleDownload"
                    >下载文件</v-btn>
                  </v-list-item>
                </v-list>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-text v-else>
            <div class="text-center py-8">
              <v-icon size="64" color="grey">mdi-book-off</v-icon>
              <p class="text-h6 mt-4 text-grey">图书不存在</p>
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBooksStore } from '@/store/books'

const route = useRoute()
const router = useRouter()
const booksStore = useBooksStore()

const handleEdit = () => {
  router.push(`/books/${route.params.id}/edit`)
}

const handleDownload = () => {
  if (booksStore.currentBook?.bookFile) {
    const link = document.createElement('a')
    link.href = booksStore.currentBook.bookFile
    link.download = `${booksStore.currentBook.name}.pdf`
    link.click()
  }
}

onMounted(async () => {
  await booksStore.fetchBookById(route.params.id as string)
})
</script>

