<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue';
import { useAppearance } from '@/composables/useAppearance';
import {
    CANVAS_WIDTH,
    CANVAS_HEIGHT,
    MAX_SCALE,
    MIN_SCALE,
    WIDTH_4H_SCHEMA,
    HEIGHT_4H_SCHEMA
} from '@/composables/constants';
import Schema4H from './Schemes/Schema4H.vue';
import ZoomSlider from './ZoomSlider.vue';
import OneSectionSystemSchin from '@/components/Schemes/OneSectionSystemSchin.vue';

const svgElement = ref<SVGSVGElement | null>(null);
// Смена цвета линий в зависимости от темы
const { appearance } = useAppearance();
const isDark = computed(() => appearance.value === 'dark');
const dotColor = computed(() => (isDark.value ? '#999' : '#ccc'));

// Для бесконечного холста
const offset = ref({ x: 0, y: 0 });
const scale = ref(1);
const isDragging = ref(false);
const lastX = ref(0);
const lastY = ref(0);
let lastDistance = 0; // Для pinch-zoom

// Автоматический центр на основе размеров схемы
const viewBoxWidth = CANVAS_WIDTH;
const viewBoxHeight = CANVAS_HEIGHT;

// Вычисляем координаты для центрирования
const cx = computed(() => viewBoxWidth / 2 - WIDTH_4H_SCHEMA / 2);
const cy = computed(() => viewBoxHeight / 2 - HEIGHT_4H_SCHEMA / 2);

function getEventClientX(e: Event): number {
    if (e instanceof MouseEvent) return e.clientX;
    if (e instanceof TouchEvent) return e.touches[0]?.clientX || 0;
    return 0;
}

function getEventClientY(e: Event): number {
    if (e instanceof MouseEvent) return e.clientY;
    if (e instanceof TouchEvent) return e.touches[0]?.clientY || 0;
    return 0;
}

function startDrag(e: Event) {
    // Если два пальца — не начинать перетаскивание (это zoom)
    if (e instanceof TouchEvent && e.touches.length > 1) {
        isDragging.value = false;
        return;
    }

    const clientX = getEventClientX(e);
    const clientY = getEventClientY(e);

    isDragging.value = true;
    lastX.value = clientX;
    lastY.value = clientY;
}

function stopDrag() {
    isDragging.value = false;
}

function drag(e: Event) {
    if (!isDragging.value) return;

    const clientX = getEventClientX(e);
    const clientY = getEventClientY(e);

    const dx = clientX - lastX.value;
    const dy = clientY - lastY.value;

    offset.value.x += dx;
    offset.value.y += dy;

    lastX.value = clientX;
    lastY.value = clientY;

    if (e instanceof TouchEvent) {
        e.preventDefault();
    }
}

// Центрирование контента
function getSVGContentBBox() {
    const content = svgElement.value?.querySelector('g');
    if (!content) return { x: 0, y: 0, width: 0, height: 0 };

    const bbox = content.getBBox();
    return {
        x: bbox.x + bbox.width / 2,
        y: bbox.y - bbox.height / 2,
        width: bbox.width,
        height: bbox.height,
    };
}

function centerOnContent() {
    if (!svgElement.value) return;

    const contentBBox = getSVGContentBBox();

    const svgCenterX = CANVAS_WIDTH / 2;
    const svgCenterY = CANVAS_HEIGHT / 2;
    const contentCenterX = contentBBox.x + contentBBox.width;
    const contentCenterY = contentBBox.y + contentBBox.height;

    const dx = (svgCenterX - contentCenterX) * scale.value;
    const dy = (svgCenterY - contentCenterY) * scale.value;

    offset.value = { x: -dx, y: -dy };
}

onMounted(() => {
    centerOnContent();
});

watch(() => getSVGContentBBox(), () => {
    centerOnContent();
});

// Масштабирование (колесо мыши + pinch-to-zoom)
const minScale = MIN_SCALE;
const maxScale = MAX_SCALE;

function zoom(e: WheelEvent | TouchEvent) {
    let deltaY = 0;
    let centerX = 0;
    let centerY = 0;
    let isPinch = false;

    if (e instanceof WheelEvent) {
        deltaY = e.deltaY;
        centerX = e.clientX;
        centerY = e.clientY;
    } else if (e instanceof TouchEvent) {
        if (e.touches.length === 2) {
            const touch1 = e.touches[0];
            const touch2 = e.touches[1];
            const dx = touch1.clientX - touch2.clientX;
            const dy = touch1.clientY - touch2.clientY;
            const distance = Math.hypot(dx, dy);

            if (lastDistance > 0) {
                deltaY = lastDistance - distance; // Отрицательный = zoom in
                centerX = (touch1.clientX + touch2.clientX) / 2;
                centerY = (touch1.clientY + touch2.clientY) / 2;
                isPinch = true;
            }
            lastDistance = distance;
            e.preventDefault(); // Блокируем нативный zoom
            return;
        } else {
            lastDistance = 0; // Сброс при одном пальце
        }
    } else {
        return;
    }

    const zoomFactor = isPinch ? 0.05 : 0.2;
    const direction = Math.sign(deltaY);
    const newScale = Math.max(minScale, Math.min(maxScale, scale.value - direction * zoomFactor));

    if (Math.abs(newScale - scale.value) < 0.001) return;

    const container = e.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();

    const mouseX = centerX - rect.left;
    const mouseY = centerY - rect.top;

    const prevScale = scale.value;
    const currentOffsetX = offset.value.x;
    const currentOffsetY = offset.value.y;

    const pointX = (mouseX - currentOffsetX) / prevScale;
    const pointY = (mouseY - currentOffsetY) / prevScale;

    const newOffsetX = mouseX - pointX * newScale;
    const newOffsetY = mouseY - pointY * newScale;

    offset.value = { x: newOffsetX, y: newOffsetY };
    scale.value = newScale;
}
</script>

<template>
    <div class="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
        <div
            class="relative flex items-center justify-center flex-1 rounded-xl border border-sidebar-border/70 dark:border-sidebar-border p-5"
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
                    :viewBox="`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`" fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    ref="svgElement"
                >
                    <defs>
                        <!-- Сетка 50x50 -->
                        <pattern id="grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                            <path
                                d="M 50 0 L 0 0 0 50"
                                :stroke="dotColor"
                                stroke-width="0.5"
                                opacity="0.3"
                            />
                        </pattern>

                        <pattern id="dot-pattern" x="-1" y="-1"
                                 width="50" height="50" patternUnits="userSpaceOnUse">
                            <circle cx="1" cy="1" r="1" :fill="dotColor" opacity="0.5" />
                        </pattern>
                    </defs>
                    <g :transform="`translate(${cx}, ${cy})`" stroke-width="3"  >
                        <Schema4H />
                    </g>
                    <g :transform="`translate(${cx - 100}, ${cy + 450})`" stroke-width="3"  >
                        <OneSectionSystemSchin />
                    </g>

                    <rect x="0" y="0" :width="CANVAS_WIDTH" :height="CANVAS_HEIGHT" fill="url(#grid)"
                          class="pointer-events-none" />
                    <rect x="0" y="0" :width="CANVAS_WIDTH" :height="CANVAS_HEIGHT" rx="25" ry="25" fill="url(#dot-pattern)"
                          class="pointer-events-none"
                    />
                </svg>
            </div>
        </div>
        <ZoomSlider v-model:scale="scale" />
    </div>
</template>
