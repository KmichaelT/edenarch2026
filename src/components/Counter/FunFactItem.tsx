import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";

interface Props {
  value: number;
  label: string;
  duration?: number;
}

export default function FunFactItem({ value, label, duration = 2 }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const box = boxRef.current;
      const number = numberRef.current;

      if (!box || !number) return;

      gsap.from(box, {
        opacity: 0,
        y: 30,
        duration: 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: box,
          start: "top 85%",
          once: true,
        },
      });

      gsap.fromTo(
        number,
        { innerText: 0 },
        {
          innerText: value,
          duration,
          ease: "power2.out",
          snap: { innerText: 1 },
          modifiers: {
            innerText: (val: string) => Math.floor(Number(val)).toString(),
          },
          scrollTrigger: {
            trigger: box,
            start: "top 80%",
            once: true,
          },
        }
      );
    },
    { scope: boxRef }
  );

  return (
    <div className="single-counter-box" ref={boxRef}>
      <p className="counter-number">
        <span ref={numberRef}>0</span>
      </p>
      <h6>{label}</h6>
    </div>
  );
}
