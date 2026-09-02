export default function ProductSpecifications({ specifications }) {
  if (!specifications || specifications.length === 0) return null;

  return (
    <div className="overflow-hidden border border-border">
      <table className="w-full border-collapse text-sm">
        <tbody>
          {specifications.map((spec, index) => (
            <tr
              key={spec.label}
              className={index % 2 === 0 ? "bg-surface" : "bg-background"}
            >
              <th
                scope="row"
                className="w-1/2 border-b border-border px-5 py-3.5 text-left font-mono text-xs font-medium uppercase tracking-wide text-muted"
              >
                {spec.label}
              </th>
              <td className="border-b border-border px-5 py-3.5 text-sm font-medium text-primary">
                {spec.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
