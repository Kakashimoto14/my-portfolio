import { LightField } from "./LightField";

/** A giant word cut out of the dark, with the light field showing through the letters. Decorative. */
export function LightWord({ word, className = "" }: { word: string; className?: string }) {
  return (
    <div aria-hidden="true" className={`lightword ${className}`}>
      <LightField />
      <div className="lightword-mask">
        <span>
          {[...word].map((letter, index) => (
            <i key={index} style={{ "--i": index } as React.CSSProperties}>
              {letter}
            </i>
          ))}
        </span>
      </div>
    </div>
  );
}
