import React, { useState } from 'react';
import { ARTICLES_DATA, CATEGORIES_WITH_COUNTS, POPULAR_TAGS, PROFILE_DATA } from '../data';
import { Article } from '../types';
import { Search, Clock, Calendar, ArrowRight, Tag, Mail, Sparkles, Check, ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';

interface BlogViewProps {
  onSelectArticle: (article: Article) => void;
  onOpenConsultancy: () => void;
}

export const BlogView: React.FC<BlogViewProps> = ({ onSelectArticle, onOpenConsultancy }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState<boolean>(false);
  const [activePage, setActivePage] = useState<number>(1);

  const featuredArticle = ARTICLES_DATA.find((a) => a.isFeatured) || ARTICLES_DATA[0];

  // Filter articles
  const filteredArticles = ARTICLES_DATA.filter((article) => {
    const matchesCategory = selectedCategory === 'Todas' || article.category === selectedCategory;
    const matchesQuery =
      searchQuery === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSubmitted(true);
      setTimeout(() => {
        setNewsletterEmail('');
      }, 3000);
    }
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* HEADER */}
      <section className="text-center max-w-4xl mx-auto px-4 pt-6 space-y-3">
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
          Recursos Académicos
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 leading-tight tracking-tight">
          Pensamiento y Recursos Educativos
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
          Publicaciones, análisis y reflexiones sobre la evolución del diseño curricular, las ciencias sociales y la práctica docente contemporánea.
        </p>
      </section>

      {/* FEATURED POST BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-all grid grid-cols-1 lg:grid-cols-12 items-stretch">
          
          <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-slate-900 text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {featuredArticle.category}
                </span>
                <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{featuredArticle.readTime}</span>
                </div>
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 leading-tight">
                {featuredArticle.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {featuredArticle.excerpt}
              </p>
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={() => onSelectArticle(featuredArticle)}
                className="bg-slate-900 hover:bg-slate-800 text-white font-medium px-6 py-3 rounded-full text-sm transition-all shadow-xs flex items-center gap-2"
              >
                <span>Leer artículo completo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px]">
            <img
              src={featuredArticle.imageUrl}
              alt={featuredArticle.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* MAIN LAYOUT: ARTICLES + SIDEBAR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* MAIN ARTICLES COLUMN */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Category Filter Pills & Search */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              
              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                <button
                  onClick={() => setSelectedCategory('Todas')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedCategory === 'Todas'
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Todas
                </button>
                {CATEGORIES_WITH_COUNTS.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
                      selectedCategory === cat.name
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

            </div>

            {/* Articles List */}
            <div className="space-y-6">
              {filteredArticles.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
                  <BookOpen className="w-8 h-8 text-slate-400 mx-auto" />
                  <p className="text-base font-semibold text-slate-800">No se encontraron artículos</p>
                  <p className="text-xs text-slate-500">Pruebe ajustando el filtro de categoría o término de búsqueda.</p>
                  <button
                    onClick={() => {
                      setSelectedCategory('Todas');
                      setSearchQuery('');
                    }}
                    className="mt-2 text-xs font-semibold text-slate-900 underline"
                  >
                    Ver todas las publicaciones
                  </button>
                </div>
              ) : (
                filteredArticles.map((article) => (
                  <div
                    key={article.id}
                    className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md transition-all grid grid-cols-1 md:grid-cols-12 gap-6 items-center group cursor-pointer"
                    onClick={() => onSelectArticle(article)}
                  >
                    <div className="md:col-span-4 rounded-xl overflow-hidden h-44 border border-slate-100">
                      <img
                        src={article.imageUrl}
                        alt={article.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="md:col-span-8 space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-0.5 bg-slate-100 text-slate-800 rounded-md text-[11px] font-semibold uppercase">
                          {article.category}
                        </span>
                        <div className="flex items-center gap-1 text-[11px] text-slate-500 font-medium">
                          <Clock className="w-3 h-3" />
                          <span>{article.readTime}</span>
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-slate-700 transition-colors">
                        {article.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                        {article.excerpt}
                      </p>

                      <div className="pt-2 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:translate-x-1 transition-transform">
                          <span>Leer artículo</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium">{article.date}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Pagination Controls */}
            <div className="pt-4 flex items-center justify-between text-xs text-slate-600 border-t border-slate-200">
              <span>Mostrando 1-{filteredArticles.length} de {filteredArticles.length} artículos</span>
              <div className="flex items-center gap-2">
                <button
                  disabled={activePage === 1}
                  onClick={() => setActivePage(1)}
                  className="p-2 bg-white border border-slate-200 rounded-lg disabled:opacity-40 hover:bg-slate-50"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-3 py-1 bg-slate-900 text-white rounded-lg font-semibold">1</span>
                <button
                  disabled
                  className="p-2 bg-white border border-slate-200 rounded-lg disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

          {/* SIDEBAR COLUMN */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Search Box */}
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs space-y-3">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Buscar Recursos
              </label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Buscar palabras clave..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900"
                />
              </div>
            </div>

            {/* Author Profile Widget */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center gap-4">
                <img
                  src={PROFILE_DATA.portraitPhoto}
                  alt={PROFILE_DATA.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-slate-200 shadow-xs shrink-0"
                />
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">
                    {PROFILE_DATA.name}
                  </h4>
                  <p className="text-[11px] text-slate-600 font-semibold mt-0.5">
                    Fundadora & Consultora
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Especialista en desarrollo curricular por competencias, investigación sociocriminológica y formación activa de docentes.
              </p>
              <button
                onClick={onOpenConsultancy}
                className="w-full bg-slate-900 text-white hover:bg-slate-800 font-medium py-2 rounded-full text-xs transition-colors shadow-xs"
              >
                Contactar a la Autora
              </button>
            </div>

            {/* Categories List Widget */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
              <h4 className="font-bold text-slate-900 text-base border-b border-slate-100 pb-2">
                Categorías
              </h4>
              <ul className="space-y-2 text-xs">
                {CATEGORIES_WITH_COUNTS.map((cat) => (
                  <li key={cat.name}>
                    <button
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`w-full flex items-center justify-between py-1.5 px-3 rounded-xl transition-colors ${
                        selectedCategory === cat.name
                          ? 'bg-slate-900 text-white font-semibold'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                        selectedCategory === cat.name ? 'bg-slate-800 text-blue-300' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {cat.count}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter Widget */}
            <div className="bg-slate-950 text-white rounded-2xl p-6 space-y-4 shadow-md border border-slate-900">
              <div className="flex items-center gap-2 text-blue-300 text-[10px] font-bold uppercase tracking-widest">
                <Mail className="w-4 h-4" />
                <span>Perspectiva Semanal</span>
              </div>

              <h4 className="font-bold text-lg text-white">
                Boletín Académico
              </h4>

              <p className="text-xs text-slate-300 leading-relaxed">
                Suscríbase para recibir análisis periódicos sobre innovación educativa, didáctica por competencias y tendencias universitarias.
              </p>

              {newsletterSubmitted ? (
                <div className="bg-emerald-950/80 border border-emerald-700 rounded-xl p-3 text-xs text-emerald-200 flex items-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>¡Suscripción confirmada! Gracias por unirse.</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="space-y-2">
                  <input
                    type="email"
                    required
                    placeholder="Su correo institucional"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-white"
                  />
                  <button
                    type="submit"
                    className="w-full bg-white hover:bg-slate-100 text-slate-900 font-semibold py-2.5 rounded-full text-xs transition-colors shadow-xs"
                  >
                    Suscribirse
                  </button>
                </form>
              )}
            </div>

            {/* Popular Tags Widget */}
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-3">
              <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2">
                Etiquetas Frecuentes
              </h4>
              <div className="flex flex-wrap gap-2">
                {POPULAR_TAGS.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="px-3 py-1 bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-700 rounded-full text-[11px] font-medium transition-colors"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
