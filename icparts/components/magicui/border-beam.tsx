import * as React from "react";
import { cn } from "@/lib/utils";

interface BorderBeamProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: number;
  duration?: number;
  delay?: number;
  className?: string;
  initialOffset?: number;
}

export function BorderBeam({
  size = 96,
  duration = 3000,
  delay = 0,
  className,
  initialOffset = 0,
  ...props
}: BorderBeamProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    const update = (time: number) => {
      const offset = ((time + delay) / duration) * size + initialOffset;
      el.style.backgroundPosition = `${offset}px ${offset}px`;
      requestAnimationFrame(update);
    };

    const frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [duration, delay, size, initialOffset]);

  return (
    <div
      ref={ref}
      className={cn(
        "pointer-events-none absolute -inset-[1px] rounded-[inherit] border border-transparent bg-[linear-gradient(115deg,theme(colors.purple.500),theme(colors.blue.500),theme(colors.pink.500))] bg-[length:200%_200%] p-px opacity-75",
        className
      )}
      {...props}
    />
  );
}
