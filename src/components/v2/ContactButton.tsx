"use client";

import { useEffect, useRef } from "react";
import { Linkedin, Mail, X } from "lucide-react";
import { portfolioConfig } from "@/config/portfolio.config";

export default function ContactButton({ className }: { className?: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  // Close when clicking the backdrop (outside the panel).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClick = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.addEventListener("click", onClick);
    return () => dialog.removeEventListener("click", onClick);
  }, []);

  const optionClass =
    "flex items-center gap-3 rounded-xl border border-border bg-secondary/40 px-5 py-4 text-base font-medium transition-colors hover:border-primary-sky hover:text-primary-sky";

  return (
    <>
      <button type="button" onClick={open} className={className}>
        Get in touch
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="contact-modal-title"
        className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-border bg-card p-0 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h2 id="contact-modal-title" className="text-xl font-semibold tracking-tight">
                Get in touch
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">How would you like to reach me?</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={portfolioConfig.socialLinks.linkedin}
              target="_blank"
              rel="noreferrer"
              onClick={close}
              className={optionClass}
            >
              <Linkedin className="h-5 w-5" /> LinkedIn
            </a>
            <a href={`mailto:${portfolioConfig.email}`} onClick={close} className={optionClass}>
              <Mail className="h-5 w-5" /> Email
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
