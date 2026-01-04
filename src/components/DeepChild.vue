<template>
  <div>
    <p>현재 테마: {{ theme }}</p>
    <button @click="toggleTheme">테마 변경</button>
  </div>
</template>

<script setup>
import { inject } from 'vue'

// 🔑 App에서 제공한 값 받기
const theme = inject('theme')

function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}
</script>
