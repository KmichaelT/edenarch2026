import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsapConfig";

interface ProgressItemProps {
  title: string;
  percentage: number;
}

export default function ProgressBarItem({
  title,
  percentage,
}: ProgressItemProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const bar = barRef.current;
      const value = valueRef.current;

      if (!bar || !value) return;

      gsap.fromTo(
        bar,
        { width: "0%" },
        {
          width: `${percentage}%`,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: bar,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        value,
        { innerText: 0 },
        {
          innerText: percentage,
          duration: 1.5,
          snap: { innerText: 1 },
          ease: "power1.out",
          modifiers: {
            innerText: (val: string) => Math.round(Number(val)).toString(),
          },
          scrollTrigger: {
            trigger: bar,
            start: "top 85%",
            once: true,
          },
        }
      );
    },
    { scope: progressRef }
  );

  return (
    <div className="mb-4" ref={progressRef}>
      <div className="d-flex justify-content-between single-bar-item">
        <h5 className="my-2">{title}</h5>
        <span ref={valueRef} className="bar-parcentage">
          0%
        </span>
      </div>

      <div className="progress" style={{ height: "3px", background: "#eee" }}>
        <div
          ref={barRef}
          className="progress-bar bg-dark"
          role="progressbar"
          style={{ width: "0%" }}
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        ></div>
      </div>
    </div>
  );
}
