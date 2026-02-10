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
    class="load"
    :stroke="isActive ? '#0f0' : '#f00'"
    :fill="isActive ? '#0f0' : '#f00'"
    @click="toggle"
>
    <line :x1="x" :y1="y" :x2="x" :y2="y + 95" />
    <polygon
        :points="`${-10 + x},${y + 70}
                    ${0 + x},${y + 97}
                    ${10 + x},${y + 70}`"
    />

    <title>{{ id }} — {{ isActive ? 'Включен' : 'Отключен' }}</title>
</g>
</template>
