import type { ComparisonTable as CT } from "../types";
import { useI18n } from "../i18n";

export default function ComparisonTable({ table }: { table: CT }) {
  const { t } = useI18n();
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-slate-100 text-left">
            {table.columns.map((c, i) => (
              <th key={i} className="border border-slate-200 px-3 py-2 font-semibold text-slate-700">
                {t(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, ri) => (
            <tr key={ri} className={ri % 2 ? "bg-white" : "bg-slate-50/50"}>
              {row.cells.map((cell, ci) => (
                <td
                  key={ci}
                  className={`border border-slate-200 px-3 py-2 align-top ${ci === 0 ? "font-semibold text-slate-800" : "text-slate-600"}`}
                >
                  {t(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
