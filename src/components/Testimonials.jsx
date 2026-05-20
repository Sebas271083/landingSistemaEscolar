import { motion } from 'framer-motion';
import { Sparkles, Clock, Wrench, HeartHandshake } from 'lucide-react';

const beneficios = [
  {
    icon: Sparkles,
    titulo: 'Acceso completo gratis',
    desc: 'Todos los módulos habilitados sin costo durante el período piloto. Sin tarjeta, sin contrato.',
  },
  {
    icon: Wrench,
    titulo: 'Moldeamos el sistema con vos',
    desc: 'Tu feedback entra directo al roadmap. Las primeras instituciones definen cómo evoluciona el producto.',
  },
  {
    icon: Clock,
    titulo: 'Implementación en 2 semanas',
    desc: 'Nosotros cargamos tus alumnos, configuramos los cursos y capacitamos a tu equipo. Vos solo llegás el lunes.',
  },
  {
    icon: HeartHandshake,
    titulo: 'Soporte personal desde el día 1',
    desc: 'Contacto directo con el equipo de desarrollo, no con un bot. Respondemos en menos de 4 horas.',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-950 py-24">
      <div className="mx-auto max-w-6xl px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-indigo-400 mb-6"
          >
            ✦ Programa piloto — plazas limitadas
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="text-4xl font-extrabold tracking-tight text-white md:text-5xl"
          >
            Sé parte de las primeras
            <br />
            <span className="text-indigo-400">instituciones piloto</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.14 }}
            className="mt-5 text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            EduGestión está listo. Buscamos las primeras instituciones que quieran
            digitalizarse <strong className="text-white font-semibold">sin costo por tiempo limitado</strong> a cambio de
            feedback real que mejore el sistema.
          </motion.p>
        </div>

        {/* Spots counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-14 flex justify-center"
        >
          <div className="inline-flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-900 px-7 py-4">
            <div className="flex gap-1.5">
              {Array.from({ length: 10 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-3 w-3 rounded-full ${i < 3 ? 'bg-slate-600' : 'bg-indigo-500'}`}
                />
              ))}
            </div>
            <div>
              <span className="text-sm font-bold text-white">7 lugares disponibles</span>
              <span className="ml-2 text-sm text-slate-400">de 10 en el piloto</span>
            </div>
          </div>
        </motion.div>

        {/* Benefits grid */}
        <div className="grid gap-5 md:grid-cols-2 mb-14">
          {beneficios.map((b, i) => (
            <motion.div
              key={b.titulo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.09 }}
              className="flex gap-5 rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15">
                <b.icon size={20} className="text-indigo-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">{b.titulo}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{b.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-center"
        >
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-indigo-900/40 transition hover:bg-indigo-500"
          >
            <Sparkles size={16} />
            Quiero ser institución piloto
          </a>
          <p className="mt-4 text-xs text-slate-500">
            Sin costo durante el período piloto · Sin contrato · Cancelás cuando quieras
          </p>
        </motion.div>

      </div>
    </section>
  );
}
