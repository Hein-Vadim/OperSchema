<script setup lang="ts">
const props = defineProps<{
    id: string
    x: number
    y: number
    isActive: boolean
    alter: boolean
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
        class="schina"
        :stroke="isActive ? '#0f0' : '#f00'"
        @click="toggle"
    >
    <template v-if="props.alter">
        <line :x1="x - 100" :y1="y" :x2="x - 100" :y2="y - 22" />
        <circle :cx="x - 100" :cy="y + 3" r="1" />
        <circle :cx="x - 175" :cy="y + 3" r="1" />
    </template>
    <template v-else>
        <line :x1="x" :y1="y" :x2="x" :y2="y - 22" />
        <circle :cx="x" :cy="y + 3" r="1" />
        <circle :cx="x + 75" :cy="y + 3" r="1" />
    </template>
        <rect
            class="schina"
            width="247" height="7"
            :x="x - 174" :y="y"
        />

        <circle :cx="x + 50" :cy="y + 3" r="1" />
        <line :x1="x + 50" :y1="y" :x2="x + 50" :y2="y + 28" />

        <circle :cx="x - 50" :cy="y + 3" r="1" />
        <line :x1="x - 50" :y1="y" :x2="x - 50" :y2="y + 28" />

        <circle :cx="x - 150" :cy="y + 3" r="1" />
        <line :x1="x - 150" :y1="y" :x2="x - 150" :y2="y + 28" />

        <title>{{ id }} — {{ isActive ? 'Включен' : 'Отключен' }}</title>
    </g>
</template>
