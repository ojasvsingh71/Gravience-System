import { useState } from 'react';
import { Language } from './lib/translations';
import LanguageSelector from './components/LanguageSelector';
import Home from './components/Home';
import NewComplaint from './components/NewComplaint';
import TrackComplaint from './components/TrackComplaint';
import AdminDashboard from './components/AdminDashboard';

type Page = 'home' | 'new' | 'track' | 'admin';

function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <header className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <button
            onClick={() => setCurrentPage('home')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <span className="text-xl font-bold text-gray-800 hidden sm:block">
              Grievance System
            </span>
          </button>
          <LanguageSelector language={language} onLanguageChange={setLanguage} />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentPage === 'home' && (
          <Home language={language} onNavigate={setCurrentPage} />
        )}
        {currentPage === 'new' && (
          <NewComplaint language={language} onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'track' && (
          <TrackComplaint language={language} onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'admin' && (
          <AdminDashboard language={language} onBack={() => setCurrentPage('home')} />
        )}
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-600 text-sm">
          <p>
            {language === 'en' && '© 2024 Grievance Redressal System. Built for rural India.'}
            {language === 'hi' && '© 2024 शिकायत निवारण प्रणाली। ग्रामीण भारत के लिए बनाया गया।'}
            {language === 'ta' && '© 2024 குறைதீர்ப்பு அமைப்பு. கிராமப்புற இந்தியாவிற்காக உருவாக்கப்பட்டது.'}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
