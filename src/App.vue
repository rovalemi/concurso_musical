<script setup>
import { RouterView } from 'vue-router'

import Navbar from './components/Navbar.vue'
</script>

<template>
  <div id="app">
    <Navbar />

    <main>
      <RouterView />
    </main>
  </div>
</template>

<style scoped></style>
