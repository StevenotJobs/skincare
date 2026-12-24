"use client";

import { useEffect, useRef, type ReactNode } from "react";

const LERP = 0.12;
const SETTLE_PX = 0.5;

export default function GlassWindow({ children }: { children: ReactNode }) {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const hero = layer.closest<HTMLElement>(".hero");
    if (!hero) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduce = media.matches;

    let x = 0;
    let y = 0;
    let r = 0;
    let targetX = 0;
    let targetY = 0;
    let targetR = 0;
    let frame = 0;
    let activePointer: number | null = null;
    let activeTouch: number | null = null;

    const write = () => {
      layer.style.setProperty("--x", `${x}px`);
      layer.style.setProperty("--y", `${y}px`);
      layer.style.setProperty("--r", `${r}px`);
    };

    const stop = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const tick = () => {
      frame = 0;

      x += (targetX - x) * LERP;
      y += (targetY - y) * LERP;
      r += (targetR - r) * LERP;

      const settled =
        Math.abs(targetX - x) < SETTLE_PX &&
        Math.abs(targetY - y) < SETTLE_PX &&
        Math.abs(targetR - r) < SETTLE_PX;

      if (settled) {
        x = targetX;
        y = targetY;
        r = targetR;
        write();
        return;
      }

      write();
      frame = requestAnimationFrame(tick);
    };

    const render = () => {
      if (reduce) {
        stop();
        x = targetX;
        y = targetY;
        r = targetR;
        write();
        return;
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const localPoint = (clientX: number, clientY: number) => {
      const rect = layer.getBoundingClientRect();
      return { x: clientX - rect.left, y: clientY - rect.top };
    };

    // The radius lives in one CSS variable on .hero-frost, so CSS and the
    // mask share the same value and the breakpoint is handled there.
    const readRadius = () =>
      parseFloat(getComputedStyle(layer).getPropertyValue("--window-radius")) || 0;

    const openAt = (clientX: number, clientY: number) => {
      const { x: px, y: py } = localPoint(clientX, clientY);
      const wasClosed = targetR === 0;

      targetX = px;
      targetY = py;
      targetR = readRadius();

      // When the window opens, start at the pointer so it does not slide in.
      if (wasClosed) {
        x = px;
        y = py;
        write();
      }

      render();
    };

    const close = () => {
      targetR = 0;
      render();
    };

    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (activePointer !== null) return;
      activePointer = event.pointerId;
      openAt(event.clientX, event.clientY);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (event.pointerId !== activePointer) return;
      const { x: px, y: py } = localPoint(event.clientX, event.clientY);
      targetX = px;
      targetY = py;
      render();
    };

    const onPointerEnd = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (event.pointerId !== activePointer) return;
      activePointer = null;
      close();
    };

    // Touch uses touch events because the browser cancels pointer events when
    // a touch drag scrolls the page. Passive listeners keep scroll working.
    const onTouchStart = (event: TouchEvent) => {
      if (activeTouch !== null) return;
      const touch = event.changedTouches[0];
      if (!touch) return;
      activeTouch = touch.identifier;
      openAt(touch.clientX, touch.clientY);
    };

    const findActiveTouch = (event: TouchEvent) => {
      if (activeTouch === null) return null;
      for (const touch of Array.from(event.changedTouches)) {
        if (touch.identifier === activeTouch) return touch;
      }
      return null;
    };

    const onTouchMove = (event: TouchEvent) => {
      const touch = findActiveTouch(event);
      if (!touch) return;
      const { x: px, y: py } = localPoint(touch.clientX, touch.clientY);
      targetX = px;
      targetY = py;
      render();
    };

    const onTouchEnd = (event: TouchEvent) => {
      const touch = findActiveTouch(event);
      if (!touch) return;
      activeTouch = null;
      close();
    };

    const onReducedMotionChange = () => {
      reduce = media.matches;
      if (reduce) {
        stop();
        x = targetX;
        y = targetY;
        r = targetR;
        write();
      }
    };

    const passive: AddEventListenerOptions = { passive: true };

    hero.addEventListener("pointerenter", onPointerEnter);
    hero.addEventListener("pointermove", onPointerMove);
    hero.addEventListener("pointerup", onPointerEnd);
    hero.addEventListener("pointercancel", onPointerEnd);
    hero.addEventListener("pointerleave", onPointerEnd);
    hero.addEventListener("touchstart", onTouchStart, passive);
    hero.addEventListener("touchmove", onTouchMove, passive);
    hero.addEventListener("touchend", onTouchEnd, passive);
    hero.addEventListener("touchcancel", onTouchEnd, passive);
    media.addEventListener("change", onReducedMotionChange);

    return () => {
      stop();
      hero.removeEventListener("pointerenter", onPointerEnter);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerup", onPointerEnd);
      hero.removeEventListener("pointercancel", onPointerEnd);
      hero.removeEventListener("pointerleave", onPointerEnd);
      hero.removeEventListener("touchstart", onTouchStart);
      hero.removeEventListener("touchmove", onTouchMove);
      hero.removeEventListener("touchend", onTouchEnd);
      hero.removeEventListener("touchcancel", onTouchEnd);
      media.removeEventListener("change", onReducedMotionChange);
    };
  }, []);

  return (
    <div ref={layerRef} className="hero-frost" aria-hidden="true">
      {children}
    </div>
  );
}
