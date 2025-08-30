import clsx from "clsx";
import css from "./Alert.module.css";

interface AlertProps {
  type?: "success" | "error";
}

export default function Alert({ type }: AlertProps) {
  let message = "This is a default alert text";

  if (type === "success") {
    message = "This is a success alert text";
  } else if (type === "error") {
    message = "This is an error alert text";
  }

  return <p className={clsx(css.alert, type && css[type])}>{message}</p>;
}
