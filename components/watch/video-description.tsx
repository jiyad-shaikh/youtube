"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

interface VideoDescriptionProps {
  views: string;
  uploadedAt: string;
  description: string;
}

export default function VideoDescription({ views, uploadedAt, description }: VideoDescriptionProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-5 rounded-xl bg-secondary p-4 text-sm">
      <div className="mb-2 flex gap-3 font-semibold">
        <span>{views}</span>
        <span>{uploadedAt}</span>
      </div>

      <p className={cn(!expanded && "line-clamp-2")}>{description}</p>

      <button onClick={() => setExpanded((value) => !value)} className="mt-2 font-semibold">
        {expanded ? "Show less" : "Show more"}
      </button>
    </div>
  );
}
