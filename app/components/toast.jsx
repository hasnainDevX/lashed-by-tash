"use client";

import { useEffect } from "react";

const Toast = ({ message, show, onDismiss, duration = 5000 }) => {
  useEffect(() => {
    if (!show) return;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [show, duration, onDismiss]);

  return (
    <div
      role="alert"
      aria-live="assertive"
      className="fixed bottom-6 left-1/2 z-50 w-[90%] max-w-sm -translate-x-1/2 border border-gunmetal bg-gunmetal px-6 py-4 font-sans text-sm text-bone shadow-xl transition-all duration-300"
      style={{
        opacity: show ? 1 : 0,
        transform: show
          ? "translate(-50%, 0)"
          : "translate(-50%, 12px)",
        pointerEvents: show ? "auto" : "none",
      }}
    >
      {message}
    </div>
  );
};

export default Toast;