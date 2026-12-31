import type { Post, PostTable as Table } from "../_posts";

/** Headline numbers from a post's `stats` frontmatter, shown as a grid of tiles. */
export function PostStats({ stats }: { stats: NonNullable<Post["stats"]> }) {
  return (
    <dl className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex flex-col-reverse justify-end rounded-2xl bg-neutral-900 p-5 md:p-7 text-white"
        >
          <dt className="mt-2 text-sm text-neutral-300">{s.label}</dt>
          <dd className="brand-serif text-2xl sm:text-3xl md:text-4xl text-gold">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A small table from a section's `table` frontmatter. The last column is right-aligned. */
export function PostTable({ table }: { table: Table }) {
  const last = table.columns.length - 1;
  const align = (i: number) => (i === last ? "text-right" : "text-left");

  return (
    <table className="mt-5 w-full border-collapse text-sm text-neutral-700">
      <caption className="caption-bottom pt-3 text-left text-xs text-neutral-500">
        {table.caption}
      </caption>
      <thead>
        <tr className="border-b border-neutral-300">
          {table.columns.map((c, i) => (
            <th key={c} scope="col" className={`py-2 font-semibold text-neutral-900 ${align(i)}`}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      {table.groups.map((g) => (
        <tbody key={g.label}>
          <tr>
            <th
              scope="rowgroup"
              colSpan={table.columns.length}
              className="pt-4 pb-1 text-left text-xs font-medium uppercase tracking-wide text-neutral-500"
            >
              {g.label}
            </th>
          </tr>
          {g.rows.map((row) => (
            <tr key={row[0]} className="border-b border-neutral-200">
              {row.map((cell, i) => (
                <td key={i} className={`py-2 ${align(i)} ${i === last ? "tabular-nums" : ""}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      ))}
    </table>
  );
}
