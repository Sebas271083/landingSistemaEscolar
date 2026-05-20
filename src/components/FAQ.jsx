import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const items = [
  {
    q: '¿Cuanto tiempo toma implementar EduGestion?',
    a: 'En menos de un dia laboral tu institucion puede estar operativa. El proceso de alta, configuracion inicial y carga de datos es guiado paso a paso. Para escuelas grandes ofrecemos onboarding personalizado.',
  },
  {
    q: '¿Mis datos estan seguros en la nube?',
    a: 'Si. Todos los datos se almacenan con encriptacion en reposo y en transito. Realizamos backups automaticos diarios y nuestros servidores cumplen con los mas altos estandares de seguridad de la region.',
  },
  {
    q: '¿Necesito instalar algo en las computadoras del colegio?',
    a: 'No. EduGestion es 100% web. Funciona desde cualquier navegador moderno en computadoras, tablets y celulares. No requiere instalacion ni mantenimiento de software.',
  },
  {
    q: '¿Puedo migrar desde una planilla de Excel?',
    a: 'Si. Ofrecemos una herramienta de importacion masiva desde Excel/CSV para alumnos, docentes y cuotas. El equipo de soporte te acompaña durante el proceso de migracion.',
  },
  {
    q: '¿Que pasa si necesito una funcion que no esta disponible?',
    a: 'Nuestro equipo recibe sugerencias de mejoras de los usuarios. Muchas funcionalidades actuales nacieron de pedidos de clientes. Escribinos y lo evaluamos.',
  },
  {
    q: '¿Hay contrato de permanencia?',
    a: 'No. Puedes cancelar en cualquier momento. El plan mensual se factura mes a mes y no tiene penalidades por cancelacion. El plan anual tiene descuento del 20%.',
  },
  {
    q: '¿El sistema funciona para jardines, primaria y secundaria?',
    a: 'Si. EduGestion esta disenado para adaptarse a cualquier nivel educativo. Podes configurar cursos, divisiones y ciclos segun la estructura de tu institucion.',
  },
];

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-slate-100 last:border-0">
      <button
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="font-semibold text-slate-800 text-sm sm:text-base">{item.q}</span>
        <span className="shrink-0 text-slate-400">
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-slate-500 leading-relaxed">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-14">
          <span className="inline-block rounded-full bg-blue-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-blue-700 mb-4">
            FAQ
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">
            Preguntas frecuentes
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Si no encuentras lo que buscas, <a href="#contacto" className="text-blue-700 font-medium hover:underline">escribinos</a>.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white px-8 shadow-sm">
          {items.map((item) => (
            <FAQItem key={item.q} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
