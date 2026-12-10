"use client";

import { useEffect } from "react";

/**
 * Applique le theme enregistre AVANT l'affichage de la page,
 * pour eviter un retour a l'orange au chargement.
 */
export default function ThemeScript() {
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("tshair-theme");
      if (stored === "violet" || stored === "orange") {
        document.documentElement.setAttribute("data-theme", stored);
      } else {
        document.documentElement.setAttribute("data-theme", "orange");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "orange");
    }
  }, []);

  return null;
}
