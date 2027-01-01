"use client";
import { Entry } from "@/lib/types";
import Image from "next/image";
import { dateHref, openDate } from "@/lib/archive-url";

export default function ArchiveBlock({ entry }: { entry: Entry }) {
  return (
    <a
      className="archive-item"
      href={dateHref(entry.date)}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        openDate(entry.date);
      }}
    >
      <Image src={entry.image_url} alt="Daily Image" width={600} height={400} loading="eager" />
      <div className="date">{entry.date}</div>
    </a>
  );
}