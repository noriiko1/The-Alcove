import type { Feature } from "../content/types";
import { Fill } from "./Fill";
import styles from "./SpecSidebar.module.css";

/** The data plate riveted to the page. */
export function SpecSidebar({ specs }: { specs: Feature["specs"] }) {
  return (
    <aside className={styles.plate} aria-labelledby="specs">
      <h2 id="specs">Tech specs</h2>
      <dl>
        {specs.map(({ label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <Fill value={value} />
            </dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
