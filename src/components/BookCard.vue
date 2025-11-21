<template>
  <v-card class="book-card" :loading="loading">
    <v-img
      :src="book.coverImage || '/placeholder-cover.jpg'"
      height="200"
      cover
      class="book-cover"
    >
      <template v-slot:placeholder>
        <div class="d-flex align-center justify-center fill-height">
          <v-progress-circular indeterminate color="grey-lighten-5"></v-progress-circular>
        </div>
      </template>
    </v-img>
    <v-card-title class="text-truncate">{{ book.name }}</v-card-title>
    <v-card-subtitle>{{ book.author }}</v-card-subtitle>
    <v-card-actions>
      <v-btn variant="text" color="primary" @click="$emit('view', book)">查看</v-btn>
      <v-btn variant="text" color="primary" @click="$emit('edit', book)">编辑</v-btn>
      <v-spacer></v-spacer>
      <v-btn icon="mdi-delete" variant="text" color="error" @click="$emit('delete', book)"></v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import type { Book } from '@/types'

defineProps<{
  book: Book
  loading?: boolean
}>()

defineEmits<{
  view: [book: Book]
  edit: [book: Book]
  delete: [book: Book]
}>()
</script>

<style scoped>
.book-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.book-cover {
  object-fit: cover;
}
</style>

