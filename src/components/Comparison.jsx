import { CheckCircle2, X, Minus } from 'lucide-react';

const rows = [
  { feature: 'Alumnos y legajos digitales', manual: false, otro: 'partial', edu: true },
  { feature: 'Gestion de pagos y cuotas', manual: false, otro: 'partial', edu: true },
  { feature: 'Control de cupos por curso', manual: false, otro: false, edu: true },
  { feature: 'Calificaciones en linea', manual: false, otro: 'partial', edu: true },
  { feature: 'Comunicados por email', manual: false, otro: false, edu: true },
  { feature: 'Dashboard con metricas', manual: false, otro: false, edu: true },
  { feature: 'Multiples roles de usuario', manual: false, otro: 'partial', edu: true },
  { feature: 'Acceso desde cualquier dispositivo', manual: false, otro: true, edu: true },
  { feature: 'Soporte en espanol', manual: false, otro: false, edu: true },
  { feature: 'Sin costo de implementacion', manual: true, otro: false, edu: true },
];

const Cell = ({ value }) => {
  if (value === true) return <CheckCircle2 size={18} className="text-emerald-500 mx-auto" />;
  if (value === false) return <X size={18} className="text-red-400 mx-auto" />;
  return <Minus size={18} className="text-amber-400 mx-auto" />;
};

export default function Comparison() {
  return (
    <section id="comparar" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center mb-14">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700 mb-4">
            Comparacion
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
            EduGestion vs. la competencia
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
            No todas las soluciones son iguales. Compara y decide con informacion.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="px-6 py-5 text-left font-semibold text-slate-600 w-1/2">Caracteristica</th>
                  <th className="px-4 py-5 text-center font-semibold text-slate-500 w-1/6">Gestion manual</th>
                  <th className="px-4 py-5 text-center font-semibold text-slate-500 w-1/6">Otra solucion</th>
                  <th className="px-4 py-5 text-center w-1/6">
                    <span className="font-bold text-blue-700">EduGestion</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-700">{row.feature}</td>
                    <td className="px-4 py-4 text-center">
                      <Cell value={row.manual} />
                    </td>
                    <td className="px-4 py-4 text-center">
                      <Cell value={row.otro} />
                    </td>
                    <td className="px-4 py-4 text-center bg-blue-50/50">
                      <Cell value={row.edu} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-6 text-xs text-slate-400">
          <span className="flex items-center gap-1.5"><CheckCircle2 size={14} className="text-emerald-500" /> Incluido</span>
          <span className="flex items-center gap-1.5"><Minus size={14} className="text-amber-400" /> Parcial / limitado</span>
          <span className="flex items-center gap-1.5"><X size={14} className="text-red-400" /> No disponible</span>
        </div>
      </div>
    </section>
  );
}
