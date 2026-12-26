import styles from "./result-card.module.css";
import type { ReactNode } from "react";
import { Check, CircleAlert } from "lucide-react";

export type CardTone = "good" | "bad" | "neutral";

type ResultCardProps = {
  title?: string;
  tone: CardTone;
  label?: string;
  detail?: ReactNode;
  icon?: ReactNode;
};

export function ResultCard({
  title,
  tone,
  label,
  detail,
  icon,
}: ResultCardProps) {
  const StatusIcon =
    tone === "good" ? Check : tone === "bad" ? CircleAlert : null;

  return (
    <div className={styles.card}>
      <header>
        {title ? (
          <h3>
            {icon}
            {title}
          </h3>
        ) : (
          <span />
        )}
        {label && (
          <span className={styles.status} data-tone={tone}>
            {StatusIcon && (
              <StatusIcon aria-hidden="true" size={14} strokeWidth={2} />
            )}
            {label}
          </span>
        )}
      </header>
      {detail && <p>{detail}</p>}
    </div>
  );
}
