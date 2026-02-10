<script setup lang="ts">
const props = defineProps<{
    id: string
    x: number
    y: number
    isActive: boolean
    orientation: 'vertical' | 'horizontal'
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
<template v-if="orientation === 'horizontal'">
    <line :x1="x" :y1="y" :x2="x + 6" :y2="y"/>
    <line :x1="x + 6" :y1="y" :x2="x + 15" :y2="y + 12" stroke-linecap="round"/>
    <line :x1="x + 6" :y1="y" :x2="x + 15" :y2="y - 12" stroke-linecap="round"/>
    <line :x1="x + 14" :y1="y" :x2="x + 28" :y2="y" />
    <line :x1="x + 14" :y1="y" :x2="x + 23" :y2="y + 12" stroke-linecap="round"/>
    <line :x1="x + 14" :y1="y" :x2="x + 23" :y2="y - 12" stroke-linecap="round"/>
    <rect
        :x="x + 28"
        :y="y - 22"
        width="44"
        height="44"
        fill="transparent"
    />
    <line
        :x1="x + 50"
        :y1="y - 13"
        :x2="x + 50"
        :y2="y + 13"
        class="breaker_on"
        :class="{ rotated: isActive }"
        :style="{ transformOrigin: `${props.x + 50}px ${props.y}px` }"
    />
    <line :x1="x+ 73" :y1="y" :x2="x+ 87" :y2="y"/>
    <line :x1="x + 87" :y1="y" :x2="x + 78" :y2="y + 12" stroke-linecap="round"/>
    <line :x1="x + 87" :y1="y" :x2="x + 78" :y2="y - 12" stroke-linecap="round"/>

    <line :x1="x + 94" :y1="y" :x2="x + 100" :y2="y"/>
    <line :x1="x + 94" :y1="y" :x2="x + 85" :y2="y + 12" stroke-linecap="round"/>
    <line :x1="x + 94" :y1="y" :x2="x + 85" :y2="y - 12" stroke-linecap="round"/>
</template>
<template v-else>
    <line :x1="x" :y1="y" :x2="x" :y2="y + 8"/>
    <line :x1="x" :y1="y + 6" :x2="x + 12" :y2="y + 15" stroke-linecap="round"/>
    <line :x1="x" :y1="y + 6" :x2="x - 12" :y2="y + 15" stroke-linecap="round"/>

    <line :x1="x" :y1="y + 14" :x2="x" :y2="y + 28"/>
    <line :x1="x" :y1="y + 14" :x2="x + 12" :y2="y + 23" stroke-linecap="round"/>
    <line :x1="x" :y1="y + 14" :x2="x - 12" :y2="y + 23" stroke-linecap="round"/>
    <rect
        :x="x - 22"
        :y="y + 28"
        width="44"
        height="44"
        fill="transparent"
    />
    <line
        :x1="x - 13"
        :y1="y + 50"
        :x2="x + 13"
        :y2="y + 50"
        class="breaker_on"
        :class="{ rotated: isActive }"
        :style="{ transformOrigin: `${props.x}px ${props.y + 50}px` }"
    />
    <line :x1="x" :y1="y + 73" :x2="x" :y2="y + 87"/>
    <line :x1="x" :y1="y + 87" :x2="x + 12" :y2="y + 78" stroke-linecap="round"/>
    <line :x1="x" :y1="y + 87" :x2="x - 12" :y2="y + 78" stroke-linecap="round"/>
    <line :x1="x" :y1="y + 94" :x2="x" :y2="y + 100"/>
    <line :x1="x" :y1="y + 94" :x2="x + 12" :y2="y + 85" stroke-linecap="round"/>
    <line :x1="x" :y1="y + 94" :x2="x - 12" :y2="y + 85" stroke-linecap="round"/>
</template>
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
