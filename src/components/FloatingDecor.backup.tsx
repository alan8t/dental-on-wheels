// BACKUP - Created before scroll-fix changes
// To revert: Delete FloatingDecor.tsx and rename this file to FloatingDecor.tsx

import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import pinkToothBrush from "@/assets/decor/pink tooth brush.png";
import blueToothBrush from "@/assets/decor/blue tooth brush.png";
import pinkDentalPastel from "@/assets/decor/pink dental pastel.png";

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  rotationSpeed: number;
  size: number;
  opacity: number;
  image: string;
}

const ASSETS = [pinkToothBrush, blueToothBrush, pinkDentalPastel];

function randomRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function createFloatingElement(id: number, viewportWidth: number, viewportHeight: number, isMobile: boolean): FloatingElement {
  const baseSize = isMobile ? randomRange(40, 70) : randomRange(60, 120);
  const speed = isMobile ? 0.15 : 0.25;
  
  return {
    id,
    x: randomRange(0, viewportWidth),
    y: randomRange(0, viewportHeight),
    vx: randomRange(-speed, speed) * (Math.random() > 0.5 ? 1 : -1) || speed * 0.5,
    vy: randomRange(-speed, speed) * (Math.random() > 0.5 ? 1 : -1) || speed * 0.5,
    rotation: randomRange(0, 360),
    rotationSpeed: randomRange(-0.3, 0.3) || 0.1,
    size: baseSize,
    opacity: randomRange(0.4, 0.6),
    image: ASSETS[id % ASSETS.length],
  };
}

export function FloatingDecor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<FloatingElement[]>([]);
  const animationFrameRef = useRef<number>(0);
  const [, forceUpdate] = useState(0);

  const getElementCount = useCallback(() => {
    return window.innerWidth < 640 ? 6 : 12;
  }, []);

  const initializeElements = useCallback(() => {
    const count = getElementCount();
    const isMobile = window.innerWidth < 640;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    elementsRef.current = Array.from({ length: count }, (_, i) =>
      createFloatingElement(i, vw, vh, isMobile)
    );
    forceUpdate((n) => n + 1);
  }, [getElementCount]);

  useEffect(() => {
    initializeElements();

    const handleResize = () => {
      const newCount = getElementCount();
      const isMobile = window.innerWidth < 640;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      if (elementsRef.current.length !== newCount) {
        elementsRef.current = Array.from({ length: newCount }, (_, i) =>
          createFloatingElement(i, vw, vh, isMobile)
        );
        forceUpdate((n) => n + 1);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [initializeElements, getElementCount]);

  useEffect(() => {
    const animate = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      elementsRef.current.forEach((el) => {
        el.x += el.vx;
        el.y += el.vy;
        el.rotation += el.rotationSpeed;

        if (el.x > vw + el.size) {
          el.x = -el.size;
        } else if (el.x < -el.size) {
          el.x = vw + el.size;
        }

        if (el.y > vh + el.size) {
          el.y = -el.size;
        } else if (el.y < -el.size) {
          el.y = vh + el.size;
        }
      });

      if (containerRef.current) {
        const children = containerRef.current.children;
        elementsRef.current.forEach((el, index) => {
          const child = children[index] as HTMLElement;
          if (child) {
            child.style.transform = `translate(${el.x}px, ${el.y}px) rotate(${el.rotation}deg)`;
          }
        });
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return createPortal(
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      <div ref={containerRef} style={{ position: "relative", width: "100%", height: "100%" }}>
        {elementsRef.current.map((el) => (
          <img
            key={el.id}
            src={el.image}
            alt=""
            aria-hidden="true"
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: `${el.size}px`,
              height: "auto",
              opacity: el.opacity,
              transform: `translate(${el.x}px, ${el.y}px) rotate(${el.rotation}deg)`,
              willChange: "transform",
            }}
          />
        ))}
      </div>
    </div>,
    document.body
  );
}
