"use client";

import FlowLayout from "@/components/layouts/FlowLayout";
import ImmersiveBackground from "@/components/immersive/ImmersiveBackground";

export default function ImmersivePage() {
  return (
    <FlowLayout
      backgroundContent={<ImmersiveBackground />}
      headerContent={
        <div className="text-white font-bold text-xl drop-shadow-md">
            Interactive 3D Experience (PC)
        </div>
      }
      footerContent={
        <div className="text-center text-white/80 p-4">
            Scroll or Click to Navigate
        </div>
      }
    >
      <div className="flex items-center justify-center h-full text-white/90 text-2xl font-light drop-shadow-lg">
        Welcome to the Immersive Flow
      </div>
    </FlowLayout>
  );
}
