<script setup lang="ts">
import Schema9 from '@/components/Schemes/Schema9.vue';
import { useAppearance } from '@/composables/useAppearance';
import { useScaleCanvas } from '@/composables/useScaleCanvas';
import { CANVAS_HEIGHT, CANVAS_WIDTH } from '@/constants';
import { computed, onMounted, ref } from 'vue';
import Schema4H from './Schemes/Schema4H.vue';
import ZoomSlider from './ZoomSlider.vue';

const svgElement = ref<SVGSVGElement | null>(null);

const {
    offset,
    scale,
    cx,
    cy,
    drag,
    startDrag,
    stopDrag,
    zoom,
    centerOnContent,
} = useScaleCanvas();
const { appearance } = useAppearance();
const isDark = computed(() => appearance.value === 'dark');
const dotColor = computed(() => (isDark.value ? '#999' : '#ccc'));

onMounted(() => {
    centerOnContent(svgElement.value);
});

/* watch(() => getSVGContentBBox(), () => {
    centerOnContent();
}); */
</script>

<template>
    <div
        class="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4"
    >
        <div
            class="relative flex flex-1 items-center justify-center rounded-xl border border-sidebar-border/70 p-5 dark:border-sidebar-border"
            @mousedown="startDrag"
            @mouseup="stopDrag"
            @mouseleave="stopDrag"
            @mousemove="drag"
            @touchstart="startDrag"
            @touchend="stopDrag"
            @touchcancel="stopDrag"
            @touchmove="drag"
            @wheel.prevent="zoom"
            @touchmove.prevent.passive="zoom"
            style="overflow: hidden; width: 100%; height: 100%"
        >
            <div
                class="absolute top-0 left-0"
                :style="{
                    transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
                    transformOrigin: '0 0',
                    touchAction: 'none',
                }"
                @mousedown="startDrag"
                @mouseup="stopDrag"
                @mouseleave="stopDrag"
                @mousemove="drag"
                @touchstart="startDrag"
                @touchend="stopDrag"
                @touchcancel="stopDrag"
                @touchmove="drag"
            >
                <svg
                    :width="CANVAS_WIDTH"
                    :height="CANVAS_HEIGHT"
                    :viewBox="`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    ref="svgElement"
                >
                    <defs>
                        <!-- Сетка 50x50 -->
                        <pattern
                            id="grid"
                            x="0"
                            y="0"
                            width="50"
                            height="50"
                            patternUnits="userSpaceOnUse"
                        >
                            <path
                                d="M 50 0 L 0 0 0 50"
                                :stroke="dotColor"
                                stroke-width="0.5"
                                opacity="0.3"
                            />
                        </pattern>

                        <pattern
                            id="dot-pattern"
                            x="-1"
                            y="-1"
                            width="50"
                            height="50"
                            patternUnits="userSpaceOnUse"
                        >
                            <circle
                                cx="1"
                                cy="1"
                                r="1"
                                :fill="dotColor"
                                opacity="0.5"
                            />
                        </pattern>
                    </defs>
                    <g
                        :transform="`translate(${cx}, ${cy})`"
                        stroke-width="2.8"
                    >
                        <Schema4H />
                        <Schema9 />
                    </g>
                    <rect
                        x="0"
                        y="0"
                        :width="CANVAS_WIDTH"
                        :height="CANVAS_HEIGHT"
                        fill="url(#grid)"
                        class="pointer-events-none"
                    />
                    <rect
                        x="0"
                        y="0"
                        :width="CANVAS_WIDTH"
                        :height="CANVAS_HEIGHT"
                        rx="25"
                        ry="25"
                        fill="url(#dot-pattern)"
                        class="pointer-events-none"
                    />
                </svg>
            </div>
        </div>
        <ZoomSlider v-model:scale="scale" />
    </div>
</template>
