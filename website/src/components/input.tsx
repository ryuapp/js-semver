import styles from "./input.module.css";
import type { ChangeEvent, ReactNode } from "react";

type FieldTone = "default" | "good" | "bad";

type BaseFieldProps = {
  id: string;
  label: string;
  value: string;
  placeholder?: string;
  tone?: FieldTone;
  detail: ReactNode;
  trailingVisual?: ReactNode;
  onValueChange: (value: string) => void;
};

type InputFieldProps = BaseFieldProps & {
  multiline?: false;
};

type TextareaFieldProps = BaseFieldProps & {
  multiline: true;
  rows?: number;
};

type FieldProps = InputFieldProps | TextareaFieldProps;

export function Input(props: FieldProps) {
  const { id } = props;
  const error = props.tone === "bad";
  const detailId = `${id}-detail`;

  const controlProps = {
    id,
    className: styles.control,
    "aria-describedby": detailId,
    "aria-invalid": error,
    spellCheck: false,
    autoComplete: "off",
    autoCapitalize: "off",
    placeholder: props.placeholder,
    value: props.value,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      props.onValueChange(event.currentTarget.value),
  };

  return (
    <div className={styles.field} data-tone={props.tone ?? "default"}>
      <label htmlFor={id}>{props.label}</label>
      {props.multiline ? (
        <textarea {...controlProps} rows={props.rows ?? 3} />
      ) : (
        <span className={styles.wrapper}>
          <input {...controlProps} />
          {renderTrailingVisual(props.trailingVisual)}
        </span>
      )}
      <div className={styles.detail} id={detailId}>
        {props.detail}
      </div>
    </div>
  );
}

function renderTrailingVisual(trailingVisual?: ReactNode) {
  if (!trailingVisual) {
    return null;
  }

  return <span className={styles.icon}>{trailingVisual}</span>;
}
