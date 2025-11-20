<script setup lang="ts">
import { computed } from 'vue'

// Явно получаем и типизируем пропсы
const props = defineProps<{
  id: string
  x: number
  y: number
  orientation: 'vertical' | 'horizontal' | 'horizontal-alt'
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const toggle = () => {
  emit('update:modelValue', !props.modelValue)
}

// Только для подвижного контакта
const getTransformOrigin = computed(() => {
    if (props.orientation === 'vertical') {
        return `${props.x + 20}px ${props.y + 68}px` // точка вращения
    } else if (props.orientation === 'horizontal') {
        return `${props.x + 38}px ${props.y + 20}px`
    } else{
        return `${props.x + 70}px ${props.y + 20}px`
    }
})
</script>

<template>
  <g
    :id="id"
    class="disconnector"
    :stroke="modelValue ? '#0f0' : '#f00'"
    @click="toggle"
  >
    <!-- Вертикальный разъединитель -->
    <template v-if="orientation === 'vertical'">
        <rect
            :x="x"
            :y="y - 10"
            width="40" height="100"
            rx="25" ry="25"
            fill="transparent" stroke="none"
        />
      <!-- Неподвижные части -->
      <line :x1="x + 20" :y1="y" :x2="x + 20" :y2="y + 32" />
      <line :x1="x + 13" :y1="y + 32" :x2="x + 27" :y2="y + 32" />
      <line :x1="x + 20" :y1="y + 68" :x2="x + 20" :y2="y + 100" />

      <!-- Подвижный контакт (вращается) -->
      <line
        :x1="x + 20"
        :y1="y + 32"
        :x2="x + 20"
        :y2="y + 68"
        class="disconnector_active"
        :class="{ rotated: !modelValue }"
        :style="{ transformOrigin: getTransformOrigin }"
      />
    </template>

    <!-- Горизонтальный разъединитель -->
    <template v-else-if="orientation === 'horizontal'">
        <rect
            :x="x" :y="y"
            width="100" height="40"
            rx="25" ry="25"
            fill="transparent" stroke="none"
        />
      <line :x1="x - 2" :y1="y + 20" :x2="x + 38" :y2="y + 20" />
      <line :x1="x + 76" :y1="y + 13" :x2="x + 76" :y2="y + 27" />
      <line :x1="x + 76" :y1="y + 20" :x2="x + 108" :y2="y + 20" />

      <!-- Подвижный контакт -->
      <line
        :x1="x + 38" :y1="y + 20" :x2="x + 76" :y2="y + 20"
        class="disconnector_active"
        :class="{ rotated: !modelValue }"
        :style="{ transformOrigin: getTransformOrigin }"
      />
    </template>

    <!-- Горизонтальный разъединитель альтернативный -->
    <template v-else>
      <rect
          :x="x" :y="y"
          width="100" height="40"
          rx="25" ry="25"
          fill="transparent" stroke="none"
      />
      <line :x1="x" :y1="y + 20" :x2="x + 32" :y2="y + 20" />
      <line :x1="x + 32" :y1="y + 13" :x2="x + 32" :y2="y + 27" />
      <line :x1="x + 70" :y1="y + 20" :x2="x + 110" :y2="y + 20" />
      <line :x1="x + 110" :y1="y + 20" :x2="x + 137" :y2="y + 20" />

      <!-- Подвижный контакт -->
      <line
          :x1="x + 32" :y1="y + 20" :x2="x + 70" :y2="y + 20"
          class="disconnector_active_alt"
          :class="{ rotated: !modelValue }"
          :style="{ transformOrigin: getTransformOrigin }"
      />
      </template>

    <title>{{ id }} — {{ modelValue ? 'Включен' : 'Отключен' }}</title>
  </g>
</template>

<style scoped>
.disconnector {
  cursor: pointer;
}

.disconnector_active,
.disconnector_active_alt{
  transition: transform 0.3s ease-in-out;
}

.disconnector_active.rotated {
  transform: rotate(-30deg);
}

.disconnector_active_alt.rotated {
    transform: rotate(30deg);
}
</style>
