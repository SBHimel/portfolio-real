"use client";

import { useState, useEffect } from "react";

interface DeviceOrientationEventWithPermission {
  requestPermission?: () => Promise<"granted" | "denied">;
}

export function useOrientation() {
  const [orientation, setOrientation] = useState({ beta: 0, gamma: 0 });
  const [isSupported] = useState(
    () => typeof window !== "undefined" && typeof DeviceOrientationEvent !== "undefined"
  );

  useEffect(() => {
    if (typeof window === "undefined" || typeof DeviceOrientationEvent === "undefined") {
      return;
    }

    const handleOrientation = (event: DeviceOrientationEvent) => {
      setOrientation({
        beta: event.beta || 0,
        gamma: event.gamma || 0,
      });
    };

    const orientationCtor = DeviceOrientationEvent as unknown as DeviceOrientationEventWithPermission;
    if (typeof orientationCtor.requestPermission !== "function") {
      window.addEventListener("deviceorientation", handleOrientation);
    } else {
      window.addEventListener("deviceorientation", handleOrientation);
    }

    return () => {
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, []);

  return { ...orientation, isSupported };
}
