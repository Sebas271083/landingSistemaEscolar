import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Users } from 'lucide-react';

const cards = [
  {
    icon: Zap,
    color: 'bg-blue-100 text-blue-700',
    title: 'Todo en un solo lugar',
    description:
      'Alumnos, docentes, pagos, cuotas, cupos, calificaciones y comunicados. Sin apps adicionales, sin hojas de calculo, sin papel.',
  },
  {
    icon: ShieldCheck,
    color: 'bg-emerald-100 text-emerald-700',
    title: 'Seguro y confiable',
    description:
      'Datos encriptados, backups automaticos y acceso por roles. Cada usuario accede solo a lo que necesita.',
  },
  {
    icon: Users,
    color: 'bg-violet-100 text-violet-700',
    title: 'Hecho para LATAM',
    description:
      'Pensado desde cero para escuelas argentinas y latinoamericanas. Soporte en espanol, precios en pesos y adaptable a cada nivel educativo.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function ValueProposition() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
            Por que elegir EduGestion?
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
            Diseñado por educadores, para educadores. Simple de usar, potente cuando lo necesitas.
          </p>
        </div>

        <motion.div
          className="grid gap-8 md:grid-cols-3"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={item}
              className="rounded-3xl border border-slate-100 bg-slate-50 p-8 hover:shadow-lg hover:shadow-slate-100 transition-all"
            >
              <div className={`inline-flex rounded-2xl p-3 ${card.color} mb-5`}>
                <card.icon size={24} strokeWidth={1.8} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{card.title}</h3>
              <p className="text-slate-500 leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
