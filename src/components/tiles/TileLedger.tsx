/**
 * @jsxImportSource react
 *
 * Pinned so this component can be rendered in a unit test: the Playwright
 * runner compiles JSX to its own element format unless a file names React
 * explicitly. Matches tsconfig's `react-jsx`, so it is a no-op for Next.
 */
import type { ProjectCore } from "@/content/projects/schema";

type TileLedgerProps = {
  links: ProjectCore["links"];
  stack: ProjectCore["stack"];
};

/**
 * Curated ledger line shown on a private-source featured tile in place of
 * build-time GitHub Enrichment (ADR 0004). Dressed in the chrome's electric
 * lime rather than the project's palette — it is the site reporting on the
 * project, not part of the project's identity.
 *
 * Rendered as plain text because the enclosing Chameleon tile is already a
 * single link to the case study.
 */
export default function TileLedger({ links, stack }: TileLedgerProps) {
  if (links.repo?.trim()) return null;

  const hasDemo = Boolean(links.demo?.trim());
  const chips = stack.slice(0, 3);

  return (
    <p className="tile-ledger">
      <span className="tile-ledger__figure">Private source</span>
      {hasDemo ? <span className="tile-ledger__figure">Live demo</span> : null}
      {chips.map((item) => (
        <span className="tile-ledger__chip" key={item}>
          {item}
        </span>
      ))}
    </p>
  );
}
