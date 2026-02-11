"use client";

import Spline from '@splinetool/react-spline';

export default function ImmersiveBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
      {/* 
        Ideally, we would perform a device check here to load a lightweight model for mobile
        or disable 3D entirely if performance is an issue.
        For now, we use a placeholder Spline scene.
      */}
      <Spline scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
      
      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 bg-white/60 dark:bg-black/80 backdrop-blur-[2px]" />
    </div>
  );
}
