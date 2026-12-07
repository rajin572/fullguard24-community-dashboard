import { useCallback, useRef } from "react";

const LINE_HEIGHT_PX = 16;

/**
 * Makes an element scroll with the mouse wheel even inside an open Radix modal.
 *
 * Popovers are portaled outside the modal, and the modal's scroll lock (react-remove-scroll)
 * cancels wheel scrolling for anything outside it. This scrolls the element by hand from a
 * native, non-passive listener and cancels the browser's own scroll, so it works the same with
 * or without a modal and never scrolls twice.
 *
 * Usage: `<div ref={useWheelScroll()} className="overflow-y-auto">`
 */
const useWheelScroll = <T extends HTMLElement = HTMLDivElement>() => {
  const cleanup = useRef<(() => void) | null>(null);

  return useCallback((node: T | null) => {
    cleanup.current?.();
    cleanup.current = null;
    if (!node) return;

    const onWheel = (event: WheelEvent) => {
      if (node.scrollHeight <= node.clientHeight) return;
      const scale = event.deltaMode === 1 ? LINE_HEIGHT_PX : event.deltaMode === 2 ? node.clientHeight : 1;
      event.preventDefault();
      event.stopPropagation();
      node.scrollTop += event.deltaY * scale;
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    cleanup.current = () => node.removeEventListener("wheel", onWheel);
  }, []);
};

export default useWheelScroll;
