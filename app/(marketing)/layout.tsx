import { ScrollToTopOnPathChange } from "@/components/animations/ScrollToTopOnPathChange";
import { MarketingShell } from "@/components/layout/MarketingShell";
import { AutoVisitLeadCapture } from "@/components/marketing/visit-lead-modal";
import type { ReactNode } from "react";

import "./marketing-mobile.css";

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="marketing-mobile-root">
      <ScrollToTopOnPathChange />
      <MarketingShell>
        {children}
        <AutoVisitLeadCapture />
      </MarketingShell>
    </div>
  );
}
