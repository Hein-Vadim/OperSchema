<script setup lang="ts">
import { ref, onMounted, watch, computed } from 'vue';
import { useAppearance } from '@/composables/useAppearance';
import ContentSchema from './ContentSchema.vue';
import ZoomSlider from './ZoomSlider.vue';

// Смена цвета линий в зависимости от темы
const svgElement = ref<SVGSVGElement | null>(null);
const { appearance } = useAppearance();

const isDark = computed(() => appearance.value === 'dark');
const dotColor = computed(() => isDark.value ? '#999' : '#ccc');

onMounted(() => {
    updateSvgColors(appearance.value);
});

watch(appearance, (value) => {
    updateSvgColors(value);
});

function updateSvgColors(theme: string) {
    if (!svgElement.value) return;

    const isDark = theme === 'dark';
    const color = isDark ? '#898989' : '#000000';

    // Пример: изменение цвета линий
    const lines = svgElement.value.querySelectorAll('g');
    lines.forEach((line) => {
        line.setAttribute('stroke', color);
    });
}

// Для бесконечного холста
const offset = ref({ x: 0, y: 0 });
const scale = ref(1);
const isDragging = ref(false);
const lastX = ref(0);
const lastY = ref(0);

function startDrag(e: Event) {
    if (e instanceof MouseEvent) {
        isDragging.value = true;
        lastX.value = e.clientX;
        lastY.value = e.clientY;
    }
}

function stopDrag() {
    isDragging.value = false;
}

function drag(e: Event) {
    if (!isDragging.value || !(e instanceof MouseEvent)) return;

    const dx = e.clientX - lastX.value;
    const dy = e.clientY - lastY.value;

    offset.value.x += dx;
    offset.value.y += dy;

    lastX.value = e.clientX;
    lastY.value = e.clientY;
}

// Центрирование контента и камеры на холсте
function getSVGContentBBox() {
    const content = svgElement.value?.querySelector('g');
    if (!content) return { x: 0, y: 0, width: 0, height: 0 };

    const bbox = content.getBBox();
    return {
        x: bbox.x + bbox.width/2,
        y: bbox.y - bbox.height/2,
        width: bbox.width,
        height: bbox.height,
    };
}

function centerOnContent() {
    if (!svgElement.value) return;

    const svgWidth = 2000;
    const svgHeight = 2000;

    const contentBBox = getSVGContentBBox();

    // Центр SVG
    const svgCenterX = svgWidth / 2;
    const svgCenterY = svgHeight / 2;

    // Центр содержимого
    const contentCenterX = contentBBox.x + contentBBox.width;
    const contentCenterY = contentBBox.y + contentBBox.height;

    // Смещение, чтобы выровнять центр содержимого под центр SVG
    const dx = (svgCenterX - contentCenterX) * scale.value;
    const dy = (svgCenterY - contentCenterY) * scale.value;

    offset.value = {
        x: -dx,
        y: -dy,
    };
}

onMounted(() => {
    updateSvgColors(appearance.value);
    centerOnContent();
});

watch([appearance, () => getSVGContentBBox()], () => {
    updateSvgColors(appearance.value);
    centerOnContent();
});

// Масштабирование с ползунком
const minScale = 0.2;
const maxScale = 1.8;

// Масштабирование
const zoomStartX = ref(0);
const zoomStartY = ref(0);

function zoom(e: WheelEvent) {
    const zoomFactor = 0.1;
    const direction = Math.sign(e.deltaY);

    // Сохраняем текущую позицию мыши
    zoomStartX.value = e.clientX;
    zoomStartY.value = e.clientY;

    const newScale = scale.value - direction * zoomFactor;

    if (newScale < minScale || newScale > maxScale) return;

    // Получаем размеры контейнера и SVG
    const container = e.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();

    // Координаты мыши относительно контейнера
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Рассчитываем новое смещение
    const dx = (mouseX / rect.width) * window.innerWidth * (scale.value - newScale);
    const dy = (mouseY / rect.height) * window.innerHeight * (scale.value - newScale);

    offset.value.x += dx;
    offset.value.y += dy;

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
            @wheel.prevent="zoom"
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
            >
                <svg
                    width="2000" height="2000"
                    viewBox="0 0 2000 2000"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    ref="svgElement"
                >
                    <defs>
                        <pattern id="dot-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                            <circle cx="10" cy="10" r="1" :fill="dotColor" opacity="0.4" />
                        </pattern>
                    </defs>
                    <ContentSchema />

                    <!-- Фон с точками -->
                    <rect
                        x="0" y="0"
                        width="2000"
                        height="2000"
                        rx="25" ry="25"
                        fill="url(#dot-pattern)"
                        class="pointer-events-none"
                    />
                </svg>
            </div>
        </div>
        <ZoomSlider
            :scale="scale"
            @update:scale="(newScale: number) => scale = newScale"
        />
    </div>
</template>
