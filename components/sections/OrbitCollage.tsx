"use client";

import Image from "next/image";
import type { StaticImageData } from "next/image";
import { useEffect, useRef } from "react";
import { SITE_NAME } from "@/lib/site";
import logo from "@/public/images/lueur-logo.svg";
import soapNine from "@/public/product assets/soap 9.png";
import soapTen from "@/public/product assets/soap 10.png";
import soapEleven from "@/public/product assets/soap 11.png";
import soapTwelve from "@/public/product assets/soap 12.png";
import soapThirteen from "@/public/product assets/soap 13.png";
import soapFourteen from "@/public/product assets/soap 14.png";

type OrbitImage = {
  src: StaticImageData;
  alt: string;
};

const ORBIT_IMAGES: OrbitImage[] = [
  {
    src: soapEleven,
    alt: "Amber glass bottle on a stone shelf inside a warm plaster niche",
  },
  {
    src: soapTen,
    alt: "Hand holding a small clear dropper bottle against a grey background",
  },
  {
    src: soapNine,
    alt: "Two hands holding a beige pump bottle against a grey background",
  },
  {
    src: soapTwelve,
    alt: "Hand holding an amber dropper bottle sideways with a drop falling",
  },
  {
    src: soapFourteen,
    alt: "Hand holding a small amber spray bottle against a grey background",
  },
  {
    src: soapThirteen,
    alt: "Woman outdoors holding an amber pump bottle at her shoulder",
  },
];

const statement =
  "We create skincare that becomes part of your everyday rituals\u2014clean formulas, thoughtful ingredients, and timeless design.";

const COUNT = ORBIT_IMAGES.length;
const TWO_PI = Math.PI * 2;
const STEP = TWO_PI / COUNT;
const PERIOD_MS = 40_000;
const SPEED_RATE = 5;
const SPEED_EPSILON = 0.002;
const GAP_DESKTOP = 8;
const GAP_MOBILE = 6;
const IMAGE_CLEARANCE = 4;
const MOBILE_SCALE_CAP = 0.6;
const SCALE_MIN = 0.01;
const SAMPLES = 180;

type OrbitLayout = {
  widths: number[];
  heights: number[];
  rx: number;
  ry: number;
  cx: number;
  cy: number;
};

