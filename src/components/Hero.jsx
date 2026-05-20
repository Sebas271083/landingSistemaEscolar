import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const bullets = [
  'Sin instalaciones ni servidores',
  'Desde $0 — plan gratuito disponible',
  'Soporte en español incluido',
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 pt-32 pb-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full bg-blue-100/50 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700 mb-6">
              Sistema de Gestion Escolar SaaS
            </span>

            <h1 className="text-5xl font-extrabold tracking-tight text-slate-900 md:text-6xl">
              Administra tu escuela{' '}
              <span className="text-blue-700">desde cualquier lugar</span>
            </h1>

            <p className="mt-6 text-xl text-slate-600 leading-relaxed">
              EduGestion digitaliza la gestion administrativa, academica y financiera de tu institucion educativa. Sin papeles, sin errores, sin complicaciones.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#contacto"
              className="flex items-center gap-2 rounded-2xl bg-blue-700 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-200 hover:bg-blue-800 transition-all hover:scale-105"
            >
              Empezar gratis
              <ArrowRight size={18} />
            </a>
            <a
              href="#funciones"
              className="rounded-2xl border border-slate-200 bg-white px-8 py-4 text-base font-semibold text-slate-700 hover:border-slate-300 transition-all"
            >
              Ver funciones
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8"
          >
            {bullets.map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-slate-500">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                {b}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 mx-auto max-w-5xl"
        >
          <div className="rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-200/60 overflow-hidden">
            <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-3">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-emerald-400" />
              <div className="ml-4 flex-1 rounded-lg bg-slate-100 px-4 py-1.5 text-xs text-slate-400">
                app.edugestion.com.ar
              </div>
            </div>
            <div className="grid grid-cols-12 min-h-[360px]">
              <div className="col-span-2 border-r border-slate-100 bg-slate-50 p-4 hidden md:block">
                {['Dashboard', 'Alumnos', 'Pagos', 'Cursos', 'Docentes', 'Cuotas'].map((item) => (
                  <div
                    key={item}
                    className={`mb-1 rounded-xl px-3 py-2.5 text-xs font-medium ${
                      item === 'Dashboard'
                        ? 'bg-blue-700 text-white'
                        : 'text-slate-500 hover:bg-slate-100'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
              <div className="col-span-12 md:col-span-10 p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: 'Alumnos activos', value: '248', color: 'bg-blue-50 text-blue-700' },
                    { label: 'Cobrado este mes', value: '$182.400', color: 'bg-emerald-50 text-emerald-700' },
                    { label: 'Cuotas pendientes', value: '34', color: 'bg-amber-50 text-amber-700' },
                    { label: 'Deuda total', value: '$48.200', color: 'bg-red-50 text-red-700' },
                  ].map((card) => (
                    <div key={card.label} className={`rounded-2xl p-4 ${card.color}`}>
                      <p className="text-xs font-medium opacity-70">{card.label}</p>
                      <p className="mt-1 text-xl font-bold">{card.value}</p>
                    </div>
                  ))}
                </div>
                <div className="rounded-2xl border border-slate-100 overflow-hidden">
                  <div className="bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Ultimos pagos registrados
                  </div>
                  {[
                    { nombre: 'Juan Garcia', cuota: 'Cuota Mayo', monto: '$4.800', estado: 'Pagado' },
                    { nombre: 'Maria Lopez', cuota: 'Cuota Abril', monto: '$4.800', estado: 'Parcial' },
                    { nombre: 'Carlos Ruiz', cuota: 'Cuota Mayo', monto: '$4.800', estado: 'Pagado' },
                  ].map((row, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between px-4 py-3 border-b last:border-0 border-slate-100 text-sm"
                    >
                      <span className="font-medium text-slate-800">{row.nombre}</span>
                      <span className="text-slate-500 hidden sm:block">{row.cuota}</span>
                      <span className="font-semibold text-slate-800">{row.monto}</span>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                          row.estado === 'Pagado'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {row.estado}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
