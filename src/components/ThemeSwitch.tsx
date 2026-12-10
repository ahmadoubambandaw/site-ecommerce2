"use client";

import { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { themeList } from "./ThemeProvider";

export default function ThemeSwitch() {
  const { theme, setTheme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Changer le theme de couleurs"
        className="flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold hover:border-brand hover:text-brand"
      >
        <span
          className="h-3.5 w-3.5 rounded-full border border-black/10"
          style={{ background: themeList.find((entry) => entry.id === theme)?.swatch }}
        />
        theme
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-2 w-56 rounded-2xl border border-line bg-white p-2 shadow-card">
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
      )}
    </div>
  );
}
