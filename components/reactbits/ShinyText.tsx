type ShinyTextProps = {
  text: string;
  className?: string;
  disabled?: boolean;
};

export function ShinyText({ text, className = "", disabled = false }: ShinyTextProps) {
  if (disabled) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span
      className={`inline-block bg-[linear-gradient(110deg,#94a3b8_0%,#f8fafc_18%,#7dd3fc_34%,#94a3b8_52%)] bg-[length:240%_100%] bg-clip-text text-transparent motion-safe:animate-[shinyText_4.8s_linear_infinite] ${className}`}
    >
      {text}
    </span>
  );
}
