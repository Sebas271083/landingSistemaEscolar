import { motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

const plans = [
  {
    name: 'Inicial',
    price: 'Gratis',
    sub: 'Siempre gratis',
    description: 'Para escuelas chicas que recién empiezan a digitalizarse.',
    cta: 'Empezar gratis',
    href: '#contacto',
    highlight: false,
    features: [
      { label: 'Hasta 80 alumnos', ok: true },
      { label: '1 usuario administrador', ok: true },
      { label: 'Módulo de alumnos', ok: true },
      { label: 'Módulo de pagos básico', ok: true },
      { label: 'Cursos y cupos', ok: false },
      { label: 'Docentes y materias', ok: false },
      { label: 'Calificaciones', ok: false },
      { label: 'Comunicados por email', ok: false },
      { label: 'Soporte prioritario', ok: false },
    ],
  },
  {
    name: 'Escuela',
    price: '$39.900',
    sub: 'por mes · IVA incluido',
    setup: 'Implementación inicial: $149.000 único pago',
    description: 'Ideal para institutos y colegios que necesitan gestionar toda su operación.',
    cta: 'Solicitar demo',
    href: '#contacto',
    highlight: true,
    badge: 'Más popular',
    features: [
      { label: 'Hasta 1000 alumnos', ok: true },
      { label: 'Usuarios ilimitados por rol', ok: true },
      { label: 'Todos los módulos', ok: true },
      { label: 'Pagos y cuotas avanzado', ok: true },
      { label: 'Cursos y cupos', ok: true },
      { label: 'Docentes y materias', ok: true },
      { label: 'Calificaciones', ok: true },
      { label: 'Comunicados por email', ok: true },
      { label: 'Soporte prioritario', ok: true },
    ],
  },
  {
    name: 'Institucional',
    price: 'Desde $119.900',
    sub: 'por mes · personalizado',
    setup: 'Implementación desde $390.000',
    description: 'Para redes educativas o instituciones con múltiples sedes y necesidades avanzadas.',
    cta: 'Hablar con ventas',
    href: '#contacto',
    highlight: false,
    features: [
      { label: 'Multi-sede / multi-institución', ok: true },
      { label: 'SSO y gestión de accesos', ok: true },
      { label: 'Integraciones a medida', ok: true },
      { label: 'SLA garantizado', ok: true },
      { label: 'Onboarding personalizado', ok: true },
      { label: 'Capacitación para el equipo', ok: true },
      { label: 'Reportes a medida', ok: true },
      { label: 'Facturación electrónica', ok: true },
      { label: 'Soporte dedicado 24/7', ok: true },
    ],
  },
];

export default function Pricing() {
  return (
    <section id="precios" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-14">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700 mb-4">
            Precios
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
            Planes claros, sin sorpresas
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
            Empieza gratis y escala cuando lo necesites. Sin contratos ni permanencias.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3 items-start">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 ${plan.highlight
                  ? 'bg-blue-700 text-white shadow-2xl shadow-blue-200 ring-2 ring-blue-700'
                  : 'border border-slate-200 bg-white'
                }`}
            >
              {plan.badge && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-amber-400 px-4 py-1 text-xs font-bold text-amber-900">
                  {plan.badge}
                </span>
              )}

              <div className="mb-6">
                <p className={`text-xs font-semibold uppercase tracking-widest ${plan.highlight ? 'text-blue-200' : 'text-slate-400'}`}>
                  {plan.name}
                </p>
                <p className={`mt-2 text-4xl font-extrabold ${plan.highlight ? 'text-white' : 'text-slate-900'}`}>
                  {plan.price}
                </p>
                <p className={`text-sm ${plan.highlight ? 'text-blue-200' : 'text-slate-400'}`}>
                  {plan.sub}
                </p>
                {plan.setup && (
                  <p
                    className={`mt-2 text-sm font-medium ${plan.highlight ? 'text-amber-200' : 'text-blue-700'
                      }`}
                  >
                    {plan.setup}
                  </p>
                )}
                <p className={`mt-3 text-sm leading-relaxed ${plan.highlight ? 'text-blue-100' : 'text-slate-500'}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="mb-8 space-y-3">
                {plan.features.map((f) => (
                  <li key={f.label} className="flex items-start gap-3 text-sm">
                    {f.ok ? (
                      <CheckCircle2
                        size={16}
                        className={`mt-0.5 shrink-0 ${plan.highlight ? 'text-blue-200' : 'text-emerald-500'}`}
                      />
                    ) : (
                      <X size={16} className="mt-0.5 shrink-0 text-slate-300" />
                    )}
                    <span className={f.ok ? (plan.highlight ? 'text-white' : 'text-slate-700') : 'text-slate-400'}>
                      {f.label}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={plan.href}
                className={`block w-full rounded-2xl py-3.5 text-center text-sm font-bold transition-all ${plan.highlight
                    ? 'bg-white text-blue-700 hover:bg-blue-50'
                    : 'bg-slate-900 text-white hover:bg-slate-700'
                  }`}
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
