import { useEffect, useRef } from "react";
import pinkDentalPastel from "@/assets/decor/pink dental pastel.png";
import greenToothBrush from "@/assets/decor/green tooth brush.png";
import yellowToothBrush from "@/assets/decor/yellow tooth brush.png";

function shuffle<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function randomRange(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

export function FloatingDecor() {
  const cleanupRef = useRef<(() => void) | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    // Prevent double-initialization in StrictMode
    if (cleanupRef.current) return;

    const inner = innerRef.current;
    if (!inner) return;

    // Helper functions
    const getElementCount = () => (window.innerWidth < 640 ? 8 : 11);

    const getAssetMix = () => {
      const isMobile = window.innerWidth < 640;
      const yellowCount = isMobile ? 5 : 6;
      const greenCount = isMobile ? 1 : 2;
      const pinkCount = isMobile ? 2 : 3;
      return shuffle([
        ...Array.from({ length: yellowCount }, () => yellowToothBrush),
        ...Array.from({ length: greenCount }, () => greenToothBrush),
        ...Array.from({ length: pinkCount }, () => pinkDentalPastel),
      ]);
    };
    
    const createFloatingElement = (id: number, assetMix: string[]) => {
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
        image: assetMix[id % assetMix.length],
      };
    };

    // State
    let assetMix = getAssetMix();
    let elements = Array.from({ length: getElementCount() }, (_, i) => createFloatingElement(i, assetMix));
    let animationFrameId = 0;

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
      const newAssetMix = getAssetMix();
      if (elements.length !== newCount) {
        assetMix = newAssetMix;
        elements = Array.from({ length: newCount }, (_, i) => createFloatingElement(i, assetMix));
        createImageElements();
        return;
      }

      const sameMix =
        newAssetMix.length === assetMix.length && newAssetMix.every((v, i) => v === assetMix[i]);
      if (!sameMix) {
        assetMix = newAssetMix;
        elements = elements.map((el, i) => ({ ...el, image: assetMix[i % assetMix.length] }));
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
      inner.innerHTML = "";
      cleanupRef.current = null;
    };

    return () => {
      if (cleanupRef.current) {
        cleanupRef.current();
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        pointerEvents: "none",
        zIndex: 5,
      }}
    >
      <div ref={innerRef} style={{ position: "relative", width: "100%", height: "100%" }} />
    </div>
  );
}
