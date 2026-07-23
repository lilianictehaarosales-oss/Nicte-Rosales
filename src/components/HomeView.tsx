import React from 'react';
import { PageTab } from '../types';
import { PROFILE_DATA, SERVICES_DATA } from '../data';
import { ArrowRight, Award, BookOpen, Users, CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';

interface HomeViewProps {
  setActiveTab: (tab: PageTab) => void;
  onOpenConsultancy: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ setActiveTab, onOpenConsultancy }) => {
  return (
    <div className="space-y-20 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:py-16 academic-grid bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Text & CTA */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-[10px] font-bold tracking-widest uppercase shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-blue-300" />
                <span>Liderazgo Intelectual</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.15]">
                {PROFILE_DATA.name}: <span className="font-light text-slate-700">Excelencia Docente</span> y Liderazgo Académico
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-2xl">
                Estrategias en Ciencias Sociales, Comunicación y Formación por Competencias para la educación del siglo XXI.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={onOpenConsultancy}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-7 py-3.5 rounded-full text-sm transition-all shadow-xs flex items-center gap-2.5 active:scale-95"
                >
                  <span>Solicitar Consultoría</span>
                  <ArrowRight className="w-4 h-4 text-slate-300" />
                </button>

                <button
                  onClick={() => {
                    setActiveTab('solutions');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white hover:bg-slate-100 border border-slate-200 text-slate-900 font-medium px-7 py-3.5 rounded-full text-sm transition-all shadow-2xs flex items-center gap-2"
                >
                  <span>Ver Soluciones</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 border-t border-slate-200/80 flex flex-wrap items-center gap-6 text-xs text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Acreditación Institucional</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Diseño por Competencias</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Criminología & CC.SS.</span>
                </div>
              </div>
            </div>

            {/* Right Column: Featured Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative bg-white rounded-3xl overflow-hidden shadow-xl border-4 border-slate-900">
                  <img
                    src={PROFILE_DATA.mainPhoto}
                    alt={PROFILE_DATA.name}
                    className="w-full h-[460px] object-cover object-top hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-6 text-white">
                    <span className="text-[10px] uppercase tracking-widest text-blue-300 font-bold block">
                      Consultor Principal
                    </span>
                    <h3 className="font-bold text-xl text-white mt-0.5">
                      {PROFILE_DATA.name}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1">
                      Lic. en Criminología · Maestría en Formación Docente
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PROPUESTA DE VALOR SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
            Propuesta de Valor
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-snug">
            Elevamos los estándares académicos mediante metodologías probadas y un enfoque centrado en el desarrollo humano.
          </h2>
        </div>

        {/* 3 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs hover:shadow-md transition-all space-y-4 group">
            <div className="w-12 h-12 bg-slate-100 text-slate-900 rounded-xl flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Innovación Curricular
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Transformamos planes de estudio tradicionales en estructuras dinámicas por competencias, asegurando pertinencia y calidad evaluable.
            </p>
            <button
              onClick={() => {
                setActiveTab('solutions');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:translate-x-1 transition-transform"
            >
              <span>Saber más</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs hover:shadow-md transition-all space-y-4 group">
            <div className="w-12 h-12 bg-slate-100 text-slate-900 rounded-xl flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Liderazgo Académico
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Empoderamos a cuerpos docentes y directivos mediante programas intensivos de alta dirección pedagógica e inteligencia comunicativa.
            </p>
            <button
              onClick={() => {
                setActiveTab('solutions');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:translate-x-1 transition-transform"
            >
              <span>Saber más</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs hover:shadow-md transition-all space-y-4 group">
            <div className="w-12 h-12 bg-slate-100 text-slate-900 rounded-xl flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-colors">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Especialidad en Ciencias Sociales
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Integración interdisciplinaria de criminología, sociología y oratoria para resolver retos complejos en la educación contemporánea.
            </p>
            <button
              onClick={() => {
                setActiveTab('profile');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:translate-x-1 transition-transform"
            >
              <span>Ver trayectoria</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* STATS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 text-white rounded-3xl py-14 px-8 border border-slate-900 shadow-xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-slate-800">
            {PROFILE_DATA.stats.map((stat, idx) => (
              <div key={idx} className="pt-4 md:pt-0 space-y-1">
                <span className="block font-light text-4xl sm:text-5xl text-white tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block mt-2">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl border border-slate-800 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-left">
            <span className="text-[10px] uppercase tracking-widest text-blue-300 font-bold">
              Transformación Educativa
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold">
              ¿Desea optimizar la calidad académica de su institución?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Agende una sesión diagnóstica confidencial para explorar oportunidades de actualización curricular y fortalecimiento docente.
            </p>
          </div>

          <div className="shrink-0 w-full lg:w-auto">
            <button
              onClick={onOpenConsultancy}
              className="w-full lg:w-auto bg-white hover:bg-slate-100 text-slate-900 font-semibold px-8 py-4 rounded-full text-sm transition-all shadow-xs flex items-center justify-center gap-2"
            >
              <span>Agendar Consulta de Cortesía</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
