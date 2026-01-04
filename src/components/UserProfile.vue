// ./components/UserProfile.vue
<script setup>
const user = await fetch('https://jsonplaceholder.typicode.com/users/1').then((res) => res.json())
</script>

<template>
  <div class="card">
    <h3>{{ user.name }}</h3>
    <p>{{ user.email }}</p>
  </div>
</template>
