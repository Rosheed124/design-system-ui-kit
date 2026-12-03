// Tell Next.js this modal uses browser keyboard events so it runs on the client.
"use client";

// Bring in React hooks to listen for the Escape key while the dialog is open.
import React, { useEffect } from "react";
// Bring in a clean close (X) icon.
import { X } from "lucide-react";

// Describe the props needed to open, label, and close our accessible Modal.
export interface ModalProps {
  // Show the dialog only when open is true.
  open: boolean;
  // Function called when the user presses Escape, clicks outside, or clicks Close.
  onClose: () => void;
  // Title read by screen readers and displayed at the top of the modal.
  title: string;
  // Short subtitle explaining the purpose of the modal.
  description?: string;
  // Content inside the modal body.
  children: React.ReactNode;
  // Optional bottom action bar (e.g., Cancel / Confirm buttons).
  footer?: React.ReactNode;
}

// Render an accessible dialog overlay with Escape-key and backdrop dismissal.
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  footer,
}: ModalProps) {
  // Listen for the Escape key whenever the modal is open.
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Do not render anything to the DOM when the modal is closed.
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Stop backdrop clicks from closing when clicking inside the dialog card */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="prism-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="prism-modal-title" className="text-lg font-bold text-slate-900 dark:text-white">
              {title}
            </h2>
            {description && (
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 text-sm text-slate-700 dark:text-slate-200">{children}</div>

        {footer && (
          <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
