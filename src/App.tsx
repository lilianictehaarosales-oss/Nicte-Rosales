import React, { useState } from 'react';
import { PageTab, Article } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { SolutionsView } from './components/SolutionsView';
import { ProfileView } from './components/ProfileView';
import { BlogView } from './components/BlogView';
import { ConsultancyModal } from './components/ConsultancyModal';
import { ArticleModal } from './components/ArticleModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<PageTab>('home');
  const [isConsultancyOpen, setIsConsultancyOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const handleOpenConsultancy = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    } else {
      setPreselectedService('Diseño Curricular');
    }
    setIsConsultancyOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-slate-200 selection:text-slate-900">
      
      {/* Sticky Header / Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenConsultancy={() => handleOpenConsultancy()}
      />

      {/* Main View Area */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <HomeView
            setActiveTab={setActiveTab}
            onOpenConsultancy={() => handleOpenConsultancy()}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            onOpenConsultancy={() => handleOpenConsultancy()}
          />
        )}

        {activeTab === 'solutions' && (
          <SolutionsView
            onOpenConsultancyWithService={(service) => handleOpenConsultancy(service)}
            onOpenConsultancy={() => handleOpenConsultancy()}
          />
        )}

        {activeTab === 'blog' && (
          <BlogView
            onSelectArticle={(article) => setSelectedArticle(article)}
            onOpenConsultancy={() => handleOpenConsultancy()}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenConsultancy={() => handleOpenConsultancy()}
      />

      {/* Interactive Consultancy Modal */}
      <ConsultancyModal
        isOpen={isConsultancyOpen}
        onClose={() => setIsConsultancyOpen(false)}
        preselectedService={preselectedService}
      />

      {/* Interactive Article Reading Modal */}
      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onOpenConsultancy={() => handleOpenConsultancy()}
      />

    </div>
  );
}
