
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import type {
  PointerEvent as ReactPointerEvent,
  TransitionEvent as ReactTransitionEvent,
} from "react";

import DashboardSummary, {
  type DashboardPage,
} from "../dashboard/dashboard-summary";

import styles from "../../styles/page-card-carousel.module.css";

type PageCardCarouselProps = {
  pages: DashboardPage[];
};

const CARD_PEEK = 15;
const MIN_SCALE = 0.85;

export default function PageCardCarousel({
  pages,
}: PageCardCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [measuredStageWidth, setMeasuredStageWidth] = useState(0);
  const [isReady, setIsReady] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const stageWidth = useRef(0);
  const offsetRef = useRef(0);
  const pendingPage = useRef<number | null>(null);

  function updateOffset(value: number) {
    offsetRef.current = value;
    setOffset(value);
  }

  useLayoutEffect(() => {
    function updateStageWidth() {
      const width = stageRef.current?.offsetWidth ?? 0;

      stageWidth.current = width;
      setMeasuredStageWidth(width);

      if (width > 0) {
        setIsReady(true);
      }
    }

    updateStageWidth();

    const observer = new ResizeObserver(updateStageWidth);

    if (stageRef.current) {
      observer.observe(stageRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (pendingPage.current !== null || !event.isPrimary) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    startX.current = event.clientX;
    stageWidth.current = stageRef.current?.offsetWidth ?? 0;

    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!isDragging || pendingPage.current !== null) return;

    const distance = event.clientX - startX.current;

    const movementDirection = distance < 0 ? 1 : -1;
    const targetIndex = activeIndex + movementDirection;

    const resistedDistance =
      targetIndex < 0 || targetIndex >= pages.length
        ? distance * 0.2
        : distance;

    updateOffset(
      Math.max(
        -stageWidth.current,
        Math.min(stageWidth.current, resistedDistance)
      )
    );
  }

  function handlePointerUp() {
    if (!isDragging) return;

    setIsDragging(false);

    const currentOffset = offsetRef.current;
    const threshold = stageWidth.current * 0.5;

    if (Math.abs(currentOffset) >= threshold) {
      const targetIndex =
        activeIndex + (currentOffset < 0 ? 1 : -1);

      if (targetIndex >= 0 && targetIndex < pages.length) {
        pendingPage.current = targetIndex;

        const direction = currentOffset < 0 ? -1 : 1;
        const step = stageWidth.current - CARD_PEEK;

        updateOffset(direction * step);

        return;
      }
    }

    updateOffset(0);
  }

  function handleTransitionEnd(
    event: ReactTransitionEvent<HTMLDivElement>
  ) {
    if (event.target !== event.currentTarget) return;
    if (event.propertyName !== "transform") return;
    if (pendingPage.current === null) return;

    setIsResetting(true);
    setActiveIndex(pendingPage.current);
    pendingPage.current = null;
    updateOffset(0);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsResetting(false);
      });
    });
  }

  if (!pages.length) return null;

  const step = Math.max(0, measuredStageWidth - CARD_PEEK);

  return (
    <div
      ref={stageRef}
      className={`${styles.summaryCarouselStage} ${
        isDragging ? styles.isDragging : ""
      } ${isResetting ? styles.isResetting : ""} ${
        isReady ? styles.isReady : ""
      }`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {isReady && pages.map((page, index) => {
        const position =
          (index - activeIndex) * step + offset;

        const distance = Math.min(
          Math.abs(position) / (step || 1),
          1
        );

        const scale =
          MIN_SCALE + (1 - distance) * (1 - MIN_SCALE);

        return (
          <div
            key={page.id}
            className={`${styles.summaryCarouselCard} ${
              index === activeIndex ? styles.activeCard : ""
            }`}
            style={{
              transform: `translate3d(${position}px, 0, 0) scale(${scale})`,
              zIndex: index === activeIndex ? 1 : 2,
            }}
            onTransitionEnd={
              index === activeIndex
                ? handleTransitionEnd
                : undefined
            }
          >
            <DashboardSummary page={page} />
          </div>
        );
      })}
    </div>
  );
}
