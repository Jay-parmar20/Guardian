"use client";

import { useState } from "react";
import { CurrentOpportunity } from "@/components/sections/career/CurrentOpportunity";
import { CareerApplicationModal } from "./CareerApplicationModal";
import { markCareerModalClosed } from "./careerApplicationModalStorage";
import type { CareerOpening } from "@/src/api/services/careerOpeningService";

export function AutoCareerApplicationModal() {
  const [selection, setSelection] = useState<{ job: CareerOpening; jobs: CareerOpening[] } | null>(null);

  return (
    <>
      <CurrentOpportunity onApply={(job, jobs) => setSelection({ job, jobs })} />
      <CareerApplicationModal
        isOpen={!!selection}
        jobs={selection?.jobs ?? []}
        selectedId={selection?.job.id}
        onClose={() => {
          setSelection(null);
          markCareerModalClosed();
        }}
      />
    </>
  );
}
