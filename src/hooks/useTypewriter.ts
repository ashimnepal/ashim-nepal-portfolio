"use client";

import { useEffect, useState } from "react";

/**
 * Cycles through a list of words with a typing / deleting effect.
 */
export function useTypewriter(
  words: string[],
  options?: { typingSpeed?: number; deletingSpeed?: number; pauseMs?: number }
) {
  const typingSpeed = options?.typingSpeed ?? 80;
  const deletingSpeed = options?.deletingSpeed ?? 40;
  const pauseMs = options?.pauseMs ?? 1600;

  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === "") {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }, 300);
    } else {
      const nextText = isDeleting
        ? currentWord.slice(0, text.length - 1)
        : currentWord.slice(0, text.length + 1);
      timeout = setTimeout(
        () => setText(nextText),
        isDeleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseMs]);

  return text;
}
