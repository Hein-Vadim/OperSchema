<script setup lang="ts">
const props = defineProps<{
  id: string
  x: number
  y: number
  isActive: boolean
}>()

const emit = defineEmits<{
  'update:isActive': [value: boolean]
}>()

const toggle = () => {
  emit('update:isActive', !props.isActive)
}
</script>

<template>
  <g
    :id="id"
    class="breaker"
    :stroke="isActive ? '#0f0' : '#f00'"
    @click="toggle"
  >
    <!-- Хитбокс для удобного клика -->
    <rect
      :x="x - 2"
      :y="y - 2"
      width="44"
      height="44"
      fill="transparent"
    />

    <!-- Подвижной контакт -->
    <line
      :x1="x + 7"
      :y1="y + 20"
      :x2="x + 33"
      :y2="y + 20"
      class="breaker_on"
      :class="{ rotated: isActive }"
      :style="{ transformOrigin: `${props.x + 20}px ${props.y + 20}px` }"
    />
    <title>{{ id }} — {{ isActive ? 'Включен' : 'Отключен' }}</title>
  </g>
</template>

<style scoped>
.breaker {
  cursor: pointer;
}

.breaker_on {
  transition: transform 0.15s ease-in-out;
}

.breaker_on.rotated {
  transform: rotate(90deg);
}
</style>
