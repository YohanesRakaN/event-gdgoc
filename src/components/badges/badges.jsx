"use client";

import { User2Icon } from "lucide-react";

export default function Badges({ year, badges_title }) {
  return (
    <div className="flex flex-col items-center gap-2 bg-amber-100 rounded-xl py-4">
      <User2Icon />
      <div>{badges_title}</div>
      <div>{year}</div>
    </div>
  );
}
