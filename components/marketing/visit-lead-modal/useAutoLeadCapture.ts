"use client";

import { useCallback, useEffect, useState } from "react";
import { hasSubmittedVisitForm } from "./visitLeadModalStorage";

const DELAY_MS = 10_000;
const SESSION_START_KEY = "visit-lead-session-start";
const SESSION_SHOWN_KEY = "visit-lead-shown";

export function useAutoLeadCapture() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (hasSubmittedVisitForm()) return;

    let storage: Storage;
    let deadline: number;

    try {
      storage = window.sessionStorage;
      if (storage.getItem(SESSION_SHOWN_KEY) === "true") return;

      const now = Date.now();
      const storedStart = Number(storage.getItem(SESSION_START_KEY));
      const startedAt =
        storedStart > 0 && storedStart <= now ? storedStart : now;

      if (startedAt !== storedStart) {
        storage.setItem(SESSION_START_KEY, String(startedAt));
      }

      deadline = startedAt + DELAY_MS;
    } catch {
      // Auto-opening requires session storage to track whether it has already shown.
      return;
    }

    function stopChecking() {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", checkDeadline);
      window.removeEventListener("pageshow", checkDeadline);
    }

    function checkDeadline() {
      const remaining = deadline - Date.now();
      if (remaining > 0) {
        window.clearTimeout(timer);
        timer = window.setTimeout(checkDeadline, remaining);
        return;
      }

      stopChecking();
      if (hasSubmittedVisitForm()) return;

      try {
        if (storage.getItem(SESSION_SHOWN_KEY) === "true") return;
        storage.setItem(SESSION_SHOWN_KEY, "true");
      } catch {
        return;
      }

      setIsOpen(true);
    }

    let timer = window.setTimeout(
      checkDeadline,
      Math.max(0, deadline - Date.now()),
    );
    document.addEventListener("visibilitychange", checkDeadline);
    window.addEventListener("pageshow", checkDeadline);

    return stopChecking;
  }, []);

  const closeModal = useCallback(() => setIsOpen(false), []);

  return { isOpen, closeModal };
}
