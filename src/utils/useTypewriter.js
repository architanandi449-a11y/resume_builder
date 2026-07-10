import { useEffect, useState } from "react";

/**
 * useTypewriter — reveals `text` one character at a time.
 * Resets and restarts whenever `text` changes.
 */
export function useTypewriter(text, speedMs = 22) {
  const [shown, setShown] = useState("");

  useEffect(() => {
    setShown("");
    if (!text) return;
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speedMs);
    return () => clearInterval(id);
  }, [text, speedMs]);

  const done = shown.length === text.length;
  return { shown, done };
}
