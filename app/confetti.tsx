"use client";

import { useEffect } from "react";

const loadEngine = () => import("./confetti-engine");

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function fire() {
  loadEngine().then(({ launchConfetti }) =>
    launchConfetti(reducedMotion() ? 40 : 150),
  );
}

export default function ConfettiButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  // One celebratory burst once the browser is idle after load.
  useEffect(() => {
    if (reducedMotion()) return;
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(fire, { timeout: 1500 });
      return () => cancelIdleCallback(id);
    }
    const id = setTimeout(fire, 500);
    return () => clearTimeout(id);
  }, []);

  return (
    <button
      type="button"
      className={className}
      onClick={fire}
      onPointerEnter={loadEngine}
      onFocus={loadEngine}
    >
      {children}
    </button>
  );
}
