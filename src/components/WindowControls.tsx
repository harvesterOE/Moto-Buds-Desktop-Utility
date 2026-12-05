import { useEffect, useState } from 'react';
import { Minus, Square, Copy, X } from 'lucide-react';

export const WindowControls = () => {
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    if (window.api?.windowIsMaximized) {
      window.api
        .windowIsMaximized()
        .then((val) => setIsMaximized(Boolean(val)))
        .catch(() => {});
    }
    if (window.api?.onWindowMaximizedChange) {
      cleanup = window.api.onWindowMaximizedChange((val) =>
        setIsMaximized(Boolean(val))
      );
    }
    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <div className="window-controls" aria-label="Window controls">
      <button
        className="win-ctrl-btn"
        onClick={() => window.api?.windowMinimize?.()}
        title="Minimize"
        aria-label="Minimize"
      >
        <Minus size={14} strokeWidth={2} />
      </button>
      <button
        className="win-ctrl-btn"
        onClick={() => window.api?.windowToggleMaximize?.()}
        title={isMaximized ? 'Restore' : 'Maximize'}
        aria-label={isMaximized ? 'Restore' : 'Maximize'}
      >
        {isMaximized ? (
          <Copy size={12} strokeWidth={2} style={{ transform: 'scaleX(-1)' }} />
        ) : (
          <Square size={12} strokeWidth={2} />
        )}
      </button>
      <button
        className="win-ctrl-btn close"
        onClick={() => window.api?.windowClose?.()}
        title="Close"
        aria-label="Close"
      >
        <X size={14} strokeWidth={2} />
      </button>
    </div>
  );
};
