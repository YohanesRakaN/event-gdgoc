"use client";

import { CodeXml } from "lucide-react";
import { UserCheck2Icon } from "lucide-react";

export default function TopBar() {
  return (
    <div className="flex justify-between px-4 pt-4">
      <div className="flex gap-2 items-center">
        <CodeXml size={40} />
        <div className="text-2xl">GDGoC Gunadarma</div>
      </div>
      <UserCheck2Icon size={38} />
    </div>
  );
}
