"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";

import styles from "./ScrollReveal.module.scss";

type ScrollRevealProps = {
  children: ReactNode;
  delay?: number;
};

const ScrollReveal = ({ children, delay = 0 }: ScrollRevealProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;

    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    let revealFrame = 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.unobserve(element);
          revealFrame = requestAnimationFrame(() => {
            element.classList.add(styles.visible);
          });
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -5% 0px" },
    );

    element.classList.add(styles.pending);
    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(revealFrame);
      element.classList.remove(styles.pending, styles.visible);
    };
  }, []);

  const revealStyle = {
    "--reveal-delay": `${delay}ms`,
  } as CSSProperties;

  return (
    <div className={styles.reveal} ref={elementRef} style={revealStyle}>
      {children}
    </div>
  );
};

export default ScrollReveal;
