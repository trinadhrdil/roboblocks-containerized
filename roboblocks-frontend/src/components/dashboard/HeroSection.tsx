"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const HeroSection = () => {
  const handleSetProjects = () => {
    localStorage.setItem(
      "projects",
      JSON.stringify([
        {
          id: 1,
          name: "light blink",
          device: "Arduino Uno",
          deviceId: "1",
          createdAt: new Date().toISOString(),
        },
      ]),
    );
  };
  return (
    <div className="h-80 flex items-center justify-center border-b mt-10">
      <div className="flex flex-col items-center gap-5">
        <h1 className="text-4xl font-bold text-center">
          Build Microcontroller Programs <br /> Using Visual Blocks
        </h1>
        <Button size="lg" onClick={handleSetProjects}>
          <Plus /> Create New Project
        </Button>
      </div>
    </div>
  );
};

export default HeroSection;
