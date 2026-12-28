import { useEffect, useState } from 'react';

interface SplitLettersProps {
  text: string;
  className?: string;
  stepMs?: number;
}

/**
 * Splits a display heading into individually animated characters
 * with a clean masked slide-up reveal on mount.
 */
export function SplitLetters({ text, className = '', stepMs = 30 }: SplitLettersProps) {
  let charIndex = 0;

  return (
    <span className={`split-letters ${className}`}>
      <span className="sr-only">{text}</span>
      {text.split(' ').map((word, wordIdx, words) => (
        <span key={`${word}-${wordIdx}`} className="split-word" aria-hidden="true">
          {Array.from(word).map((char, idx) => {
            const delay = `${charIndex * stepMs}ms`;
            charIndex += 1;
            return (
              <span className="char-mask" key={`${char}-${idx}`}>
                <span className="char-inner" style={{ animationDelay: delay }}>
                  {char}
                </span>
              </span>
            );
          })}
          {wordIdx < words.length - 1 && <span className="char-space">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

interface ScrollWordsProps {
  text: string;
  className?: string;
}

/**
 * Splits a section heading into masked words animated by CSS view() scroll timeline.
 */
export function ScrollWords({ text, className = '' }: ScrollWordsProps) {
  return (
    <span className={`scroll-words ${className}`}>
      <span className="sr-only">{text}</span>
      {text.split(' ').map((word, idx, arr) => (
        <span key={`${word}-${idx}`} className="scroll-word-wrap" aria-hidden="true">
          <span className="scroll-word-mask">
            <span className="scroll-word-inner">{word}</span>
          </span>
          {idx < arr.length - 1 && ' '}
        </span>
      ))}
    </span>
  );
}

interface TypewriterRolesProps {
  phrases: string[];
  className?: string;
}

/**
 * Minimal terminal typewriter cycling cleanly through short developer roles.
 * Respects prefers-reduced-motion by showing the first phrase statically.
 */
export function TypewriterRoles({ phrases, className = '' }: TypewriterRolesProps) {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [displayed, setDisplayed] = useState(phrases[0] ?? '');
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setPhraseIdx(0);
    setDisplayed(phrases[0] ?? '');
    setDeleting(false);
  }, [phrases]);

  useEffect(() => {
    if (reducedMotion || phrases.length <= 1) return;

    const current = phrases[phraseIdx % phrases.length];
    let timeoutId: number;

    if (!deleting && displayed === current) {
      timeoutId = window.setTimeout(() => setDeleting(true), 2300);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % phrases.length);
      return;
    } else {
      const nextText = deleting
        ? current.slice(0, displayed.length - 1)
        : current.slice(0, displayed.length + 1);
      timeoutId = window.setTimeout(() => setDisplayed(nextText), deleting ? 26 : 46);
    }

    return () => window.clearTimeout(timeoutId);
  }, [displayed, deleting, phraseIdx, phrases, reducedMotion]);

  return (
    <span className={`typewriter-line ${className}`}>
      <span>{reducedMotion ? phrases[0] : displayed}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </span>
  );
}
