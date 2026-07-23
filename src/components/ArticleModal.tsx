import React from 'react';
import { Article } from '../types';
import { X, Clock, Calendar, Bookmark, Share2, Tag, ArrowLeft } from 'lucide-react';
import { PROFILE_DATA } from '../data';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  onOpenConsultancy: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  onOpenConsultancy
}) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs overflow-y-auto animate-in fade-in">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto border border-gray-100 my-auto">
        
        {/* Modal Top Bar */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a Recursos</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => alert('Artículo guardado en marcadores.')}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
              title="Guardar"
            >
              <Bookmark className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: article.title,
                    text: article.excerpt,
                    url: window.location.href
                  });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Enlace copiado al portapapeles');
                }
              }}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors"
              title="Compartir"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Article Content */}
        <div className="p-6 sm:p-10 space-y-8">
          
          {/* Article Header Metadata */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 bg-slate-900 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
                {article.category}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>{article.readTime}</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                <Calendar className="w-3.5 h-3.5" />
                <span>{article.date}</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">
              {article.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal border-l-2 border-slate-900 pl-4 py-1 italic bg-slate-50 rounded-r-lg">
              {article.excerpt}
            </p>
          </div>

          {/* Article Banner Image */}
          <div className="rounded-xl overflow-hidden border border-slate-200 shadow-xs max-h-80">
            <img
              src={article.imageUrl}
              alt={article.imageAlt || article.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Body */}
          <div className="prose prose-slate max-w-none space-y-6 text-slate-800 text-base leading-relaxed">
            {article.content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={idx} className="text-xl font-bold text-slate-900 pt-4 border-b border-slate-200 pb-2">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              return (
                <p key={idx} className="text-slate-700 leading-relaxed">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-2">
            <Tag className="w-4 h-4 text-slate-400 mr-1" />
            {article.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium">
                #{tag}
              </span>
            ))}
          </div>

          {/* Author Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <img
              src={PROFILE_DATA.portraitPhoto}
              alt={PROFILE_DATA.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-xs shrink-0"
            />
            <div className="space-y-2 text-center sm:text-left">
              <div>
                <h4 className="font-bold text-slate-900 text-lg">
                  {PROFILE_DATA.name}
                </h4>
                <p className="text-xs text-slate-500 font-medium">
                  {PROFILE_DATA.title} — {PROFILE_DATA.subtitle}
                </p>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Asesora académica especializada en el diseño de planes de estudio por competencias, criminología y metodologías activas para educación superior.
              </p>
              <div className="pt-1">
                <button
                  onClick={() => {
                    onClose();
                    onOpenConsultancy();
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 hover:underline"
                >
                  <span>Solicitar consultoría directa con la autora</span>
                  <ArrowLeft className="w-3.5 h-3.5 rotate-180" />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
