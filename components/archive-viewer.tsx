
"use client";
import { useSearchParams } from "next/navigation";
import { Entry } from "@/lib/types";
import { changeDate, closeDate } from "@/lib/archive-url";
import ArchiveDetail from "./archive-detail";
import { useEffect } from "react";

export default function ArchiveViewer({ entries }: { entries: Entry[] }) {
  const date = useSearchParams().get("date");
  const sorted = [...entries].sort((a, b) => Date.parse(a.date) - Date.parse(b.date));
  const i = sorted.findIndex((e) => e.date === date);

  const prev = sorted[i - 1];
  const next = sorted[i + 1];

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' && next) changeDate(next.date);
      if (event.key === 'ArrowRight' && prev) changeDate(prev.date);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
}, [changeDate, next, prev]);

  if (i === -1) return null;

  return (
    <ArchiveDetail
      entry={sorted[i]}
      closeSelf={closeDate}
      onPrev={prev && (() => changeDate(prev.date))}
      onNext={next && (() => changeDate(next.date))}
    />
  );
}