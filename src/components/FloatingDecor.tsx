import { useEffect, useRef } from "react";
import pinkToothBrush from "@/assets/decor/pink tooth brush.png";
import blueToothBrush from "@/assets/decor/blue tooth brush.png";
import pinkDentalPastel from "@/assets/decor/pink dental pastel.png";

const ASSETS = [pinkToothBrush, blueToothBrush, pinkDentalPastel];

function randomRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function FloatingDecor() {
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Prevent double-initialization in StrictMode
    if (cleanupRef.current) return;

    // Helper functions
    const getElementCount = () => (window.innerWidth < 640 ? 6 : 12);
    
    const createFloatingElement = (id: number) => {
      const isMobile = window.innerWidth < 640;
      const baseSize = isMobile ? randomRange(40, 70) : randomRange(60, 120);
      const speed = isMobile ? 0.15 : 0.25;
      
      return {
        id,
        x: randomRange(0, window.innerWidth),
        y: randomRange(0, window.innerHeight),
        vx: randomRange(-speed, speed) * (Math.random() > 0.5 ? 1 : -1) || speed * 0.5,
        vy: randomRange(-speed, speed) * (Math.random() > 0.5 ? 1 : -1) || speed * 0.5,
        rotation: randomRange(0, 360),
        rotationSpeed: randomRange(-0.3, 0.3) || 0.1,
        size: baseSize,
        opacity: randomRange(0.4, 0.6),
        image: ASSETS[id % ASSETS.length],
      };
    };

    // State
    let elements = Array.from({ length: getElementCount() }, (_, i) => createFloatingElement(i));
    let animationFrameId = 0;

    // Create container element outside React's DOM tree
    const container = document.createElement("div");
    container.id = "floating-decor-root";
    container.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      overflow: hidden;
      pointer-events: none;
      z-index: 1;
    `;
    
    const inner = document.createElement("div");
    inner.style.cssText = "position: relative; width: 100%; height: 100%;";
    container.appendChild(inner);
    
    // Insert at beginning of body
    document.body.insertBefore(container, document.body.firstChild);
    
    // Create image elements
    const createImageElements = () => {
      inner.innerHTML = "";
      elements.forEach((el) => {
        const img = document.createElement("img");
        img.src = el.image;
        img.alt = "";
        img.setAttribute("aria-hidden", "true");
        img.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          width: ${el.size}px;
          height: auto;
          opacity: ${el.opacity};
          transform: translate(${el.x}px, ${el.y}px) rotate(${el.rotation}deg);
          will-change: transform;
        `;
        inner.appendChild(img);
      });
    };
    
    createImageElements();

    // Handle resize
    const handleResize = () => {
      const newCount = getElementCount();
      if (elements.length !== newCount) {
        elements = Array.from({ length: newCount }, (_, i) => createFloatingElement(i));
        createImageElements();
      }
    };

    window.addEventListener("resize", handleResize);
    
    // Animation loop
    const animate = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      elements.forEach((el) => {
        el.x += el.vx;
        el.y += el.vy;
        el.rotation += el.rotationSpeed;

        if (el.x > vw + el.size) el.x = -el.size;
        else if (el.x < -el.size) el.x = vw + el.size;

        if (el.y > vh + el.size) el.y = -el.size;
        else if (el.y < -el.size) el.y = vh + el.size;
      });

      const children = inner.children;
      elements.forEach((el, index) => {
        const child = children[index] as HTMLElement;
        if (child) {
          child.style.transform = `translate(${el.x}px, ${el.y}px) rotate(${el.rotation}deg)`;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    
    // Store cleanup function
    cleanupRef.current = () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
      cleanupRef.current = null;
    };

    return () => {
      if (cleanupRef.current) {
        cleanupRef.current();
      }
    };
  }, []);

  return null;
}
