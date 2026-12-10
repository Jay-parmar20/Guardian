"use client";

import { VisitLeadCaptureModal } from "./VisitLeadCaptureModal";
import { useAutoLeadCapture } from "./useAutoLeadCapture";

export function AutoVisitLeadCapture() {
  const { isOpen, closeModal } = useAutoLeadCapture();

  return <VisitLeadCaptureModal isOpen={isOpen} onClose={closeModal} />;
}
