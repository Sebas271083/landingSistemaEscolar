import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Send } from 'lucide-react';

const schema = z.object({
  nombre: z.string().min(2, 'Ingresa tu nombre completo'),
  email: z.string().email('Email invalido'),
  institucion: z.string().min(2, 'Ingresa el nombre de la institucion'),
  alumnos: z.string().min(1, 'Selecciona una opcion'),
  mensaje: z.string().optional(),
});

const rangoAlumnos = [
  { value: '', label: 'Cantidad de alumnos...' },
  { value: '1-50', label: 'Menos de 50 alumnos' },
  { value: '50-200', label: '50 a 200 alumnos' },
  { value: '200-500', label: '200 a 500 alumnos' },
  { value: '500+', label: 'Mas de 500 alumnos' },
];

export default function CTAForm() {
  const [enviado, setEnviado] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (data) => {
    await new Promise((r) => setTimeout(r, 1200));
    console.log('Demo request:', data);
    setEnviado(true);
  };

  return (
    <section id="contacto" className="bg-gradient-to-br from-blue-700 to-blue-900 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-100 mb-6">
              Demo gratuita
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight text-white">
              Descubre como EduGestion puede transformar tu escuela
            </h2>
            <p className="mt-5 text-blue-200 text-lg leading-relaxed">
              Agenda una demo gratuita de 30 minutos. Te mostramos el sistema en vivo y respondemos todas tus preguntas.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                'Demo personalizada segun tu institucion',
                'Sin tarjeta de credito requerida',
                'Respuesta en menos de 24 horas',
                'Migracion de datos incluida',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-blue-100">
                  <CheckCircle2 size={16} className="text-emerald-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl bg-white p-8 shadow-2xl shadow-blue-900/30"
          >
            {enviado ? (
              <div className="text-center py-8">
                <div className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                  <CheckCircle2 size={32} className="text-emerald-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Solicitud recibida</h3>
                <p className="text-slate-500 text-sm">
                  Te contactaremos en menos de 24 horas para coordinar la demo. Revisa tu email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <h3 className="text-xl font-bold text-slate-900 mb-1">Solicitar demo gratuita</h3>
                <p className="text-sm text-slate-400 mb-5">Completar toma menos de 2 minutos.</p>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Nombre completo
                  </label>
                  <input
                    {...register('nombre')}
                    placeholder="Ej: Maria Garcia"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-300 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                  />
                  {errors.nombre && (
                    <p className="mt-1 text-xs text-red-500">{errors.nombre.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Email institucional
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="director@colegio.edu.ar"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-300 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Nombre de la institucion
                  </label>
                  <input
                    {...register('institucion')}
                    placeholder="Ej: Colegio San Martin"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-300 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition"
                  />
                  {errors.institucion && (
                    <p className="mt-1 text-xs text-red-500">{errors.institucion.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Cantidad de alumnos
                  </label>
                  <select
                    {...register('alumnos')}
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition bg-white"
                  >
                    {rangoAlumnos.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                  {errors.alumnos && (
                    <p className="mt-1 text-xs text-red-500">{errors.alumnos.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Mensaje (opcional)
                  </label>
                  <textarea
                    {...register('mensaje')}
                    rows={3}
                    placeholder="Contanos brevemente que necesitas..."
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-700 placeholder:text-slate-300 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-700 py-4 text-sm font-bold text-white hover:bg-blue-800 disabled:opacity-60 transition-all hover:scale-[1.02]"
                >
                  {isSubmitting ? (
                    'Enviando...'
                  ) : (
                    <>
                      <Send size={16} />
                      Solicitar demo gratuita
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
