import clsx from "clsx";
import css from "./Button.module.css";

interface ButtonProps {
  variant?: "primary" | "secondary";
  text: string;
}

export default function Button({ variant, text }: ButtonProps) {
  // const onClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  //   alert(e.target);
  // };
  return (
    <button
      onClick={(e: React.MouseEvent<HTMLButtonElement>) => alert(e.target)}
      className={clsx(css.button, variant && css[variant])}
    >
      {text}
    </button>
  );
}
