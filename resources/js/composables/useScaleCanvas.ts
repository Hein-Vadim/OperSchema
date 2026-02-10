import { CANVAS_HEIGHT, CANVAS_WIDTH, HEIGHT_4H_SCHEMA, MAX_SCALE, MIN_SCALE, WIDTH_4H_SCHEMA } from '@/constants'
import { computed, ref } from 'vue'

export function useScaleCanvas() {
  const offset = ref({ x: 0, y: 0 })
  const scale = ref(1)
  const isDragging = ref(false)
  const lastX = ref(0)
  const lastY = ref(0)
  let lastDistance = 0 // Для pinch-to-zoom

  // Вычисляем центр для схемы 4H
const viewBoxWidth = CANVAS_WIDTH;
const viewBoxHeight = CANVAS_HEIGHT;

// Вычисляем координаты для центрирования
const cx = computed(() => viewBoxWidth / 2 - WIDTH_4H_SCHEMA / 2);
const cy = computed(() => viewBoxHeight / 2 - HEIGHT_4H_SCHEMA / 2);

  function getEventClientX(e: Event): number {
    if (e instanceof MouseEvent) return e.clientX
    if (e instanceof TouchEvent) return e.touches[0]?.clientX || 0
    return 0
  }

  function getEventClientY(e: Event): number {
    if (e instanceof MouseEvent) return e.clientY
    if (e instanceof TouchEvent) return e.touches[0]?.clientY || 0
    return 0
  }

  function startDrag(e: Event) {
    if (e instanceof TouchEvent && e.touches.length > 1) {
      isDragging.value = false
      return
    }

    const clientX = getEventClientX(e)
    const clientY = getEventClientY(e)

    isDragging.value = true
    lastX.value = clientX
    lastY.value = clientY
  }

  function stopDrag() {
    isDragging.value = false
  }

  function drag(e: Event) {
    if (!isDragging.value) return

    const clientX = getEventClientX(e)
    const clientY = getEventClientY(e)

    const dx = clientX - lastX.value
    const dy = clientY - lastY.value

    offset.value.x += dx
    offset.value.y += dy

    lastX.value = clientX
    lastY.value = clientY

    if (e instanceof TouchEvent) {
      e.preventDefault()
    }
  }

  function getSVGContentBBox(svgElement: SVGSVGElement | null) {
    const content = svgElement?.querySelector('g')
    if (!content) return { x: 0, y: 0, width: 0, height: 0 }

    const bbox = content.getBBox()
    return {
      x: bbox.x,
      y: bbox.y,
      width: bbox.width,
      height: bbox.height,
    }
  }

  function centerOnContent(svgElement: SVGSVGElement | null) {
    if (!svgElement) return

    const contentBBox = getSVGContentBBox(svgElement)
    const svgRect = svgElement.getBoundingClientRect()

    const svgCenterX = svgRect.width / 2
    const svgCenterY = svgRect.height / 2

    const contentCenterX = contentBBox.x + contentBBox.width / 2
    const contentCenterY = contentBBox.y + contentBBox.height / 2

    const dx = (svgCenterX - contentCenterX) * scale.value
    const dy = (svgCenterY - contentCenterY) * scale.value

    offset.value = { x: -dx, y: -dy }
  }

  function zoom(e: WheelEvent | TouchEvent) {
    let deltaY = 0
    let centerX = 0
    let centerY = 0
    let isPinch = false

    if (e instanceof WheelEvent) {
      deltaY = e.deltaY
      centerX = e.clientX
      centerY = e.clientY
    } else if (e instanceof TouchEvent) {
      if (e.touches.length === 2) {
        const touch1 = e.touches[0]
        const touch2 = e.touches[1]
        const dx = touch1.clientX - touch2.clientX
        const dy = touch1.clientY - touch2.clientY
        const distance = Math.hypot(dx, dy)

        if (lastDistance > 0) {
          deltaY = lastDistance - distance
          centerX = (touch1.clientX + touch2.clientX) / 2
          centerY = (touch1.clientY + touch2.clientY) / 2
          isPinch = true
        }
        lastDistance = distance
        e.preventDefault()
        return
      } else {
        lastDistance = 0
      }
    } else {
      return
    }

    const zoomFactor = isPinch ? 0.05 : 0.2
    const direction = Math.sign(deltaY)
    const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, scale.value - direction * zoomFactor))

    if (Math.abs(newScale - scale.value) < 0.001) return

    const container = e.currentTarget as HTMLElement
    const rect = container.getBoundingClientRect()

    const mouseX = centerX - rect.left
    const mouseY = centerY - rect.top

    const prevScale = scale.value
    const currentOffsetX = offset.value.x
    const currentOffsetY = offset.value.y

    const pointX = (mouseX - currentOffsetX) / prevScale
    const pointY = (mouseY - currentOffsetY) / prevScale

    const newOffsetX = mouseX - pointX * newScale
    const newOffsetY = mouseY - pointY * newScale

    offset.value = { x: newOffsetX, y: newOffsetY }
    scale.value = newScale
  }

  return {
    offset,
    scale,
    isDragging,
    cx,
    cy,
    startDrag,
    drag,
    stopDrag,
    zoom,
    centerOnContent
  }
}
