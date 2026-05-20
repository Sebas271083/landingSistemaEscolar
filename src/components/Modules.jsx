import { motion } from 'framer-motion';
import {
  Users,
  BookOpen,
  CreditCard,
  CalendarCheck,
  Bell,
  BarChart3,
  GraduationCap,
  ClipboardList,
} from 'lucide-react';

const modules = [
  {
    icon: Users,
    color: 'bg-blue-100 text-blue-700',
    title: 'Gestion de Alumnos',
    description: 'Legajos digitales, historial academico, documentacion y datos de contacto en un perfil completo.',
  },
  {
    icon: GraduationCap,
    color: 'bg-violet-100 text-violet-700',
    title: 'Docentes y Materias',
    description: 'Asigna docentes a materias y cursos, controla horarios y registra su actividad academica.',
  },
  {
    icon: CreditCard,
    color: 'bg-emerald-100 text-emerald-700',
    title: 'Pagos y Cuotas',
    description: 'Registra cobros, genera cuotas automaticamente, identifica deudores y lleva el historial de pagos.',
  },
  {
    icon: BookOpen,
    color: 'bg-amber-100 text-amber-700',
    title: 'Cursos y Cupos',
    description: 'Crea divisiones, asigna alumnos, controla el cupo maximo y visualiza la ocupacion en tiempo real.',
  },
  {
    icon: CalendarCheck,
    color: 'bg-sky-100 text-sky-700',
    title: 'Ciclos Lectivos',
    description: 'Organiza el año escolar por ciclo lectivo, gestiona inscripciones y cierra el periodo con un clic.',
  },
  {
    icon: ClipboardList,
    color: 'bg-rose-100 text-rose-700',
    title: 'Calificaciones',
    description: 'Los docentes cargan notas por materia y periodo. Los alumnos y padres las consultan de forma instantanea.',
  },
  {
    icon: Bell,
    color: 'bg-orange-100 text-orange-700',
    title: 'Comunicados',
    description: 'Envia avisos, circulares y recordatorios de pago directamente a los padres por email.',
  },
  {
    icon: BarChart3,
    color: 'bg-teal-100 text-teal-700',
    title: 'Reportes y Dashboard',
    description: 'Metricas en tiempo real: cobros del mes, deuda acumulada, alumnos activos y mas desde el panel principal.',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
};

export default function Modules() {
  return (
    <section id="funciones" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-14">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700 mb-4">
            Modulos
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
            Todo lo que tu escuela necesita
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
            Ocho modulos integrados que cubren cada area de la administracion escolar.
          </p>
        </div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
        >
          {modules.map((mod) => (
            <motion.div
              key={mod.title}
              variants={item}
              className="rounded-3xl bg-white border border-slate-100 p-6 hover:shadow-md hover:shadow-slate-100 transition-all group"
            >
              <div className={`inline-flex rounded-2xl p-3 ${mod.color} mb-4 group-hover:scale-110 transition-transform`}>
                <mod.icon size={22} strokeWidth={1.8} />
              </div>
              <h3 className="font-bold text-slate-900 mb-2">{mod.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{mod.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
