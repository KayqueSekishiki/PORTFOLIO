"use client";

import { useEffect, useState } from "react";

const TYPING_SPEED = 90;
const DELETING_SPEED = 45;
const PAUSE_DURATION = 2500;

const useTypewriter = (phrases: readonly string[]): string => {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);

    syncPreference();
    mediaQuery.addEventListener("change", syncPreference);

    return () => mediaQuery.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || phrases.length === 0) return;

    const phrase = phrases[phraseIndex % phrases.length];
    if (phrase === undefined) return;

    if (!isDeleting && text === phrase) {
      const timeout = setTimeout(() => setIsDeleting(true), PAUSE_DURATION);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && text.length === 0) {
      setIsDeleting(false);
      setPhraseIndex((currentIndex) => (currentIndex + 1) % phrases.length);
      return;
    }

    const timeout = setTimeout(() => {
      setText((currentText) =>
        isDeleting
          ? currentText.slice(0, -1)
          : phrase.slice(0, currentText.length + 1),
      );
    }, isDeleting ? DELETING_SPEED : TYPING_SPEED);

    return () => clearTimeout(timeout);
  }, [phrases, phraseIndex, text, isDeleting, prefersReducedMotion]);

  return prefersReducedMotion ? (phrases[0] ?? "") : text;
};

export default useTypewriter;
