"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";

type HeroFlowerProps = {
  side: "left" | "right";
};

export default function HeroFlower({ side }: HeroFlowerProps) {
  const [touchRipple, setTouchRipple] = useState(0);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.pointerType === "pen") {
      setTouchRipple((value) => value + 1);
    }
  };

  return (
    <div
      className={`hero-flower hero-flower-${side}${touchRipple ? " has-touch-ripple" : ""}`}
      aria-hidden="true"
      onPointerDown={handlePointerDown}
    >
      <span
        className="hero-flower-ripple hero-flower-ripple-one"
        key={`ripple-one-${touchRipple}`}
      />
      <span
        className="hero-flower-ripple hero-flower-ripple-two"
        key={`ripple-two-${touchRipple}`}
      />
      <span
        className="hero-flower-ripple hero-flower-ripple-three"
        key={`ripple-three-${touchRipple}`}
      />
      <Image
        className="hero-flower-image"
        src="/portfolio/flower.webp"
        alt=""
        width={220}
        height={390}
        loading="eager"
      />
    </div>
  );
}
