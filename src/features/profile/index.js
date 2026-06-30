"use client";

import { useAuth } from "@/hooks/useAuth";
import { useGetProfileById } from "./hooks/useProfile";
import { UserIcon } from "lucide-react";
import Badges from "@/components/badges/badges";
import EventsCard from "@/components/cards/eventCard";

export default function ProfilePage() {
  // call data from auth table
  const { logout, user } = useAuth();

  //   filter data based on id from user data
  const { data, error, isLoading } = useGetProfileById(user?.id);
  if (isLoading) {
    return <div>Loading. . .</div>;
  }

  console.log(data);
  return (
    <div className="h-full px-7">
      {/* Card Profile */}
      <div className="flex flex-col gap-3 items-center mt-5 py-3 bg-cyan-200 px-2 rounded-l shadow">
        <UserIcon />
        {/* Full Name and Title */}
        <div className="flex flex-col items-center">
          <div>Yohanes Raka Nugroho</div>
          <div>Associate KND</div>
        </div>
        {/* Location and Campus */}
        <div className="flex gap-2">
          <div className="bg-amber-300 rounded-xl px-2">Depok</div>
          <div className="bg-amber-300 rounded-xl px-2">
            Universitas Gunadarma
          </div>
        </div>
      </div>

      {/* Badge Section */}
      <div className="mt-5">
        <div className="flex justify-between mb-1.5">
          <div>Community Badges</div>
          <div>View All</div>
        </div>
        {/* Badge Layout */}
        <div className="grid grid-cols-2 gap-2">
          {/* Badges */}
          <Badges badges_title={"Test External Title"} year={"2005"} />
        </div>
      </div>

      {/* Registed Event History */}
      <div className="mt-7">
        <div className="flex justify-between mb-2">
          <div>My Registered Event</div>
          <div>View All</div>
        </div>
        <EventsCard />
      </div>
    </div>
  );
}
