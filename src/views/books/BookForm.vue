<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <v-card>
          <v-card-title>
            <span class="text-h5">{{ isEdit ? '编辑图书' : '添加图书' }}</span>
            <v-spacer></v-spacer>
            <v-btn variant="text" @click="router.back()">返回</v-btn>
          </v-card-title>
          <v-divider></v-divider>
          <v-card-text>
            <v-form ref="form" v-model="valid" lazy-validation>
              <v-text-field
                v-model="formData.name"
                label="书名"
                :rules="nameRules"
                required
                prepend-inner-icon="mdi-book"
              ></v-text-field>
              <v-text-field
                v-model="formData.author"
                label="作者"
                :rules="authorRules"
                required
                prepend-inner-icon="mdi-account"
              ></v-text-field>
              <v-textarea
                v-model="formData.description"
                label="描述"
                rows="4"
                prepend-inner-icon="mdi-text"
              ></v-textarea>
              <v-file-input
                v-model="coverImageFile"
                label="封面图片"
                accept="image/*"
                prepend-inner-icon="mdi-image"
                show-size
                @change="handleCoverChange"
              ></v-file-input>
              <v-img
                v-if="coverPreview"
                :src="coverPreview"
                max-height="200"
                max-width="200"
                class="mb-4"
              ></v-img>
              <v-file-input
                v-model="bookFile"
                label="图书文件"
                accept=".pdf,.epub,.txt,.doc,.docx"
                prepend-inner-icon="mdi-file-document"
                show-size
              ></v-file-input>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn variant="text" @click="router.back()">取消</v-btn>
            <v-btn color="primary" :loading="loading" @click="handleSubmit">保存</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useBooksStore } from '@/store/books'
import { useSnackbar } from '@/composables/useSnackbar'

const route = useRoute()
const router = useRouter()
const booksStore = useBooksStore()
const { showSnackbar } = useSnackbar()

const form = ref()
const valid = ref(false)
const loading = ref(false)
const coverImageFile = ref<File[]>([])
const bookFile = ref<File[]>([])
const coverPreview = ref<string>('')

const isEdit = computed(() => !!route.params.id)

const formData = ref({
  name: '',
  author: '',
  description: '',
})

const nameRules = [
  (v: string) => !!v || '请输入书名',
]

const authorRules = [
  (v: string) => !!v || '请输入作者',
]

const handleCoverChange = () => {
  if (coverImageFile.value && coverImageFile.value.length > 0) {
    const file = coverImageFile.value[0]
    const reader = new FileReader()
    reader.onload = (e) => {
      coverPreview.value = e.target?.result as string
    }
    reader.readAsDataURL(file as Blob)
  } else {
    coverPreview.value = ''
  }
}

const handleSubmit = async () => {
  const { valid: formValid } = await form.value.validate()
  if (!formValid) return

  loading.value = true
  try {
    const formDataToSend = new FormData()
    formDataToSend.append('name', formData.value.name)
    formDataToSend.append('author', formData.value.author)
    formDataToSend.append('description', formData.value.description || '')
    
    if (coverImageFile.value && coverImageFile.value.length > 0) {
      formDataToSend.append('coverImage', coverImageFile.value[0] as Blob)
    }
    
    if (bookFile.value && bookFile.value.length > 0) {
      formDataToSend.append('bookFile', bookFile.value[0] as Blob)
    }

    let result
    if (isEdit.value) {
      result = await booksStore.updateBook(route.params.id as string, formDataToSend)
    } else {
      result = await booksStore.addBook(formDataToSend)
    }

    if (result.success) {
      showSnackbar(isEdit.value ? '更新成功' : '添加成功', 'success')
      router.push('/books')
    } else {
      showSnackbar(result.message || '操作失败', 'error')
    }
  } catch (error) {
    showSnackbar('操作失败，请重试', 'error')
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  if (isEdit.value) {
    await booksStore.fetchBookById(route.params.id as string)
    if (booksStore.currentBook) {
      formData.value = {
        name: booksStore.currentBook.name,
        author: booksStore.currentBook.author,
        description: booksStore.currentBook.description || '',
      }
      if (booksStore.currentBook.coverImage) {
        coverPreview.value = booksStore.currentBook.coverImage
      }
    }
  }
})
</script>

