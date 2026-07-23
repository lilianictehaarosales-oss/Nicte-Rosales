import React from 'react';
import { PageTab } from '../types';
import { BookOpen, Mail, MapPin, Award, ArrowUpRight } from 'lucide-react';
import { PROFILE_DATA } from '../data';

interface FooterProps {
  setActiveTab: (tab: PageTab) => void;
  onOpenConsultancy: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenConsultancy }) => {
  const handleNav = (tab: PageTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white text-slate-950 flex items-center justify-center rounded-xl font-bold text-xl shadow-xs">
                <BookOpen className="w-5 h-5 text-slate-950" />
              </div>
              <div>
                <span className="font-bold tracking-tight text-xl text-white block">
                  Academic Expert
                </span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block mt-1">
                  Lilia Nicte-Haa Rosales Pérez
                </span>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Estrategias de vanguardia en Ciencias Sociales, Comunicación y Formación por Competencias para instituciones educativas superiores y organizaciones académicas.
            </p>

            <div className="bg-slate-900/90 rounded-2xl p-4 border border-slate-800/80 flex items-start gap-3">
              <Award className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-300 italic leading-relaxed">
                {PROFILE_DATA.quote}
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => handleNav('home')}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Inicio / Propuesta</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('profile')}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Mi Perfil & Trayectoria</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('solutions')}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Soluciones Institucionales</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNav('blog')}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Recursos & Blog</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Consultancy CTA */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Contacto Institucional
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-slate-400" />
                <a href={`mailto:${PROFILE_DATA.email}`} className="hover:text-white transition-colors">
                  {PROFILE_DATA.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span>{PROFILE_DATA.location}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenConsultancy}
                className="w-full bg-white hover:bg-slate-100 text-slate-950 font-semibold py-3 px-6 rounded-full text-sm transition-all flex items-center justify-center gap-2 shadow-xs"
              >
                <span>Agendar Consulta de Cortesía</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Academic Expert — Lilia Nicte-Haa Rosales Pérez. Todos los derechos reservados.</p>
          <div className="flex items-center gap-6">
            <span className="text-slate-400">Excelencia Docente & Liderazgo Académico</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