export default function OrbitCollage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stage = stageRef.current;
    const statementEl = statementRef.current;
    if (!stage || !statementEl) return;

    const imageEls = imageRefs.current;
    const desktopMedia = window.matchMedia("(min-width: 768px)");
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");

    let reduced = motionMedia.matches;
    let visible = true;
    let phase = 0;
    let speed = reduced ? 0 : 1;
    let targetSpeed = reduced ? 0 : 1;
    let raf = 0;
    let lastTime = 0;
    let layoutRaf = 0;
    let layout: OrbitLayout | null = null;

    const draw = () => {
      if (!layout) return;
      const { widths, heights, rx, ry, cx, cy } = layout;
      for (let i = 0; i < COUNT; i += 1) {
        const el = imageEls[i];
        if (!el) continue;
        const angle = phase + i * STEP;
        const x = cx + rx * Math.cos(angle) - widths[i] / 2;
        const y = cy + ry * Math.sin(angle) - heights[i] / 2;
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
    };

    const computeLayout = () => {
      const stageRect = stage.getBoundingClientRect();
      const statementRect = statementEl.getBoundingClientRect();
      const stageW = stageRect.width;
      const stageH = stageRect.height;
      if (stageW <= 0 || stageH <= 0) return;

      const isDesktop = desktopMedia.matches;
      const gap = isDesktop ? GAP_DESKTOP : GAP_MOBILE;
      const scaleCap = isDesktop ? 1 : MOBILE_SCALE_CAP;
      const cx = stageW / 2;
      const cy = stageH / 2;
      const textHalfW = Math.max(
        Math.abs(statementRect.left - stageRect.left - cx),
        Math.abs(statementRect.right - stageRect.left - cx),
      );
      const textHalfH = Math.max(
        Math.abs(statementRect.top - stageRect.top - cy),
        Math.abs(statementRect.bottom - stageRect.top - cy),
      );

      const measure = (scale: number): OrbitLayout | null => {
        const widths = ORBIT_IMAGES.map((image) => image.src.width * scale);
        const heights = ORBIT_IMAGES.map((image) => image.src.height * scale);
        const maxW = Math.max(...widths);
        const maxH = Math.max(...heights);
        const rx = stageW / 2 - gap - maxW / 2;
        const ry = stageH / 2 - gap - maxH / 2;
        if (rx <= 0 || ry <= 0) return null;

        // The orbit ellipse must surround the expanded statement box, so no
        // image ever crosses the logo or the tagline.
        const ex = textHalfW + maxW / 2 + gap;
        const ey = textHalfH + maxH / 2 + gap;
        if ((ex / rx) ** 2 + (ey / ry) ** 2 > 1) return null;

        // No two images may overlap at any point of the orbit. Images stay
        // 60 degrees apart, so check every pair over one full revolution.
        for (let i = 0; i < COUNT; i += 1) {
          for (let j = i + 1; j < COUNT; j += 1) {
            const needX = (widths[i] + widths[j]) / 2 + IMAGE_CLEARANCE;
            const needY = (heights[i] + heights[j]) / 2 + IMAGE_CLEARANCE;
            for (let k = 0; k < SAMPLES; k += 1) {
              const a = (k / SAMPLES) * TWO_PI;
              const ax = rx * Math.cos(a + i * STEP);
              const ay = ry * Math.sin(a + i * STEP);
              const bx = rx * Math.cos(a + j * STEP);
              const by = ry * Math.sin(a + j * STEP);
              if (
                Math.abs(ax - bx) < needX &&
                Math.abs(ay - by) < needY
              ) {
                return null;
              }
            }
          }
        }

        return { widths, heights, rx, ry, cx, cy };
      };

      // Smaller images widen the orbit and free up space, so validity grows
      // as the scale drops. Binary search the largest scale that fits.
      let lo = 0;
      let hi = scaleCap;
      let best: OrbitLayout | null = null;
      for (let n = 0; n < 14; n += 1) {
        const mid = (lo + hi) / 2;
        const test = measure(mid);
        if (test) {
          best = test;
          lo = mid;
        } else {
          hi = mid;
        }
      }
      if (!best) best = measure(SCALE_MIN);
      if (!best) return;

      layout = best;
      for (let i = 0; i < COUNT; i += 1) {
        const el = imageEls[i];
        if (el) el.style.width = `${best.widths[i]}px`;
      }
      draw();
    };

    const stopRaf = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      lastTime = 0;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!visible || reduced) return;

      const dt = lastTime ? Math.min(now - lastTime, 100) : 0;
      lastTime = now;

      speed += (targetSpeed - speed) * (1 - Math.exp((-SPEED_RATE * dt) / 1000));
      if (Math.abs(targetSpeed - speed) < SPEED_EPSILON) speed = targetSpeed;

      phase = (phase + (TWO_PI * speed * dt) / PERIOD_MS) % TWO_PI;
      draw();

      if (speed === 0 && targetSpeed === 0) {
        lastTime = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || !visible || reduced) return;
      if (speed === 0 && targetSpeed === 0) return;
      lastTime = 0;
      raf = requestAnimationFrame(tick);
    };


    const onMotionChange = () => {
      reduced = motionMedia.matches;
      if (reduced) {
        speed = 0;
        targetSpeed = 0;
        stopRaf();
        draw();
      } else {
        speed = 1;
        targetSpeed = 1;
        start();
      }
    };

    const scheduleLayout = () => {
      if (layoutRaf) return;
      layoutRaf = requestAnimationFrame(() => {
        layoutRaf = 0;
        computeLayout();
      });
    };

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      if (!entry) return;
      visible = entry.isIntersecting;
      if (visible) start();
      else stopRaf();
    });
    observer.observe(stage);

    const resizeObserver = new ResizeObserver(scheduleLayout);
    resizeObserver.observe(stage);
    resizeObserver.observe(statementEl);

    desktopMedia.addEventListener("change", scheduleLayout);
    motionMedia.addEventListener("change", onMotionChange);

    computeLayout();
    if (!reduced) start();

    return () => {
      stopRaf();
      if (layoutRaf) cancelAnimationFrame(layoutRaf);
      observer.disconnect();
      resizeObserver.disconnect();
      desktopMedia.removeEventListener("change", scheduleLayout);
      motionMedia.removeEventListener("change", onMotionChange);
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="absolute inset-0 overflow-hidden select-none"
    >
      <div className="flex h-full w-full items-center justify-center px-6 py-16 md:px-9 md:py-24">
        <div
          ref={statementRef}
          className="flex flex-col items-center text-center"
        >
          <Image
            src={logo}
            alt={SITE_NAME}
            className="h-auto w-[96px] md:w-[116px]"
          />
          <p className="mt-2 max-w-[180px] text-[13px] leading-[18px] text-muted sm:max-w-[280px] md:max-w-[340px] md:text-[14px] lg:max-w-[380px]">
            {statement}
          </p>
        </div>
      </div>

      {ORBIT_IMAGES.map((image, index) => (
        <div
          key={image.alt}
          ref={(node) => {
            imageRefs.current[index] = node;
          }}
          className="pointer-events-none absolute top-0 left-0 will-change-transform"
          style={{ transform: "translate3d(-9999px, 0, 0)" }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            sizes="(min-width: 768px) 280px, 140px"
            className="h-auto w-full"
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
}
