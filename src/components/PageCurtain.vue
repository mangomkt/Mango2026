<script setup>
import { curtain } from '../utils/motion'
</script>

<template>
  <div class="curtain" :data-state="curtain.state" aria-hidden="true">
    <span class="panel p1" />
    <span class="panel p2" />
    <span class="panel p3" />
    <img src="/logo.png" alt="" class="curtain-logo" />
  </div>
</template>
