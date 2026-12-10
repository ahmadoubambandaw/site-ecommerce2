"use client";

import { useEffect, useState } from "react";
import { themeList, useTheme } from "./ThemeProvider";

export default function ThemeSwitch() {
  const { theme, setTheme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const active = themeList.find((entry) => entry.id === theme) ?? themeList[0];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Changer la couleur du site"
        title="Changer la couleur du site"
        className="flex items-center gap-1.5 rounded-full border border-line bg-white p-2 text-xs font-semibold hover:border-brand hover:text-brand sm:px-3"
      >
        <span
          className="h-4 w-4 rounded-full border border-black/10"
          style={{ background: mounted ? active.swatch : "#ff5a1f" }}
        />
        <span className="hidden capitalize sm:inline">{theme}</span>
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Fermer"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />
          <div className="absolute right-0 top-full z-50 mt-2 w-60 rounded-2xl border border-line bg-white p-2 shadow-card">
            <p className="px-3 py-2 text-xs font-bold uppercase tracking-wide text-muted">
              Couleur du site
            </p>
            {themeList.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => {
                  setTheme(entry.id);
                  setOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm hover:bg-lilac"
              >
                <span
                  className="h-5 w-5 rounded-full border border-black/10"
                  style={{ background: entry.swatch }}
                />
                <span className="flex-1">
                  <span className="block font-semibold">{entry.label}</span>
                  <span className="block text-xs text-muted">{entry.swatch}</span>
                </span>
                {theme === entry.id && <span className="text-brand">✓</span>}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                toggle();
                setOpen(false);
              }}
              className="mt-1 w-full rounded-xl border-t border-line px-3 py-2 text-left text-xs font-semibold text-muted hover:text-brand"
            >
              Alterner orange / violet
            </button>
          </div>
        </>
      )}
    </div>
  );
}
