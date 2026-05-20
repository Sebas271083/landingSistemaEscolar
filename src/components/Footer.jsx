import { GraduationCap, Mail, Phone, MapPin } from 'lucide-react';

const links = {
  Producto: ['Funciones', 'Precios', 'Comparar', 'Seguridad'],
  Recursos: ['Documentacion', 'Blog', 'Soporte', 'Actualizaciones'],
  Empresa: ['Nosotros', 'Contacto', 'Terminos de uso', 'Privacidad'],
};

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5 mb-12">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2 font-bold text-xl text-white mb-4">
              <GraduationCap size={26} strokeWidth={2} />
              EduGestion
            </a>
            <p className="text-sm leading-relaxed max-w-xs">
              Sistema de gestion escolar SaaS para instituciones educativas de LATAM. Moderno, seguro y facil de usar.
            </p>
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail size={14} className="text-blue-400 shrink-0" />
                <span>hola@edugestion.com.ar</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone size={14} className="text-blue-400 shrink-0" />
                <span>+54 9 11 0000-0000</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={14} className="text-blue-400 shrink-0" />
                <span>Buenos Aires, Argentina</span>
              </div>
            </div>
          </div>

          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                {category}
              </p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-sm hover:text-white transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} EduGestion. Todos los derechos reservados.</p>
          <p>Hecho con cariño en Argentina para LATAM</p>
        </div>
      </div>
    </footer>
  );
}
