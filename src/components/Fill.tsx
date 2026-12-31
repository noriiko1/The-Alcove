import type { Fill as FillValue, Link } from "../content/types";
import { isTodo } from "../content/types";
import styles from "./Fill.module.css";

export function Todo({ children }: { children: string }) {
  return <span className={styles.todo}>[TODO: {children}]</span>;
}

/** Prints a value, or its visible placeholder when it is still missing. */
export function Fill({ value }: { value: FillValue<string> }) {
  return isTodo(value) ? <Todo>{value.todo}</Todo> : value;
}

/** A link, a plain note saying why there is no link, or a placeholder. */
export function FillLink({
  label,
  link,
  className,
}: {
  label: string;
  link: FillValue<Link>;
  className?: string;
}) {
  if (isTodo(link)) {
    return (
      <span className={className}>
        {label} <Todo>{link.todo}</Todo>
      </span>
    );
  }
  if ("unavailable" in link) {
    return (
      <span className={className}>
        {label}: {link.unavailable}
      </span>
    );
  }
  return (
    <a className={className} href={link.href}>
      {label}
    </a>
  );
}
