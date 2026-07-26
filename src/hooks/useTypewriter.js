import { useEffect, useState } from "react";

/**
 * Cycles through `phrases`, typing and deleting character by character.
 * When `reducedMotion` is true, skips the per-character animation entirely
 * and just cross-fades between full phrases on an interval instead.
 */
export function useTypewriter(phrases, { typingSpeed = 55, deletingSpeed = 30, pause = 1400, reducedMotion = false } = {}) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState(reducedMotion ? phrases[0] : "");
  const [isDeleting, setIsDeleting] = useState(false);

  // Reduced-motion path: swap the whole phrase on an interval, no typing.
  useEffect(() => {
    if (!reducedMotion) return;
    setText(phrases[phraseIndex % phrases.length]);
    const id = setInterval(() => {
      setPhraseIndex((i) => (i + 1) % phrases.length);
    }, pause + 900);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, phrases, pause]);

  // Full typewriter path.
  useEffect(() => {
    if (reducedMotion) return;
    const current = phrases[phraseIndex % phrases.length];
    let timeout;

    if (!isDeleting && text === current) {
      timeout = setTimeout(() => setIsDeleting(true), pause);
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    } else {
      const next = isDeleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1);
      timeout = setTimeout(() => setText(next), isDeleting ? deletingSpeed : typingSpeed);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pause, reducedMotion]);

  return text;
}
