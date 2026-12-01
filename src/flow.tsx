import styles from "./flow.module.css";

type FlowProps = {
  nodes: string[];
  edges: string[];
  variant?: "card" | "panel";
};

/**
 * A readable vertical pipeline: each node sits on a connected rail, and the
 * edge label describes the hop to the next node. Replaces the old scattered
 * absolute-positioned pseudo-diagram so nothing overlaps at any width.
 */
export function Flow({ nodes, edges, variant = "card" }: FlowProps) {
  return (
    <ol className={`${styles.track} ${variant === "panel" ? styles.panel : ""}`}>
      {nodes.map((node, index) => {
        const edge = index < nodes.length - 1 ? edges[index] : undefined;
        return (
          <li key={node} className={styles.step}>
            <span className={styles.rail} aria-hidden>
              <span className={styles.knot} />
            </span>
            <span className={styles.content}>
              <span className={styles.name}>{node}</span>
              {edge && <span className={styles.edge}>{edge}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
