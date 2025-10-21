'use client';

import { useEffect, useState, useRef } from "react";

export default function Typewriter({
  words = ["Hello,", "你好", "Salam,", "Bonjour,", "Hola,", "مرحبا,", "হ্যালো," ],
  loop = true,
  typingSpeed = 120,    // ms per char when typing
  deletingSpeed = 50,   // ms per char when deleting
  delayBetweenWords = 1500, // pause after a word is typed
  cursor = "|",
  className = "",
}) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const mounted = useRef(true);

  useEffect(() => {
    // Respect prefers-reduced-motion for accessibility
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setText(words.join(" "));
      return;
    }

    mounted.current = true;
    let timeout;

    const currentWord = words[wordIndex % words.length];

    if (!isDeleting) {
      // Typing
      if (charIndex < currentWord.length) {
        setText(currentWord.slice(0, charIndex + 1));
        timeout = setTimeout(() => {
          if (mounted.current) setCharIndex((i) => i + 1);
        }, typingSpeed);
      } else {
        // Finished typing current word — pause then start deleting (or move to next if not looping)
        timeout = setTimeout(() => {
          if (mounted.current) {
            if (loop || wordIndex < words.length - 1) {
              setIsDeleting(true);
            }
          }
        }, delayBetweenWords);
      }
    } else {
      // Deleting
      if (charIndex > 0) {
        setText(currentWord.slice(0, charIndex - 1));
        timeout = setTimeout(() => {
          if (mounted.current) setCharIndex((i) => i - 1);
        }, deletingSpeed);
      } else {
        // Finished deleting — move to next word
        setIsDeleting(false);
        const nextIndex = wordIndex + 1;
        if (loop || nextIndex < words.length) {
          setWordIndex(nextIndex % words.length);
        }
        timeout = setTimeout(() => {
          if (mounted.current) setCharIndex(0);
        }, 200); // brief pause before typing next
      }
    }

    return () => clearTimeout(timeout);
  }, [
    charIndex,
    isDeleting,
    wordIndex,
    words,
    typingSpeed,
    deletingSpeed,
    delayBetweenWords,
    loop,
  ]);

  // Ensure charIndex initializes and updates when wordIndex changes
  useEffect(() => {
    // When we move to a new word, start with 0 charIndex (unless prefers-reduced-motion caught earlier)
    setCharIndex((ci) => Math.min(ci, words[wordIndex % words.length].length));
  }, [wordIndex, words]);

  useEffect(() => {
    return () => {
      mounted.current = false;
    };
  }, []);

  return (
    <span className={`typewriter ${className}`}>
      <span aria-live="polite">{text}</span>
      <span className="typewriter-cursor" aria-hidden="true">
        {cursor}
      </span>
    </span>
  );
}