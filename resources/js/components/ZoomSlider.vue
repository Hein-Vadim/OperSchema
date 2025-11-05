<script setup lang="ts">
import { computed, ref } from 'vue';

// Определяем типы
interface Props {
    scale: number;
    minScale?: number;
    maxScale?: number;
}

interface Emits {
    'update:scale': [value: number];
}

const props = withDefaults(defineProps<Props>(), {
    minScale: 0.2,
    maxScale: 1.8,
});

const emit = defineEmits<Emits>();

// Вычисляем процент масштаба
const zoomPercentage = computed(() => {
    return Math.round(
        (props.scale - props.minScale) / (props.maxScale - props.minScale) * 100
    );
});

// Устанавливаем новый масштаб
function setScale(value: number) {
    const percent = parseFloat(value.toString());
    const scaleRange = props.maxScale - props.minScale;
    const newScale = props.minScale + (percent / 100) * scaleRange;

    if (newScale < props.minScale || newScale > props.maxScale) return;

    emit('update:scale', newScale);
}

// Управление ползунком
const isDraggingSlider = ref(false);

function handleSliderClick(e: MouseEvent) {
    const slider = e.currentTarget as HTMLElement;
    const rect = slider.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percent = (clickX / rect.width) * 100;
    setScale(percent);
}

function startDragSlider(e: MouseEvent) {
    isDraggingSlider.value = true;
    handleSliderClick(e);
}

function stopDragSlider() {
    isDraggingSlider.value = false;
}

function dragSlider(e: MouseEvent) {
    if (!isDraggingSlider.value) return;
    handleSliderClick(e);
}
</script>

<template>
    <div class="absolute bottom-6 right-8 flex flex-col items-end z-10">
        <span class="text-sm font-medium mb-1 no-select">{{ zoomPercentage }}%</span>
        <div
            class="w-32 h-2 bg-gray-200 rounded-full overflow-hidden relative cursor-pointer dark:bg-gray-700"
            @mousedown="startDragSlider"
            @mouseup="stopDragSlider"
            @mouseleave="stopDragSlider"
            @mousemove="dragSlider"
        >
            <div
                class="h-full bg-black dark:bg-white rounded-full transition-all duration-150"
                :style="{ width: `${zoomPercentage}%` }"
            ></div>
        </div>
    </div>
</template>
