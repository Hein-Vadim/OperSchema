<script setup lang="ts">
    import { ref } from 'vue';

    const centerX = ref(1000);
    const centerY = ref(1000);
</script>

<template>
    <g id="QS" class="disconnector" :transform="`translate(${centerX}, ${centerY})`">
        <rect x="54" y="24" width="40" height="140" rx="25" ry="25" fill="transparent" stroke="none"/>
        <line x1="74" y1="24" x2="74" y2="56" />
        <line x1="67" y1="56" x2="81" y2="56" />
        <line x1="74" y1="92" x2="74" y2="124" />
        <line x1="74" y1="92" x2="74" y2="55"
              class="disconnector_active"
              transform="rotate(-25 74 92)"/>
    </g>
</template>

<style scoped>

</style>
