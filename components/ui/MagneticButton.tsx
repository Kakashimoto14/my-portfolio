import type { ReactNode } from "react";
import { Magnet } from "@/components/reactbits/Magnet";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
};

export function MagneticButton({ children, className = "" }: MagneticButtonProps) {
  return (
    <Magnet className="inline-flex" padding={32} magnetStrength={0.16}>
      <span className={className}>{children}</span>
    </Magnet>
  );
}
