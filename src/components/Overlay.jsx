import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

function Overlay ({ active, onClose, children, className = '' }) {
    useEffect(() => {
    if (!active) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [active, onClose]);

  // Portal straight into <body> so no parent can clip or stack over it
  return createPortal(
    <div
      className={`app-overlay ${active ? 'is-active' : ''} ${className}`}
      aria-hidden={!active}
    >
      {/* Clicking the dimmed backdrop closes the overlay */}
      <div className="app-overlay__scrim" onClick={onClose} />
      {/* Content sits above the scrim, so clicking it does not close */}
      <div className="app-overlay__content" role="dialog" aria-modal="true">
        {children}
      </div>
    </div>,
    document.body
  );
}

export default Overlay;