import React from 'react';
import { SERVICES_DATA, PROFILE_DATA } from '../data';
import { CheckCircle2, ArrowRight, Calendar, Building2, BookOpen, GraduationCap, Users } from 'lucide-react';

interface SolutionsViewProps {
  onOpenConsultancyWithService: (serviceName: string) => void;
  onOpenConsultancy: () => void;
}

export const SolutionsView: React.FC<SolutionsViewProps> = ({
  onOpenConsultancyWithService,
  onOpenConsultancy
}) => {
  return (
    <div className="space-y-16 pb-16">
      
      {/* HEADER SECTION */}
      <section className="text-center max-w-4xl mx-auto px-4 pt-6 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-800 text-[10px] font-bold tracking-widest uppercase border border-slate-200/80">
          <Building2 className="w-3.5 h-3.5 text-slate-700" />
          <span>Instituciones Educativas</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
          Soluciones Estratégicas para Instituciones Educativas
        </h1>

        <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
          Ofrecemos un enfoque multidisciplinario adaptado a las necesidades específicas de universidades, facultades y centros de formación superior.
        </p>
      </section>

      {/* 3 SERVICES CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => {
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                    {service.id === 'diseno-curricular' && <BookOpen className="w-6 h-6" />}
                    {service.id === 'formacion-docente' && <GraduationCap className="w-6 h-6" />}
                    {service.id === 'consultoria-ccss' && <Users className="w-6 h-6" />}
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {service.shortDescription}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {service.outcomes.map((outcome, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => onOpenConsultancyWithService(service.title)}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-4 rounded-full text-sm transition-all flex items-center justify-center gap-2 shadow-xs"
                  >
                    <span>Solicitar Propuesta</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FEATURED HIGHLIGHT WITH IMAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 items-center">
          
          <div className="lg:col-span-7 p-8 sm:p-12 space-y-6">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">
              Garantía de Rigor
            </span>

            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900">
              Excelencia Académica y Rigor Profesional
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Cada intervención institucional se diseña minuciosamente para garantizar el cumplimiento de los estándares universitarios más exigentes y las normativas de acreditación vigentes.
            </p>

            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Evaluación cualitativa y cuantitativa de planes de estudio y mallas curriculares.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Metodologías activas e interactivas para entornos de aprendizaje presenciales e híbridos.</span>
              </li>
              <li className="flex items-start gap-3 text-sm text-slate-800">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Integración estratégica del análisis de la conducta humana y criminología en planes docentes.</span>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={onOpenConsultancy}
                className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-7 py-3.5 rounded-full text-sm transition-all shadow-xs flex items-center gap-2"
              >
                <span>Solicitar Propuesta Institucional</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-full min-h-[360px]">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd90dza5baGemqmJqJ_gtI9MsRhSXBW67bJPTpY6XY-3Kkyd8UbqBI1x3F-0blBPHW-2m2d4fJ5pkICyIVNsoTUdCIbVSWuRvf9CNYLdUMhozwmLYHHkzvWhGA7SeSPHNW2kidO2mjF-WL3MSqnF2K19ujH2-gdRh0YJKp_TlcDWYu-qglieWBHEH2n1AofoYNR788eoVJpeiWWf6YCc7BJx0LefbHE1EAxVJ8kC3g-4ba2TdNtVfTunv1-cFH5j5f08zRPtAGjF20"
              alt="Universidad o sala de reuniones académica"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/10"></div>
          </div>

        </div>
      </section>

      {/* PRINCIPAL CONSULTANT SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-100/70 border border-slate-200 rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-center gap-8">
          <img
            src={PROFILE_DATA.portraitPhoto}
            alt={PROFILE_DATA.name}
            className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-2 border-slate-200 shadow-sm shrink-0"
          />
          <div className="space-y-3 text-center md:text-left">
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">
              Liderado por
            </span>
            <h3 className="text-2xl font-bold text-slate-900">
              {PROFILE_DATA.name}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              Consultor Educativo especialista en Ciencias Sociales, Criminología y Formación por Competencias. Acompaña a rectores, decanos y directores académicos en la transformación estructural de sus ofertas de grado y posgrado.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 pt-1 text-xs text-slate-600 font-medium">
              <span className="px-3.5 py-1 bg-white rounded-full border border-slate-200">Lic. Criminología</span>
              <span className="px-3.5 py-1 bg-white rounded-full border border-slate-200">Mtra. Formación Docente</span>
              <span className="px-3.5 py-1 bg-white rounded-full border border-slate-200">Didáctica Crítica</span>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM CALL TO ACTION */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-6 shadow-xl border border-slate-800">
          <h2 className="text-2xl sm:text-4xl font-bold">
            ¿Listo para transformar su institución?
          </h2>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            Póngase en contacto directamente para estructurar un plan de trabajo adaptado al calendario académico de su universidad.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenConsultancy}
              className="bg-white hover:bg-slate-100 text-slate-900 font-semibold px-8 py-4 rounded-full text-sm transition-all shadow-xs inline-flex items-center gap-2.5"
            >
              <Calendar className="w-4 h-4" />
              <span>Agendar Consulta de cortesía</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
