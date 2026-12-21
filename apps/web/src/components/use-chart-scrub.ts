import { useRef, type PointerEvent } from "react";

type ChartPointer = PointerEvent<SVGSVGElement>;
type ChartAction = (position: number) => void;

function position(event: ChartPointer) {
  const { left, width } = event.currentTarget.getBoundingClientRect();
  return (event.clientX - left) / width;
}

export function useChartScrub(select: ChartAction, preview?: ChartAction) {
  const touch = useRef<{ id: number; x: number; y: number; dragging: boolean } | null>(null);

  function cancel(event: ChartPointer) {
    if (touch.current?.id === event.pointerId) touch.current = null;
  }

  function inspectTouch(event: ChartPointer, released: boolean) {
    const start = touch.current;
    if (!start || start.id !== event.pointerId) return;
    if (released) touch.current = null;

    // Let the page scroll without changing the shared day or pausing playback.
    if (!start.dragging) {
      const dx = Math.abs(event.clientX - start.x);
      const dy = Math.abs(event.clientY - start.y);
      if (Math.max(dx, dy) < 8) {
        if (!released) return;
      } else if (dy >= dx) {
        touch.current = null;
        return;
      }
      start.dragging = true;
    }
    select(position(event));
  }

  return {
    onPointerDown(event: ChartPointer) {
      if (!event.isPrimary) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      if (event.pointerType === "touch") {
        touch.current = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
      } else {
        select(position(event));
      }
    },
    onPointerMove(event: ChartPointer) {
      if (event.pointerType === "touch") inspectTouch(event, false);
      else if (event.currentTarget.hasPointerCapture(event.pointerId)) select(position(event));
      else if (event.pointerType === "mouse") preview?.(position(event));
    },
    onPointerUp(event: ChartPointer) {
      if (event.pointerType === "touch") inspectTouch(event, true);
    },
    onPointerCancel: cancel,
    onLostPointerCapture: cancel,
  };
}
