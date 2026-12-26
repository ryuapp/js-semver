import styles from "../playground.module.css";
import type { ReactNode } from "react";

type AnnotatedTextProps = {
  children: ReactNode;
};

export function AnnotatedText({ children }: AnnotatedTextProps) {
  return (
    <>
      <svg className={styles.filter} aria-hidden="true">
        <defs>
          <filter
            id="annotated-text-rough"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency={0.035}
              numOctaves={2}
              seed={11}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={1.5}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <span className={styles.annotation}>
        {children}
        <svg
          aria-hidden="true"
          viewBox="0 0 140 10"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M3,6 C40,3 100,3 137,5"
            stroke="currentColor"
            strokeWidth={2.4}
            strokeLinecap="round"
            fill="none"
            filter="url(#annotated-text-rough)"
          />
        </svg>
      </span>
    </>
  );
}
