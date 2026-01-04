// src/stores/counter.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)

  function increase() {
    count.value++
  }

  function increaseBy(amount) {
    count.value += amount
  }

  return { count, doubleCount, increase, increaseBy }
})
