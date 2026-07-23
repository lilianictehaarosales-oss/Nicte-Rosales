import React from 'react';
import { PROFILE_DATA } from '../data';
import { GraduationCap, Award, BookOpen, Quote, Sparkles, CheckCircle2, ArrowRight, Compass, Target, Lightbulb, Globe } from 'lucide-react';

interface ProfileViewProps {
  onOpenConsultancy: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onOpenConsultancy }) => {
  return (
    <div className="space-y-12 pb-16">
      
      {/* HEADER */}
      <section className="text-center max-w-4xl mx-auto px-4 pt-6 space-y-3">
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
          Mi Perfil
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
          Trayectoria y Visión Académica
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
          Compromiso con la excelencia docente, el rigor analítico en ciencias sociales y la transformación del aprendizaje superior.
        </p>
      </section>

      {/* TWO COLUMN LAYOUT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* SIDEBAR (LEFT COLUMN) */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-6">
              
              {/* Photo & Name */}
              <div className="text-center space-y-4">
                <div className="relative inline-block">
                  <img
                    src={PROFILE_DATA.portraitPhoto}
                    alt={PROFILE_DATA.name}
                    className="w-40 h-40 sm:w-48 sm:h-48 mx-auto rounded-2xl object-cover border-2 border-slate-200 shadow-sm"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-slate-900 text-white p-2 rounded-xl shadow-xs">
                    <Sparkles className="w-4 h-4 text-blue-300" />
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    {PROFILE_DATA.name}
                  </h2>
                  <p className="text-xs text-slate-600 font-semibold mt-1">
                    {PROFILE_DATA.title} — {PROFILE_DATA.subtitle}
                  </p>
                </div>
              </div>

              {/* Formación Académica */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-slate-700" />
                  <span>Formación Académica</span>
                </h3>

                <div className="space-y-3">
                  {PROFILE_DATA.degrees.map((deg, idx) => (
                    <div key={idx} className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                      <p className="text-xs font-bold text-slate-900">{deg.degree}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{deg.institution}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Áreas de Enfoque */}
              <div className="pt-4 border-t border-slate-100 space-y-3">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Award className="w-4 h-4 text-slate-700" />
                  <span>Áreas de Enfoque</span>
                </h3>

                <div className="flex flex-wrap gap-2">
                  {PROFILE_DATA.focusAreas.map((area, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 bg-slate-900 text-white rounded-full text-xs font-medium shadow-2xs"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA button */}
              <div className="pt-2">
                <button
                  onClick={onOpenConsultancy}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-4 rounded-full text-xs transition-all shadow-xs flex items-center justify-center gap-2"
                >
                  <span>Solicitar reunión académica</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>

          {/* MAIN CONTENT (RIGHT COLUMN) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Propósito Intelectual Card */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xs space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold border border-slate-200">
                <Compass className="w-3.5 h-3.5 text-slate-700" />
                <span>Propósito Intelectual</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                La Intersección entre Criminología, Didáctica y Formación por Competencias
              </h2>

              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-base space-y-4">
                <p>
                  Mi trayectoria se define por la intersección entre el análisis riguroso de la conducta humana y la arquitectura de procesos de aprendizaje significativos. Con una base sólida en Criminología y una especialización profunda en Formación Docente, mi visión trasciende la mera instrucción.
                </p>
                <p>
                  Entiendo la educación como una herramienta de transformación social. Mi enfoque en las Ciencias Sociales y la Comunicación permite desglosar estructuras complejas para hacerlas accesibles, fomentando un pensamiento crítico que es vital en el panorama académico contemporáneo.
                </p>
              </div>
            </div>

            {/* Metodología de Trabajo 4-Grid */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200 shadow-xs space-y-6">
              <h2 className="text-2xl font-bold text-slate-900">
                Metodología de Trabajo
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg">Análisis Estructural</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Evaluación cualitativa y cuantitativa de necesidades instruccionales y perfiles de egreso.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg">Comunicación Estratégica</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Desarrollo de habilidades de elocuencia y empatía instruccional para un liderazgo docente de alto impacto.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg">Diseño Curricular</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Estructuración de mapas de competencias, contenidos teóricos y sistemas de evaluación continua.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2">
                  <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                    <Globe className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-lg">Visión Social</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Aplicación de teorías criminológicas y sociológicas para responder a las dinámicas comunitarias actuales.
                  </p>
                </div>

              </div>
            </div>

            {/* QUOTE BLOCK */}
            <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-lg border border-slate-900 space-y-4">
              <Quote className="w-12 h-12 text-slate-700/50 absolute top-6 right-6" />
              <p className="text-xl sm:text-2xl font-light italic text-slate-200 leading-relaxed max-w-2xl">
                {PROFILE_DATA.quote}
              </p>
              <div className="pt-2">
                <span className="text-[10px] uppercase tracking-widest text-blue-300 font-bold block">
                  Filosofía de Enseñanza
                </span>
                <span className="text-sm text-slate-300">
                  {PROFILE_DATA.name}
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
