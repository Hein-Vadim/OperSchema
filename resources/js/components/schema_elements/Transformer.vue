<script setup lang="ts">
defineProps<{
  id: string
  x: number
  y: number
}>()
</script>

<template>
  <g :id="id" class="transformer color-schema" >
    <circle :cx="x" :cy="y" r="29" fill="none" />
    <circle :cx="x" :cy="y + 40" r="29" fill="none" />
    <line :x1="x" :y1="y + 70" :x2="x" :y2="y + 77" />
  </g>
</template>
